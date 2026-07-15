"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Check, Clock, Eye, Loader2 } from "lucide-react";
import { useAuth } from "@/components/providers/auth-provider";
import type { WatchlistStatus } from "@/lib/types";

const OPTIONS: { value: WatchlistStatus; label: string; icon: typeof Clock }[] = [
  { value: "quero_assistir", label: "Quero assistir", icon: Clock },
  { value: "assistindo", label: "Assistindo", icon: Eye },
  { value: "assistido", label: "Assistido", icon: Check },
];

export function WatchlistButtons({
  tmdbId,
  title,
  posterPath,
}: {
  tmdbId: number;
  title: string;
  posterPath: string | null;
}) {
  const { user, loading: authLoading } = useAuth();
  const [status, setStatus] = useState<WatchlistStatus | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState<WatchlistStatus | null>(null);

  useEffect(() => {
    if (authLoading) return;

    let cancelled = false;

    async function load() {
      if (!user) {
        if (!cancelled) setLoading(false);
        return;
      }
      const res = await fetch(`/api/watchlist?tmdbId=${tmdbId}`);
      const data = await res.json();
      if (!cancelled) {
        setStatus(data.item?.status ?? null);
        setLoading(false);
      }
    }

    load();

    return () => {
      cancelled = true;
    };
  }, [user, authLoading, tmdbId]);

  async function handleSetStatus(newStatus: WatchlistStatus) {
    setSaving(newStatus);
    const res = await fetch("/api/watchlist", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ tmdbId, status: newStatus, title, posterPath }),
    });
    if (res.ok) setStatus(newStatus);
    setSaving(null);
  }

  if (authLoading || loading) return null;

  if (!user) {
    return (
      <Link
        href="/entrar"
        className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm text-muted transition hover:border-primary hover:text-foreground"
      >
        Entre para salvar em listas
      </Link>
    );
  }

  return (
    <div className="flex flex-wrap gap-2">
      {OPTIONS.map(({ value, label, icon: Icon }) => (
        <button
          key={value}
          onClick={() => handleSetStatus(value)}
          disabled={saving !== null}
          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm transition ${
            status === value
              ? "border-primary bg-primary text-white"
              : "border-border text-muted hover:border-primary hover:text-foreground"
          }`}
        >
          {saving === value ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Icon className="h-3.5 w-3.5" />}
          {label}
        </button>
      ))}
    </div>
  );
}
