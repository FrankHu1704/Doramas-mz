"use client";

import { useState } from "react";
import { tmdbImage } from "@/lib/tmdb";
import { REGIONS } from "@/lib/types";
import type { TmdbWatchProviderRegion } from "@/lib/types";

export function WatchProviders({
  providers,
  defaultRegion,
}: {
  providers: Record<string, TmdbWatchProviderRegion>;
  defaultRegion: string;
}) {
  const [region, setRegion] = useState(providers[defaultRegion] ? defaultRegion : "US");
  const data = providers[region];
  const flatrate = data?.flatrate ?? [];
  const free = data?.free ?? [];
  const all = [...flatrate, ...free];

  return (
    <div className="rounded-xl border border-border bg-surface p-4">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="font-semibold">Onde assistir</h3>
        <select
          value={region}
          onChange={(e) => setRegion(e.target.value)}
          className="rounded-lg border border-border bg-surface-2 px-2 py-1 text-xs outline-none"
        >
          {REGIONS.map((r) => (
            <option key={r.code} value={r.code}>
              {r.label}
            </option>
          ))}
        </select>
      </div>

      {all.length === 0 ? (
        <p className="text-sm text-muted">
          Não encontramos esse dorama em serviços licenciados na sua região no momento.
        </p>
      ) : (
        <div className="flex flex-wrap gap-3">
          {all.map((provider) => (
            <div key={provider.provider_id} className="flex flex-col items-center gap-1">
              {tmdbImage(provider.logo_path, "w200") && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={tmdbImage(provider.logo_path, "w200")!}
                  alt={provider.provider_name}
                  className="h-12 w-12 rounded-lg object-cover"
                />
              )}
              <span className="max-w-14 truncate text-center text-[11px] text-muted">{provider.provider_name}</span>
            </div>
          ))}
        </div>
      )}
      {data?.link && (
        <a
          href={data.link}
          target="_blank"
          rel="noreferrer"
          className="mt-3 inline-block text-xs text-primary hover:underline"
        >
          Ver todas as opções no JustWatch →
        </a>
      )}
    </div>
  );
}
