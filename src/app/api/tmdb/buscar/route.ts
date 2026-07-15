import { NextRequest, NextResponse } from "next/server";
import { searchDoramas, TmdbConfigError } from "@/lib/tmdb";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("q")?.trim();
  if (!query) return NextResponse.json({ results: [], page: 1, total_pages: 0, total_results: 0 });

  try {
    const data = await searchDoramas(query, Number(searchParams.get("page") ?? "1"));
    return NextResponse.json(data);
  } catch (error) {
    if (error instanceof TmdbConfigError) {
      return NextResponse.json({ error: error.message }, { status: 503 });
    }
    return NextResponse.json({ error: "Falha ao pesquisar doramas." }, { status: 502 });
  }
}
