import { DoramaCard } from "@/components/dorama-card";
import type { TmdbShowSummary } from "@/lib/types";

export function DoramaCarousel({ title, shows }: { title: string; shows: TmdbShowSummary[] }) {
  if (shows.length === 0) return null;

  return (
    <section className="mx-auto max-w-6xl px-4 py-6">
      <h2 className="mb-3 text-lg font-semibold">{title}</h2>
      <div className="scrollbar-hide flex gap-3 overflow-x-auto pb-2">
        {shows.map((show) => (
          <DoramaCard key={show.id} show={show} />
        ))}
      </div>
    </section>
  );
}
