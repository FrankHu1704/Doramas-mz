"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Trash2 } from "lucide-react";
import { tmdbImage } from "@/lib/tmdb";
import type { WatchlistItem, WatchlistStatus } from "@/lib/types";

const TABS: { value: WatchlistStatus; label: string }[] = [
  { value: "quero_assistir", label: "Quero assistir" },
  { value: "assistindo", label: "Assistindo" },
  { value: "assistido", label: "Assistido" },
];

export function MinhasListasClient() {
  const [items, setItems] = useState<WatchlistItem[]>([]);
  const [tab, setTab] = useState<WatchlistStatus>("quero_assistir");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/watchlist")
      .then((res) => res.json())
      .then((data) => setItems(data.items ?? []))
      .finally(() => setLoading(false));
  }, []);

  async function handleRemove(tmdbId: number) {
    setItems((prev) => prev.filter((i) => i.tmdb_id !== tmdbId));
    await fetch(`/api/watchlist/${tmdbId}`, { method: "DELETE" });
  }

  const filtered = items.filter((i) => i.status === tab);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="mb-4 text-2xl font-bold">Minhas listas</h1>

      <div className="mb-6 flex gap-2 border-b border-border">
        {TABS.map((t) => (
          <button
            key={t.value}
            onClick={() => setTab(t.value)}
            className={`px-4 py-2 text-sm font-medium transition ${
              tab === t.value ? "border-b-2 border-primary text-foreground" : "text-muted hover:text-foreground"
            }`}
          >
            {t.label} {items.filter((i) => i.status === t.value).length > 0 && `(${items.filter((i) => i.status === t.value).length})`}
          </button>
        ))}
      </div>

      {loading ? (
        <p className="py-16 text-center text-muted">Carregando...</p>
      ) : filtered.length === 0 ? (
        <p className="py-16 text-center text-muted">
          Nada por aqui ainda.{" "}
          <Link href="/busca" className="text-primary hover:underline">
            Explore o catálogo
          </Link>{" "}
          para adicionar doramas.
        </p>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {filtered.map((item) => {
            const poster = tmdbImage(item.poster_path, "w342");
            return (
              <div key={item.id} className="group relative">
                <Link href={`/dorama/${item.tmdb_id}`} className="block">
                  <div className="aspect-2/3 overflow-hidden rounded-xl border border-border bg-surface">
                    {poster ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={poster} alt={item.title} className="h-full w-full object-cover" />
                    ) : (
                      <div className="flex h-full items-center justify-center px-2 text-center text-xs text-muted">
                        {item.title}
                      </div>
                    )}
                  </div>
                  <p className="mt-1.5 truncate text-sm font-medium">{item.title}</p>
                </Link>
                <button
                  onClick={() => handleRemove(item.tmdb_id)}
                  className="absolute right-2 top-2 rounded-full bg-black/70 p-1.5 opacity-0 backdrop-blur transition group-hover:opacity-100"
                  aria-label="Remover da lista"
                >
                  <Trash2 className="h-3.5 w-3.5 text-white" />
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
