import type { Doc } from "@/lib/types";
import { fmtDate } from "@/lib/format";

/** Banded list of documents/links, grouped by category when present. */
export default function DocList({ docs, empty = "Documents will be published here soon." }: { docs: Doc[]; empty?: string }) {
  if (docs.length === 0) return <p className="rounded-[18px] bg-saffron-pale p-6 text-(length:--t-body)">{empty}</p>;
  const groups = new Map<string, Doc[]>();
  for (const d of docs) {
    const k = d.category || "";
    groups.set(k, [...(groups.get(k) ?? []), d]);
  }
  return (
    <div className="space-y-20">
      {[...groups].map(([cat, items]) => (
        <div key={cat || "all"} data-reveal>
          {cat && <h2 className="mb-4 font-display text-(length:--t-h3) font-bold text-teal-deep">{cat}</h2>}
          <ul className="grid gap-1 lg:grid-cols-2 lg:gap-x-3">
            {items.map((d, i) => {
              const href = d.file_url || d.url;
              return (
                <li key={d.id} className={`grid items-center gap-x-6 gap-y-2 rounded-[18px] px-5 py-4 md:grid-cols-[1fr_auto] ${i % 2 ? "bg-saffron-pale" : "bg-[#f6eccb]"}`}>
                  <div>
                    <p className="text-(length:--t-body) font-semibold leading-snug">{d.title}</p>
                    {(d.description || d.date) && (
                      <p className="mt-0.5 text-(length:--t-small)">{[d.date && fmtDate(d.date), d.description].filter(Boolean).join(" · ")}</p>
                    )}
                  </div>
                  {href ? (
                    <div className="flex gap-2">
                      <a href={href} target="_blank" rel="noopener" className="btn !min-h-[42px] btn-ink">{d.file_url ? "View" : "Open"}</a>
                      {d.file_url && <a href={d.file_url} download className="btn !min-h-[42px]">Download</a>}
                    </div>
                  ) : (
                    <span className="text-(length:--t-small) font-semibold text-teal">To be uploaded</span>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );
}
