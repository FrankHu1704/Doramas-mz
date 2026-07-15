"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { DoramaGrid } from "@/components/dorama-grid";
import { TmdbSetupNotice } from "@/components/tmdb-setup-notice";
import { DORAMA_COUNTRIES } from "@/lib/types";
import type { TmdbShowSummary } from "@/lib/types";

const ORDENACOES = [
  { value: "popularity.desc", label: "Mais populares" },
  { value: "vote_average.desc", label: "Mais bem avaliados" },
  { value: "first_air_date.desc", label: "Mais recentes" },
];

export function BuscaClient() {
  const searchParams = useSearchParams();
  const query = searchParams.get("q") ?? "";

  const [pais, setPais] = useState("KR");
  const [ordenar, setOrdenar] = useState("popularity.desc");
  const [shows, setShows] = useState<TmdbShowSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [needsSetup, setNeedsSetup] = useState(false);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  // Reset pagination when filters change (adjusting state during render, per React docs).
  const [appliedFilters, setAppliedFilters] = useState({ query, pais, ordenar });
  if (appliedFilters.query !== query || appliedFilters.pais !== pais || appliedFilters.ordenar !== ordenar) {
    setAppliedFilters({ query, pais, ordenar });
    setPage(1);
  }

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      setNeedsSetup(false);

      const url = query
        ? `/api/tmdb/buscar?q=${encodeURIComponent(query)}&page=${page}`
        : `/api/tmdb/descobrir?pais=${pais}&ordenar=${ordenar}&page=${page}`;

      const res = await fetch(url);
      if (res.status === 503) {
        if (!cancelled) setNeedsSetup(true);
      } else {
        const data = await res.json();
        if (!cancelled) {
          setShows(data.results ?? []);
          setTotalPages(Math.min(data.total_pages ?? 1, 500));
        }
      }
      if (!cancelled) setLoading(false);
    }

    load();

    return () => {
      cancelled = true;
    };
  }, [query, pais, ordenar, page]);

  if (needsSetup) return <TmdbSetupNotice />;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="mb-4 text-2xl font-bold">{query ? `Resultados para "${query}"` : "Descobrir doramas"}</h1>

      {!query && (
        <div className="mb-6 flex flex-wrap gap-3">
          <select
            value={pais}
            onChange={(e) => setPais(e.target.value)}
            className="rounded-lg border border-border bg-surface px-3 py-2 text-sm outline-none focus:border-primary"
          >
            {DORAMA_COUNTRIES.map((c) => (
              <option key={c.code} value={c.code}>
                {c.label}
              </option>
            ))}
          </select>
          <select
            value={ordenar}
            onChange={(e) => setOrdenar(e.target.value)}
            className="rounded-lg border border-border bg-surface px-3 py-2 text-sm outline-none focus:border-primary"
          >
            {ORDENACOES.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>
      )}

      {loading ? (
        <p className="py-16 text-center text-muted">Carregando...</p>
      ) : (
        <>
          <DoramaGrid shows={shows} />

          {shows.length > 0 && (
            <div className="mt-8 flex items-center justify-center gap-4">
              <button
                disabled={page <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="rounded-lg border border-border px-4 py-2 text-sm disabled:opacity-40"
              >
                Anterior
              </button>
              <span className="text-sm text-muted">
                Página {page} de {totalPages}
              </span>
              <button
                disabled={page >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                className="rounded-lg border border-border px-4 py-2 text-sm disabled:opacity-40"
              >
                Próxima
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
