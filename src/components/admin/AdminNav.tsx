"use client";
import Link, { useLinkStatus } from "next/link";
import { usePathname } from "next/navigation";

/** Small spinner beside a menu item from the moment it is clicked until its screen shows. */
function Pending() {
  const { pending } = useLinkStatus();
  return pending ? <span className="ml-2 inline-block h-3 w-3 animate-spin rounded-full border-2 border-teal/30 border-t-teal align-[-1px]" aria-hidden="true" /> : null;
}

export default function AdminNav({ links }: { links: { href: string; label: string }[] }) {
  const path = usePathname();
  return (
    <nav aria-label="Admin" className="flex gap-1 overflow-x-auto px-3 pb-3 lg:block lg:space-y-0.5 lg:pb-6">
      {links.map((l) => {
        const active = l.href === "/admin" ? path === "/admin" : path.startsWith(l.href);
        return (
          <Link
            key={l.href}
            href={l.href}
            aria-current={active ? "page" : undefined}
            className={`block shrink-0 whitespace-nowrap rounded-[8px] px-3 py-2 text-[14px] ${active ? "bg-[#f1ecdc] font-bold text-teal-deep" : "hover:bg-[#f7f3e6]"}`}
          >
            {l.label}
            <Pending />
          </Link>
        );
      })}
    </nav>
  );
}
