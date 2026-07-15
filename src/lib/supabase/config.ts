// Fallback values point at the shared "Senga" Supabase project (dorama_* tables).
// The anon key is safe to expose publicly — it's designed for browser use and access
// is enforced by Row Level Security, not by keeping this value secret.
export const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "https://vatvdkwuidtstyonwrwl.supabase.co";
export const SUPABASE_ANON_KEY =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ??
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZhdHZka3d1aWR0c3R5b253cndsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODM4MjAwOTksImV4cCI6MjA5OTM5NjA5OX0.nlHftgNAgbaNA0mwxbEuQXMM_xrAq-l9EseuVTedB6M";
