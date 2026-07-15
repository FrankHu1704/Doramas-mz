import { NextRequest, NextResponse } from "next/server";
import { discoverDoramas, TmdbConfigError } from "@/lib/tmdb";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  try {
    const data = await discoverDoramas({
      page: Number(searchParams.get("page") ?? "1"),
      country: searchParams.get("pais") ?? undefined,
      genre: searchParams.get("genero") ?? undefined,
      sortBy: searchParams.get("ordenar") ?? undefined,
    });
    return NextResponse.json(data);
  } catch (error) {
    if (error instanceof TmdbConfigError) {
      return NextResponse.json({ error: error.message }, { status: 503 });
    }
    return NextResponse.json({ error: "Falha ao buscar doramas." }, { status: 502 });
  }
}
