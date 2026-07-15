"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Clapperboard, ListVideo, LogOut, Menu, Search, User as UserIcon, X } from "lucide-react";
import { useAuth } from "@/components/providers/auth-provider";
import { createClient } from "@/lib/supabase/client";

export function Navbar() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  async function handleLogout() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/");
    router.refresh();
  }

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/busca?q=${encodeURIComponent(query.trim())}`);
      setOpen(false);
    }
  }

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-3">
        <Link href="/" className="flex items-center gap-2 text-lg font-bold">
          <Clapperboard className="h-6 w-6 text-primary" />
          <span className="gradient-text">Doramas MZ</span>
        </Link>

        <form onSubmit={handleSearch} className="ml-auto hidden flex-1 max-w-sm items-center gap-2 rounded-full border border-border bg-surface px-3 py-1.5 md:flex">
          <Search className="h-4 w-4 text-muted" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar doramas..."
            className="w-full bg-transparent text-sm outline-none placeholder:text-muted"
          />
        </form>

        <nav className="ml-auto hidden items-center gap-5 text-sm md:flex">
          <Link href="/busca" className="text-muted transition hover:text-foreground">
            Descobrir
          </Link>
          {!loading && user ? (
            <>
              <Link href="/minhas-listas" className="flex items-center gap-1.5 text-muted transition hover:text-foreground">
                <ListVideo className="h-4 w-4" /> Minhas listas
              </Link>
              <Link href="/perfil" className="flex items-center gap-1.5 text-muted transition hover:text-foreground">
                <UserIcon className="h-4 w-4" /> Perfil
              </Link>
              <button onClick={handleLogout} className="flex items-center gap-1.5 text-muted transition hover:text-foreground">
                <LogOut className="h-4 w-4" /> Sair
              </button>
            </>
          ) : !loading ? (
            <>
              <Link href="/entrar" className="text-muted transition hover:text-foreground">
                Entrar
              </Link>
              <Link href="/cadastro" className="rounded-full bg-primary px-4 py-1.5 font-medium text-white transition hover:opacity-90">
                Criar conta
              </Link>
            </>
          ) : null}
        </nav>

        <button className="ml-auto md:hidden" onClick={() => setOpen((v) => !v)} aria-label="Menu">
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-border bg-background px-4 py-4 md:hidden">
          <form onSubmit={handleSearch} className="mb-4 flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-2">
            <Search className="h-4 w-4 text-muted" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar doramas..."
              className="w-full bg-transparent text-sm outline-none placeholder:text-muted"
            />
          </form>
          <div className="flex flex-col gap-3 text-sm">
            <Link href="/busca" onClick={() => setOpen(false)}>Descobrir</Link>
            {user ? (
              <>
                <Link href="/minhas-listas" onClick={() => setOpen(false)}>Minhas listas</Link>
                <Link href="/perfil" onClick={() => setOpen(false)}>Perfil</Link>
                <button onClick={handleLogout} className="text-left">Sair</button>
              </>
            ) : (
              <>
                <Link href="/entrar" onClick={() => setOpen(false)}>Entrar</Link>
                <Link href="/cadastro" onClick={() => setOpen(false)}>Criar conta</Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
