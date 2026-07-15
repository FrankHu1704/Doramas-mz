import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import type { WatchlistStatus } from "@/lib/types";

const VALID_STATUSES: WatchlistStatus[] = ["quero_assistir", "assistindo", "assistido"];

export async function GET(request: NextRequest) {
  const supabase = await createClient();
  const { data: auth } = await supabase.auth.getUser();
  if (!auth.user) return NextResponse.json({ error: "Não autenticado." }, { status: 401 });

  const tmdbId = request.nextUrl.searchParams.get("tmdbId");
  if (tmdbId) {
    const { data, error } = await supabase
      .from("dorama_watchlist")
      .select("*")
      .eq("tmdb_id", Number(tmdbId))
      .maybeSingle();
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json({ item: data });
  }

  const { data, error } = await supabase
    .from("dorama_watchlist")
    .select("*")
    .order("updated_at", { ascending: false });

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ items: data });
}

export async function POST(request: NextRequest) {
  const supabase = await createClient();
  const { data: auth } = await supabase.auth.getUser();
  if (!auth.user) return NextResponse.json({ error: "Não autenticado." }, { status: 401 });

  const body = await request.json();
  const { tmdbId, status, title, posterPath } = body as {
    tmdbId: number;
    status: WatchlistStatus;
    title: string;
    posterPath: string | null;
  };

  if (!tmdbId || !VALID_STATUSES.includes(status) || !title) {
    return NextResponse.json({ error: "Dados inválidos." }, { status: 400 });
  }

  const { data, error } = await supabase
    .from("dorama_watchlist")
    .upsert(
      {
        user_id: auth.user.id,
        tmdb_id: tmdbId,
        status,
        title,
        poster_path: posterPath,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "user_id,tmdb_id" }
    )
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ item: data });
}
