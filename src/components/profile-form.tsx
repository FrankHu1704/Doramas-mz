"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { REGIONS } from "@/lib/types";

export function ProfileForm({
  initialDisplayName,
  initialRegion,
}: {
  initialDisplayName: string;
  initialRegion: string;
}) {
  const [displayName, setDisplayName] = useState(initialDisplayName);
  const [region, setRegion] = useState(initialRegion);
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setSaved(false);
    const supabase = createClient();
    const { data: auth } = await supabase.auth.getUser();
    if (!auth.user) return;

    await supabase
      .from("dorama_profiles")
      .update({ display_name: displayName, region })
      .eq("id", auth.user.id);

    setLoading(false);
    setSaved(true);
  }

  return (
    <form onSubmit={handleSave} className="flex flex-col gap-3">
      <label className="text-sm text-muted">
        Nome de exibição
        <input
          value={displayName}
          onChange={(e) => setDisplayName(e.target.value)}
          className="mt-1 w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm text-foreground outline-none focus:border-primary"
        />
      </label>

      <label className="text-sm text-muted">
        Região (para saber onde assistir)
        <select
          value={region}
          onChange={(e) => setRegion(e.target.value)}
          className="mt-1 w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm text-foreground outline-none focus:border-primary"
        >
          {REGIONS.map((r) => (
            <option key={r.code} value={r.code}>
              {r.label}
            </option>
          ))}
        </select>
      </label>

      <button
        type="submit"
        disabled={loading}
        className="mt-2 rounded-lg bg-primary py-2 font-medium text-white transition hover:opacity-90 disabled:opacity-60"
      >
        {loading ? "Salvando..." : "Salvar"}
      </button>
      {saved && <p className="text-sm text-emerald-400">Perfil atualizado!</p>}
    </form>
  );
}
