import Link from "next/link";
import { Search } from "lucide-react";
import { discoverDoramas, TmdbConfigError } from "@/lib/tmdb";
import { DoramaCarousel } from "@/components/dorama-carousel";
import { TmdbSetupNotice } from "@/components/tmdb-setup-notice";
import type { TmdbShowSummary } from "@/lib/types";

export const revalidate = 3600;

async function safeDiscover(params: Parameters<typeof discoverDoramas>[0]) {
  try {
    const data = await discoverDoramas(params);
    return (data as { results: TmdbShowSummary[] }).results;
  } catch (error) {
    if (error instanceof TmdbConfigError) throw error;
    return [];
  }
}

async function loadHomeData() {
  try {
    const [emAlta, maisBemAvaliados, romanticos, japoneses] = await Promise.all([
      safeDiscover({ country: "KR", sortBy: "popularity.desc" }),
      safeDiscover({ country: "KR", sortBy: "vote_average.desc" }),
      safeDiscover({ country: "KR", genre: "10749" }),
      safeDiscover({ country: "JP", sortBy: "popularity.desc" }),
    ]);
    return { emAlta, maisBemAvaliados, romanticos, japoneses, setupNeeded: false as const };
  } catch (error) {
    if (error instanceof TmdbConfigError) {
      return { emAlta: [], maisBemAvaliados: [], romanticos: [], japoneses: [], setupNeeded: true as const };
    }
    throw error;
  }
}

export default async function HomePage() {
  const { emAlta, maisBemAvaliados, romanticos, japoneses, setupNeeded } = await loadHomeData();

  if (setupNeeded) return <TmdbSetupNotice />;

  return (
    <div>
      <section className="border-b border-border/60 bg-gradient-to-b from-surface to-background px-4 py-16 text-center">
        <h1 className="mx-auto max-w-2xl text-3xl font-bold sm:text-4xl">
          Descubra seu próximo <span className="gradient-text">dorama</span> favorito
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-muted">
          Catálogo completo em português: sinopses, elenco, trailers e onde assistir legalmente.
          Monte suas listas de quero assistir, assistindo e assistidos.
        </p>
        <Link
          href="/busca"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-2.5 font-medium text-white transition hover:opacity-90"
        >
          <Search className="h-4 w-4" /> Explorar catálogo
        </Link>
      </section>

      <DoramaCarousel title="Em alta na Coreia" shows={emAlta} />
      <DoramaCarousel title="Mais bem avaliados" shows={maisBemAvaliados} />
      <DoramaCarousel title="Românticos" shows={romanticos} />
      <DoramaCarousel title="Doramas japoneses em alta" shows={japoneses} />
    </div>
  );
}
