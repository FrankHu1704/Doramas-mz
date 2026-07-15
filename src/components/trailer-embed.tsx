import type { TmdbVideo } from "@/lib/types";

export function TrailerEmbed({ videos }: { videos: TmdbVideo[] }) {
  const trailer =
    videos.find((v) => v.site === "YouTube" && v.type === "Trailer" && v.official) ??
    videos.find((v) => v.site === "YouTube" && v.type === "Trailer") ??
    videos.find((v) => v.site === "YouTube");

  if (!trailer) return null;

  return (
    <div className="overflow-hidden rounded-xl border border-border">
      <div className="aspect-video">
        <iframe
          src={`https://www.youtube.com/embed/${trailer.key}`}
          title={trailer.name}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="h-full w-full"
        />
      </div>
    </div>
  );
}
