import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Star } from "lucide-react";
import { getDoramaDetails, tmdbImage, TmdbConfigError } from "@/lib/tmdb";
import { createClient } from "@/lib/supabase/server";
import { TmdbSetupNotice } from "@/components/tmdb-setup-notice";
import { TrailerEmbed } from "@/components/trailer-embed";
import { WatchProviders } from "@/components/watch-providers";
import { WatchlistButtons } from "@/components/watchlist-buttons";
import { RatingsSection } from "@/components/ratings-section";
import type { TmdbShowDetails } from "@/lib/types";

export const revalidate = 3600;

async function fetchDorama(id: string) {
  try {
    return { data: (await getDoramaDetails(id)) as TmdbShowDetails, error: null };
  } catch (error) {
    if (error instanceof TmdbConfigError) return { data: null, error: "setup" as const };
    return { data: null, error: "not-found" as const };
  }
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const { data } = await fetchDorama(id);
  if (!data) return { title: "Doramas MZ" };
  return {
    title: `${data.name} — Doramas MZ`,
    description: data.overview?.slice(0, 160),
  };
}

export default async function DoramaPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { data, error } = await fetchDorama(id);

  if (error === "setup") return <TmdbSetupNotice />;
  if (!data) notFound();

  const supabase = await createClient();
  const { data: auth } = await supabase.auth.getUser();
  let region = "BR";
  if (auth.user) {
    const { data: profile } = await supabase
      .from("dorama_profiles")
      .select("region")
      .eq("id", auth.user.id)
      .single();
    if (profile?.region) region = profile.region;
  }

  const backdrop = tmdbImage(data.backdrop_path, "original");
  const poster = tmdbImage(data.poster_path, "w500");
  const cast = data.credits?.cast?.slice(0, 10) ?? [];
  const providers = data["watch/providers"]?.results ?? {};

  return (
    <div>
      {backdrop && (
        <div className="relative h-64 w-full overflow-hidden sm:h-80">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={backdrop} alt="" className="h-full w-full object-cover opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
        </div>
      )}

      <div className="mx-auto max-w-5xl px-4 pb-16">
        <div className={`flex flex-col gap-6 sm:flex-row ${backdrop ? "-mt-24" : "pt-8"}`}>
          {poster && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={poster}
              alt={data.name}
              className="w-40 shrink-0 self-start rounded-xl border border-border shadow-xl sm:w-56"
            />
          )}

          <div className="flex-1">
            <h1 className="text-2xl font-bold sm:text-3xl">{data.name}</h1>
            {data.tagline && <p className="mt-1 italic text-muted">{data.tagline}</p>}

            <div className="mt-2 flex flex-wrap items-center gap-3 text-sm text-muted">
              {data.first_air_date && <span>{data.first_air_date.slice(0, 4)}</span>}
              <span>
                {data.number_of_seasons} temporada{data.number_of_seasons !== 1 ? "s" : ""} ·{" "}
                {data.number_of_episodes} episódios
              </span>
              {data.vote_average > 0 && (
                <span className="flex items-center gap-1">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  {data.vote_average.toFixed(1)}
                </span>
              )}
            </div>

            {data.genres?.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-2">
                {data.genres.map((g) => (
                  <span key={g.id} className="rounded-full border border-border px-2.5 py-0.5 text-xs text-muted">
                    {g.name}
                  </span>
                ))}
              </div>
            )}

            <p className="mt-4 leading-relaxed text-foreground/90">{data.overview || "Sinopse não disponível."}</p>

            <div className="mt-5">
              <WatchlistButtons tmdbId={data.id} title={data.name} posterPath={data.poster_path} />
            </div>
          </div>
        </div>

        {cast.length > 0 && (
          <section className="mt-10">
            <h2 className="mb-3 text-lg font-semibold">Elenco</h2>
            <div className="scrollbar-hide flex gap-3 overflow-x-auto pb-2">
              {cast.map((member) => (
                <div key={member.id} className="w-24 shrink-0 text-center">
                  <div className="mx-auto h-24 w-24 overflow-hidden rounded-full border border-border bg-surface">
                    {tmdbImage(member.profile_path, "w200") ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={tmdbImage(member.profile_path, "w200")!}
                        alt={member.name}
                        className="h-full w-full object-cover"
                      />
                    ) : null}
                  </div>
                  <p className="mt-1.5 truncate text-xs font-medium">{member.name}</p>
                  <p className="truncate text-xs text-muted">{member.character}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {data.videos?.results && data.videos.results.length > 0 && (
          <section className="mt-10">
            <h2 className="mb-3 text-lg font-semibold">Trailer</h2>
            <TrailerEmbed videos={data.videos.results} />
          </section>
        )}

        <section className="mt-10 grid gap-6 sm:grid-cols-2">
          <WatchProviders providers={providers} defaultRegion={region} />
          <RatingsSection tmdbId={data.id} title={data.name} posterPath={data.poster_path} />
        </section>
      </div>
    </div>
  );
}
