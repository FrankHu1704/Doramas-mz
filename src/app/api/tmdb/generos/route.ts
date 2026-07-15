import { NextResponse } from "next/server";
import { getGenres, TmdbConfigError } from "@/lib/tmdb";

export async function GET() {
  try {
    const data = await getGenres();
    return NextResponse.json(data);
  } catch (error) {
    if (error instanceof TmdbConfigError) {
      return NextResponse.json({ error: error.message }, { status: 503 });
    }
    return NextResponse.json({ error: "Falha ao buscar gêneros." }, { status: 502 });
  }
}
