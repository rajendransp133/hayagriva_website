"use client";

import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { createBrowser } from "@/lib/supabase/browser";

function LoginForm() {
  const params = useSearchParams();
  const [error, setError] = useState(params.get("error") === "not-admin" ? "This account is not on the admin list." : "");
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setError("");
    const f = new FormData(e.currentTarget);
    const supabase = createBrowser();
    const { error } = await supabase.auth.signInWithPassword({ email: String(f.get("email")).trim(), password: String(f.get("password")) });
    if (error) {
      setBusy(false);
      return setError(/confirm/i.test(error.message) ? "This email is not confirmed yet." : "Email or password is wrong.");
    }
    const { data: ok, error: rpcError } = await supabase.rpc("is_admin");
    if (!rpcError && ok === false) {
      await supabase.auth.signOut();
      setBusy(false);
      return setError("This account is not on the admin list.");
    }
    // Full page load: the session cookie goes with the request, and no cached "/admin → login" redirect is reused.
    window.location.assign("/admin");
  }

  return (
    <form onSubmit={onSubmit} className="w-full max-w-[380px] rounded-[16px] border border-[#e4dcc2] bg-white p-8">
      <div className="flex items-center gap-3">
        <Image src="/brand/heritage-seal.png" alt="" width={44} height={44} />
        <div>
          <p className="font-display text-[20px] font-bold leading-tight">Hayagriva</p>
          <p className="text-[13px]">Website admin</p>
        </div>
      </div>
      <h1 className="mt-8 text-[22px] font-bold">Sign in</h1>
      <label className="mt-5 block">
        <span className="text-[14px] font-semibold">Email</span>
        <input name="email" type="email" required autoComplete="email" className="mt-1 h-11 w-full rounded-[10px] border border-[#d9d0b3] px-3 outline-none focus:border-teal" />
      </label>
      <label className="mt-4 block">
        <span className="text-[14px] font-semibold">Password</span>
        <input name="password" type="password" required autoComplete="current-password" className="mt-1 h-11 w-full rounded-[10px] border border-[#d9d0b3] px-3 outline-none focus:border-teal" />
      </label>
      {error && <p role="alert" className="mt-4 text-[14px] font-semibold text-[#b3261e]">{error}</p>}
      <button disabled={busy} className="mt-6 h-11 w-full rounded-[10px] bg-teal font-semibold text-white hover:bg-teal-dark disabled:opacity-60">{busy ? "Signing in…" : "Sign in"}</button>
      <p className="mt-6 text-[13px]">Forgot the password? Ask the person who manages the Supabase account to reset it.</p>
    </form>
  );
}

export default function Login() {
  return (
    <main className="grid min-h-svh place-items-center px-4">
      <Suspense><LoginForm /></Suspense>
    </main>
  );
}
