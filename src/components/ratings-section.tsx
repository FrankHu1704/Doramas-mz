"use client";

import { useEffect, useState } from "react";
import { Star } from "lucide-react";
import { useAuth } from "@/components/providers/auth-provider";
import type { RatingItem } from "@/lib/types";

export function RatingsSection({
  tmdbId,
  title,
  posterPath,
}: {
  tmdbId: number;
  title: string;
  posterPath: string | null;
}) {
  const { user } = useAuth();
  const [items, setItems] = useState<RatingItem[]>([]);
  const [myRating, setMyRating] = useState(0);
  const [myReview, setMyReview] = useState("");
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/avaliacoes?tmdbId=${tmdbId}`)
      .then((res) => res.json())
      .then((data) => {
        setItems(data.items ?? []);
        if (user) {
          const mine = (data.items ?? []).find((i: RatingItem) => i.user_id === user.id);
          if (mine) {
            setMyRating(mine.rating);
            setMyReview(mine.review ?? "");
          }
        }
      })
      .finally(() => setLoading(false));
  }, [tmdbId, user]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!myRating) return;
    setSaving(true);
    const res = await fetch("/api/avaliacoes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ tmdbId, rating: myRating, review: myReview, title, posterPath }),
    });
    if (res.ok) {
      const { item } = await res.json();
      setItems((prev) => [item, ...prev.filter((i) => i.user_id !== item.user_id)]);
    }
    setSaving(false);
  }

  const average = items.length ? items.reduce((sum, i) => sum + i.rating, 0) / items.length : 0;

  return (
    <div className="rounded-xl border border-border bg-surface p-4">
      <div className="mb-4 flex items-center gap-2">
        <h3 className="font-semibold">Avaliações da comunidade</h3>
        {items.length > 0 && (
          <span className="flex items-center gap-1 text-sm text-muted">
            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
            {average.toFixed(1)} ({items.length})
          </span>
        )}
      </div>

      {user && (
        <form onSubmit={handleSubmit} className="mb-4 flex flex-col gap-2 border-b border-border pb-4">
          <div className="flex gap-1">
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setMyRating(n)}
                aria-label={`${n} estrelas`}
              >
                <Star className={`h-6 w-6 ${n <= myRating ? "fill-yellow-400 text-yellow-400" : "text-muted"}`} />
              </button>
            ))}
          </div>
          <textarea
            value={myReview}
            onChange={(e) => setMyReview(e.target.value)}
            placeholder="Escreva uma resenha (opcional)"
            rows={2}
            className="rounded-lg border border-border bg-surface-2 px-3 py-2 text-sm outline-none focus:border-primary"
          />
          <button
            type="submit"
            disabled={saving || !myRating}
            className="self-start rounded-lg bg-primary px-4 py-1.5 text-sm font-medium text-white transition hover:opacity-90 disabled:opacity-60"
          >
            {saving ? "Salvando..." : "Enviar avaliação"}
          </button>
        </form>
      )}

      {!loading && items.length === 0 && <p className="text-sm text-muted">Seja o primeiro a avaliar.</p>}

      <div className="flex flex-col gap-3">
        {items
          .filter((i) => i.review)
          .slice(0, 10)
          .map((item) => (
            <div key={item.id} className="text-sm">
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((n) => (
                  <Star
                    key={n}
                    className={`h-3.5 w-3.5 ${n <= item.rating ? "fill-yellow-400 text-yellow-400" : "text-muted"}`}
                  />
                ))}
              </div>
              <p className="mt-1 text-muted">{item.review}</p>
            </div>
          ))}
      </div>
    </div>
  );
}
