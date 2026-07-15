import { DoramaCard } from "@/components/dorama-card";
import type { TmdbShowSummary } from "@/lib/types";

export function DoramaGrid({ shows }: { shows: TmdbShowSummary[] }) {
  if (shows.length === 0) {
    return <p className="py-16 text-center text-muted">Nenhum dorama encontrado.</p>;
  }

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
      {shows.map((show) => (
        <DoramaCard key={show.id} show={show} />
      ))}
    </div>
  );
}
