export interface TmdbGenre {
  id: number;
  name: string;
}

export interface TmdbShowSummary {
  id: number;
  name: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  first_air_date: string;
  vote_average: number;
  origin_country: string[];
}

export interface TmdbCastMember {
  id: number;
  name: string;
  character: string;
  profile_path: string | null;
}

export interface TmdbVideo {
  id: string;
  key: string;
  name: string;
  site: string;
  type: string;
  official: boolean;
}

export interface TmdbWatchProvider {
  provider_id: number;
  provider_name: string;
  logo_path: string;
}

export interface TmdbWatchProviderRegion {
  link?: string;
  flatrate?: TmdbWatchProvider[];
  free?: TmdbWatchProvider[];
  ads?: TmdbWatchProvider[];
  rent?: TmdbWatchProvider[];
  buy?: TmdbWatchProvider[];
}

export interface TmdbShowDetails extends TmdbShowSummary {
  genres: TmdbGenre[];
  number_of_seasons: number;
  number_of_episodes: number;
  status: string;
  tagline: string | null;
  credits?: { cast: TmdbCastMember[] };
  videos?: { results: TmdbVideo[] };
  "watch/providers"?: { results: Record<string, TmdbWatchProviderRegion> };
}

export type WatchlistStatus = "quero_assistir" | "assistindo" | "assistido";

export interface WatchlistItem {
  id: string;
  user_id: string;
  tmdb_id: number;
  status: WatchlistStatus;
  title: string;
  poster_path: string | null;
  created_at: string;
  updated_at: string;
}

export interface RatingItem {
  id: string;
  user_id: string;
  tmdb_id: number;
  rating: number;
  review: string | null;
  title: string;
  poster_path: string | null;
  created_at: string;
  updated_at: string;
}

export const REGIONS = [
  { code: "BR", label: "Brasil" },
  { code: "PT", label: "Portugal" },
  { code: "AO", label: "Angola" },
  { code: "MZ", label: "Moçambique" },
  { code: "US", label: "Estados Unidos" },
] as const;

export const DORAMA_COUNTRIES = [
  { code: "KR", label: "Coreia do Sul" },
  { code: "JP", label: "Japão" },
  { code: "CN", label: "China" },
  { code: "TW", label: "Taiwan" },
  { code: "TH", label: "Tailândia" },
] as const;
