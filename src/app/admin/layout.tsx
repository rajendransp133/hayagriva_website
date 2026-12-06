import type { Metadata } from "next";

export const metadata: Metadata = { title: "Site admin", robots: { index: false, follow: false } };

export default function AdminRoot({ children }: { children: React.ReactNode }) {
  return <div className="min-h-svh bg-[#f7f3e6] text-[15px] text-ink">{children}</div>;
}
