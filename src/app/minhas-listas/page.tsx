import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { MinhasListasClient } from "@/components/minhas-listas-client";

export default async function MinhasListasPage() {
  const supabase = await createClient();
  const { data: auth } = await supabase.auth.getUser();
  if (!auth.user) redirect("/entrar");

  return <MinhasListasClient />;
}
