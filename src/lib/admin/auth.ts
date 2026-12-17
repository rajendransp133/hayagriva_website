import { cache } from "react";
import { redirect } from "next/navigation";
import { hasSupabase } from "@/lib/supabase/env";
import { createSessionClient } from "@/lib/supabase/server";

/**
 * Returns a session client for a signed-in admin, or redirects to the login screen.
 *
 * Fast path: the login token is verified locally (the project signs tokens with ES256 keys,
 * fetched once and kept in memory), and the admin check runs alongside it. `cache` makes the
 * layout and the page share one check per request instead of repeating it.
 */
export const requireAdmin = cache(async () => {
  if (!hasSupabase) redirect("/admin/setup");
  const supabase = await createSessionClient();
  const [{ data: auth }, first] = await Promise.all([supabase.auth.getClaims(), supabase.rpc("is_admin")]);
  const claims = auth?.claims;
  if (!claims?.sub) redirect("/admin/login");
  let ok = first.data;
  // The parallel call can go out with a token that getClaims has just refreshed: ask once more with the fresh one.
  if (ok !== true) ok = (await supabase.rpc("is_admin")).data;
  if (ok === false) redirect("/admin/login?error=not-admin");
  if (ok !== true) redirect("/admin/login");
  return { supabase, user: { id: claims.sub, email: (claims.email as string | undefined) ?? "" } };
});
