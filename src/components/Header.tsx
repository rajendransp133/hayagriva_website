"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { NAV, SITE } from "@/lib/site";
import type { Mode } from "@/lib/mode";

// Chapter → header colours. Sections declare `data-hdr="<key>"`.
const THEMES: Record<string, [string, string]> = {
  paper: ["#fbf6e1", "#00343b"],
  teal: ["#005f6b", "#fbf6e1"],
  deep: ["#00343b", "#fbf6e1"],
  saffron: ["#f2a900", "#231f20"],
  light: ["#f8c64e", "#231f20"],
  mint: ["#a9d0d4", "#00343b"],
};

// Mobile menu: every page as a tile in the brand's colours; Admissions in saffron.
const TILES = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Admissions", href: "/admissions" },
  { label: "Academics & sports", href: "/academics" },
  { label: "Facilities", href: "/facilities" },
  { label: "Events", href: "/events" },
  { label: "Photo albums", href: "/gallery" },
  { label: "Videos", href: "/videos" },
  { label: "Notices", href: "/notices" },
  { label: "Contact", href: "/contact" },
];
const TILE_FILLS = ["bg-teal text-paper", "bg-teal-deep text-paper", "bg-teal-light text-teal-deep", "bg-saffron-light text-ink"];

export default function Header({ mode, logo }: { mode: Mode; logo: string }) {
  // Main action: enquiry while admissions are open, the school office otherwise.
  const cta = mode.open
    ? { href: "/admissions#enquire", long: "Enquire now", short: "Enquire", drawer: `Enquire for ${mode.year}` }
    : { href: "/contact", long: "Contact us", short: "Contact", drawer: "Contact the school" };
  const ref = useRef<HTMLElement>(null);
  const [open, setOpen] = useState<string | null>(null);
  const [drawer, setDrawer] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setDrawer(false);
    setOpen(null);
  }, [pathname]);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const h = ref.current;
      if (!h) return;
      const y = h.offsetHeight / 2;
      const sections = document.querySelectorAll<HTMLElement>("[data-hdr]");
      let key = "paper";
      for (const s of sections) {
        const r = s.getBoundingClientRect();
        if (r.top <= y && r.bottom > y) key = s.dataset.hdr || key;
      }
      const [bg, ink] = THEMES[key] ?? THEMES.paper;
      h.style.setProperty("--hdr-bg", bg);
      h.style.setProperty("--hdr-ink", ink);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  useEffect(() => {
    document.documentElement.style.overflow = drawer ? "hidden" : "";
    return () => { document.documentElement.style.overflow = ""; };
  }, [drawer]);

  useEffect(() => {
    const close = (e: KeyboardEvent) => e.key === "Escape" && (setOpen(null), setDrawer(false));
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);

  return (
    <header ref={ref} className="site-header sticky top-0 z-50">
      <div className="wrap flex h-[68px] items-center justify-between gap-3 sm:h-[76px] sm:gap-6">
        <Link href="/" className="flex min-w-0 items-center gap-2 sm:gap-3" aria-label="Hayagriva International School, home">
          <Image src={logo} alt="" width={48} height={48} className="h-9 w-9 shrink-0 sm:h-12 sm:w-12" priority />
          <span className="whitespace-nowrap font-display text-[20px] font-bold leading-[1.02] sm:text-[22px]">
            Hayagriva
            <span className="hidden text-(length:--t-small) font-semibold sm:block">International School</span>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-0.5 xl:flex" onMouseLeave={() => setOpen(null)}>
          {NAV.map((item, idx) =>
            item.children ? (
              <div key={item.label} className="relative" onMouseEnter={() => setOpen(item.label)}>
                <button
                  type="button"
                  className={`flex items-center gap-1 rounded-full px-3 py-2 text-(length:--t-small) font-semibold hover:underline underline-offset-4 decoration-2 ${item.children.some((c) => c.href === pathname) ? "underline" : ""}`}
                  aria-expanded={open === item.label}
                  onClick={() => setOpen(open === item.label ? null : item.label)}
                >
                  {item.label}
                  <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true" className={`transition-transform ${open === item.label ? "rotate-180" : ""}`}>
                    <path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="2" />
                  </svg>
                </button>
                {open === item.label && (
                  <div className={`absolute top-full pt-2 ${idx >= NAV.length - 3 ? "right-0" : "left-0"}`}>
                    <ul className="min-w-[280px] whitespace-nowrap rounded-[20px] bg-paper p-2 text-teal-deep shadow-[0_18px_40px_rgba(0,52,59,0.22)]">
                      {item.children.map((c) => (
                        <li key={c.href}>
                          <Link href={c.href} aria-current={pathname === c.href ? "page" : undefined} className={`block rounded-[14px] px-4 py-3 text-(length:--t-small) font-semibold hover:bg-saffron-pale ${pathname === c.href ? "bg-saffron-pale" : ""}`}>
                            {c.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ) : (
              <Link key={item.href} href={item.href} aria-current={pathname === item.href ? "page" : undefined} className={`rounded-full px-3 py-2 text-(length:--t-small) font-semibold hover:underline underline-offset-4 decoration-2 ${pathname === item.href ? "underline" : ""}`}>
                {item.label}
              </Link>
            ),
          )}
          <Link href={cta.href} className="btn ml-3">{cta.long}</Link>
        </nav>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2 xl:hidden">
          <Link href={cta.href} className="btn !hidden !min-h-[42px] !px-3.5 !text-[15px] min-[340px]:!inline-flex sm:!min-h-[44px] sm:!px-4 sm:!text-[16px]">{cta.short}</Link>
          <button type="button" onClick={() => setDrawer(true)} className="flex h-[42px] items-center gap-2 rounded-full px-3 text-[15px] font-bold ring-2 ring-current sm:h-[44px] sm:text-[16px]" aria-expanded={drawer} aria-controls="drawer">
            <svg width="18" height="14" viewBox="0 0 18 14" aria-hidden="true"><path d="M1 2h16M1 7h16M1 12h10" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></svg>
            <span className="max-[389px]:sr-only">Menu</span>
          </button>
        </div>
      </div>

      {drawer && (
        <div id="drawer" role="dialog" aria-modal="true" aria-label="Menu" className="drawer fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-paper text-ink">
          <div className="wrap flex h-[68px] shrink-0 items-center justify-between sm:h-[76px]">
            <Link href="/" className="flex items-center gap-3" aria-label="Hayagriva International School, home">
              <Image src={logo} alt="" width={48} height={48} className="h-10 w-10 sm:h-12 sm:w-12" />
              <span className="whitespace-nowrap font-display text-[22px] font-bold leading-[1.02] text-teal-deep">
                Hayagriva
                <span className="block text-(length:--t-small) font-semibold">International School</span>
              </span>
            </Link>
            <button type="button" onClick={() => setDrawer(false)} aria-label="Close menu" className="grid h-12 w-12 place-items-center rounded-full bg-teal-deep text-paper">
              <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M3 3l12 12M15 3L3 15" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" /></svg>
            </button>
          </div>
          <nav aria-label="Mobile" className="wrap flex flex-1 flex-col pb-8 pt-2">
            <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {TILES.map((t, i) => {
                const here = pathname === t.href;
                const big = t.href === "/admissions";
                const last = i === TILES.length - 1;
                return (
                  <li key={t.href} className={big ? "col-span-2 sm:col-span-1" : last ? "col-span-2 sm:col-span-3" : ""} style={{ animationDelay: `${i * 25}ms` }}>
                    <Link
                      href={t.href}
                      aria-current={here ? "page" : undefined}
                      className={`drawer-tile flex min-h-[76px] items-end justify-between gap-2 rounded-[18px] p-4 font-display text-[22px] font-bold leading-[1.05] sm:min-h-[132px] sm:text-(length:--t-h3) ${big ? "bg-saffron text-ink" : TILE_FILLS[i % TILE_FILLS.length]}`}
                    >
                      <span>{big && mode.open ? `Admissions ${mode.year}` : t.label}</span>
                      {here && <span aria-hidden="true" className="mb-2 h-2.5 w-2.5 shrink-0 rounded-full bg-current" />}
                    </Link>
                  </li>
                );
              })}
            </ul>
            <div className="mt-auto pt-8">
              <div className="grid grid-cols-2 gap-2">
                <a href={SITE.phoneHref} className="btn btn-ink w-full">Call</a>
                <a href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noopener" className="btn w-full">WhatsApp</a>
              </div>
              <p className="mt-4 text-center text-(length:--t-small)">
                <a href={SITE.phoneHref} className="font-semibold">{SITE.phone}</a> · Kaikurichi, Pudukkottai
              </p>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
