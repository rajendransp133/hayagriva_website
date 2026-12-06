import Image from "next/image";
import Link from "next/link";
import { requireAdmin } from "@/lib/admin/auth";
import { RESOURCES } from "@/lib/admin/resources";
import { signOut } from "../actions";
import AdminNav from "@/components/admin/AdminNav";
import SubmitButton from "@/components/admin/SubmitButton";

export const dynamic = "force-dynamic";

export default async function Panel({ children }: { children: React.ReactNode }) {
  const { user } = await requireAdmin();
  const links = [
    { href: "/admin", label: "Overview" },
    { href: "/admin/mode", label: "Website mode" },
    { href: "/admin/images", label: "Page pictures" },
    { href: "/admin/enquiries", label: "Enquiries" },
    ...RESOURCES.map((r) => ({ href: `/admin/${r.key}`, label: r.title })),
    { href: "/admin/settings", label: "Contact & messages" },
  ];
  return (
    <div className="lg:grid lg:min-h-svh lg:grid-cols-[248px_1fr]">
      <aside className="border-b border-[#e4dcc2] bg-white lg:sticky lg:top-0 lg:h-svh lg:overflow-y-auto lg:border-b-0 lg:border-r">
        <div className="flex items-center gap-3 px-5 py-4">
          <Image src="/brand/heritage-seal.png" alt="" width={36} height={36} />
          <div className="leading-tight">
            <p className="font-display text-[18px] font-bold">Hayagriva</p>
            <p className="text-[13px]">Website admin</p>
          </div>
        </div>
        <AdminNav links={links} />
        <div className="hidden border-t border-[#efe8d2] px-5 py-4 text-[13px] lg:block">
          <p className="truncate" title={user.email}>{user.email}</p>
          <div className="mt-2 flex gap-4">
            <Link href="/" target="_blank" className="link">View website</Link>
            <form action={signOut}><SubmitButton pendingLabel="Signing out…" className="link">Sign out</SubmitButton></form>
          </div>
        </div>
      </aside>
      <div className="min-w-0 px-4 py-6 sm:px-8 lg:py-8">{children}</div>
    </div>
  );
}
