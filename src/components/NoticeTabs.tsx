"use client";

import Link from "next/link";
import { useState } from "react";

export type Band = { id: string; date: string; day: string; title: string; note?: string | null; href?: string | null; action?: string };
export type Tab = { key: string; label: string; count: string; bands: Band[]; more: string };

export default function NoticeTabs({ tabs }: { tabs: Tab[] }) {
  const [active, setActive] = useState(0);
  const tab = tabs[active];
  return (
    <div className="mt-14 grid gap-6 md:grid-cols-[180px_1fr] md:gap-10">
      <div role="tablist" aria-label="Notice board" className="sticky top-[68px] z-10 grid grid-cols-3 gap-[6px] sm:top-[76px] md:static md:grid-cols-1 md:content-start">
        {tabs.map((t, i) => (
          <button
            key={t.key}
            role="tab"
            id={`tab-${t.key}`}
            aria-selected={active === i}
            aria-controls={`panel-${t.key}`}
            onClick={() => setActive(i)}
            className={`flex h-[72px] min-w-0 flex-col items-start justify-center rounded-[18px] px-3 text-left sm:px-4 transition-colors ${
              active === i ? "bg-saffron text-ink" : "bg-teal-dark text-paper hover:bg-teal-mid"
            }`}
          >
            <span className="text-[16px] font-bold leading-[1.3] sm:text-[18px]">{t.label}</span>
            <span className="text-[16px] leading-[1.3]">{t.count}</span>
          </button>
        ))}
      </div>
      <div id={`panel-${tab.key}`} role="tabpanel" aria-labelledby={`tab-${tab.key}`}>
        {tab.bands.length === 0 ? (
          <p className="rounded-[18px] bg-teal-dark p-6 text-[18px]">Nothing here yet. Check back soon.</p>
        ) : (
          <ul className="grid gap-1">
            {tab.bands.map((b, i) => (
              <li key={b.id} className={`flex flex-col gap-2 rounded-[18px] px-5 py-4 md:grid md:min-h-[84px] md:grid-cols-[150px_1fr_auto] md:items-center md:gap-x-6 md:gap-y-1 ${i % 2 ? "bg-teal-dark" : "bg-teal-deep"}`}>
                {/* Phone: date and day on one line. Desktop: day under the date in its own column. */}
                <span className="tabular text-[16px] leading-[1.35] md:text-[18px]">
                  <span className="font-bold text-saffron-light">{b.date}</span>
                  <span className="text-paper md:hidden"> · </span>
                  <span className="text-paper md:block md:text-[16px]">{b.day}</span>
                </span>
                <span className="grid gap-1">
                  <span className="text-[18px] font-semibold leading-[1.35]">{b.title}</span>
                  {b.note && <span className="line-clamp-2 text-[16px] leading-[1.35] text-paper/85 md:line-clamp-1">{b.note}</span>}
                </span>
                {b.href && (
                  <Link href={b.href} className="link self-start text-[16px] font-semibold leading-[1.35] md:justify-self-end md:self-center">
                    {b.action ?? "Open"}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        )}
        <Link href={tab.more} className="link mt-6 inline-block text-[16px] font-semibold">See all {tab.label.toLowerCase()}</Link>
      </div>
    </div>
  );
}
