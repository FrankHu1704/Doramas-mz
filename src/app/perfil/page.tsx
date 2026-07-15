import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { ProfileForm } from "@/components/profile-form";

export default async function PerfilPage() {
  const supabase = await createClient();
  const { data: auth } = await supabase.auth.getUser();
  if (!auth.user) redirect("/entrar");

  const { data: profile } = await supabase
    .from("dorama_profiles")
    .select("*")
    .eq("id", auth.user.id)
    .single();

  return (
    <div className="mx-auto max-w-sm px-4 py-16">
      <h1 className="mb-1 text-2xl font-bold">Perfil</h1>
      <p className="mb-6 text-sm text-muted">{auth.user.email}</p>
      <ProfileForm
        initialDisplayName={profile?.display_name ?? ""}
        initialRegion={profile?.region ?? "BR"}
      />
    </div>
  );
}
