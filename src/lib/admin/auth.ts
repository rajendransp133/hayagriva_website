import { redirect } from "next/navigation";
import { hasSupabase } from "@/lib/supabase/env";
import { createSessionClient } from "@/lib/supabase/server";

/** Returns a session client for a signed-in admin, or redirects to the login screen. */
export async function requireAdmin() {
  if (!hasSupabase) redirect("/admin/setup");
  const supabase = await createSessionClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");
  const { data: ok } = await supabase.rpc("is_admin");
  if (!ok) redirect("/admin/login?error=not-admin");
  return { supabase, user };
}
