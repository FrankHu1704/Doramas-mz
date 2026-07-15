import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const tmdbId = searchParams.get("tmdbId");
  if (!tmdbId) return NextResponse.json({ error: "tmdbId é obrigatório." }, { status: 400 });

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("dorama_ratings")
    .select("*")
    .eq("tmdb_id", Number(tmdbId))
    .order("created_at", { ascending: false });

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ items: data });
}

export async function POST(request: NextRequest) {
  const supabase = await createClient();
  const { data: auth } = await supabase.auth.getUser();
  if (!auth.user) return NextResponse.json({ error: "Não autenticado." }, { status: 401 });

  const body = await request.json();
  const { tmdbId, rating, review, title, posterPath } = body as {
    tmdbId: number;
    rating: number;
    review: string | null;
    title: string;
    posterPath: string | null;
  };

  if (!tmdbId || !title || !Number.isInteger(rating) || rating < 1 || rating > 5) {
    return NextResponse.json({ error: "Dados inválidos." }, { status: 400 });
  }

  const { data, error } = await supabase
    .from("dorama_ratings")
    .upsert(
      {
        user_id: auth.user.id,
        tmdb_id: tmdbId,
        rating,
        review: review || null,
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
