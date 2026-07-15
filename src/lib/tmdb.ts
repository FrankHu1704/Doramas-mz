const TMDB_BASE_URL = "https://api.themoviedb.org/3";
const IMAGE_BASE_URL = "https://image.tmdb.org/t/p";

export class TmdbConfigError extends Error {
  constructor() {
    super(
      "TMDB_API_KEY não configurada. Crie uma conta gratuita em themoviedb.org e adicione a chave em .env.local (veja o README)."
    );
    this.name = "TmdbConfigError";
  }
}

async function tmdbFetch<T>(path: string, params: Record<string, string | number | undefined> = {}): Promise<T> {
  const apiKey = process.env.TMDB_API_KEY;
  if (!apiKey) throw new TmdbConfigError();

  const url = new URL(`${TMDB_BASE_URL}${path}`);
  url.searchParams.set("api_key", apiKey);
  url.searchParams.set("language", "pt-BR");
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined) url.searchParams.set(key, String(value));
  }

  const res = await fetch(url.toString(), { next: { revalidate: 60 * 60 } });
  if (!res.ok) {
    const body = await res.text().catch(() => "");
    throw new Error(`Erro TMDB (${res.status}): ${body}`);
  }
  return res.json() as Promise<T>;
}

export function tmdbImage(path: string | null | undefined, size: "w200" | "w342" | "w500" | "w780" | "original" = "w500") {
  if (!path) return null;
  return `${IMAGE_BASE_URL}/${size}${path}`;
}

export function discoverDoramas(params: { page?: number; country?: string; genre?: string; sortBy?: string }) {
  return tmdbFetch("/discover/tv", {
    page: params.page ?? 1,
    with_origin_country: params.country ?? "KR",
    with_genres: params.genre,
    sort_by: params.sortBy ?? "popularity.desc",
    "vote_count.gte": 5,
  });
}

export function searchDoramas(query: string, page = 1) {
  return tmdbFetch("/search/tv", { query, page });
}

export function getDoramaDetails(id: string | number) {
  return tmdbFetch(`/tv/${id}`, {
    append_to_response: "credits,videos,watch/providers,external_ids",
  });
}

export function getGenres() {
  return tmdbFetch("/genre/tv/list");
}
