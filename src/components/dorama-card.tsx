import Link from "next/link";
import { Star } from "lucide-react";
import { tmdbImage } from "@/lib/tmdb";
import type { TmdbShowSummary } from "@/lib/types";

export function DoramaCard({ show }: { show: TmdbShowSummary }) {
  const poster = tmdbImage(show.poster_path, "w342");
  const year = show.first_air_date?.slice(0, 4);

  return (
    <Link
      href={`/dorama/${show.id}`}
      className="group block w-40 shrink-0 sm:w-44"
    >
      <div className="relative aspect-2/3 overflow-hidden rounded-xl border border-border bg-surface">
        {poster ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={poster}
            alt={show.name}
            loading="lazy"
            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center px-2 text-center text-xs text-muted">
            {show.name}
          </div>
        )}
        {show.vote_average > 0 && (
          <div className="absolute right-1.5 top-1.5 flex items-center gap-1 rounded-full bg-black/70 px-1.5 py-0.5 text-xs backdrop-blur">
            <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
            {show.vote_average.toFixed(1)}
          </div>
        )}
      </div>
      <p className="mt-1.5 truncate text-sm font-medium">{show.name}</p>
      {year && <p className="text-xs text-muted">{year}</p>}
    </Link>
  );
}
