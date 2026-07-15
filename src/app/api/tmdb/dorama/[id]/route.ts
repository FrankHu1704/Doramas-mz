import { NextResponse } from "next/server";
import { getDoramaDetails, TmdbConfigError } from "@/lib/tmdb";

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  try {
    const data = await getDoramaDetails(id);
    return NextResponse.json(data);
  } catch (error) {
    if (error instanceof TmdbConfigError) {
      return NextResponse.json({ error: error.message }, { status: 503 });
    }
    return NextResponse.json({ error: "Dorama não encontrado." }, { status: 404 });
  }
}
