"use client";
import { useMemo, useState, useTransition } from "react";
import type { Slot } from "@/lib/images";
import { setPicture } from "@/app/admin/actions";
import { upload } from "./upload";

/** All page pictures, grouped by page: preview, Replace (upload) and Reset to original. */
export default function PicturesManager({ slots, pages, current }: { slots: Slot[]; pages: readonly string[]; current: Record<string, string> }) {
  const [page, setPage] = useState<string>(pages[0]);
  const [pics, setPics] = useState(current);
  const [busy, setBusy] = useState<string | null>(null);
  const [msg, setMsg] = useState<{ key: string; text: string; bad?: boolean } | null>(null);
  const [, start] = useTransition();
  const shown = useMemo(() => slots.filter((s) => s.page === page), [slots, page]);
  const count = (p: string) => slots.filter((s) => s.page === p && pics[s.key]).length;

  async function replace(slot: Slot, file: File | undefined) {
    if (!file) return;
    setBusy(slot.key); setMsg(null);
    try {
      const url = await upload(file, "media");
      const r = await setPicture(slot.key, url);
      if (r.error) throw new Error(r.error);
      setPics((p) => ({ ...p, [slot.key]: url }));
      setMsg({ key: slot.key, text: "Replaced. The website is updated." });
    } catch (e) {
      setMsg({ key: slot.key, text: `Could not replace: ${(e as Error).message}`, bad: true });
    } finally {
      setBusy(null);
    }
  }

  function reset(slot: Slot) {
    setBusy(slot.key); setMsg(null);
    start(async () => {
      const r = await setPicture(slot.key, null);
      if (r.error) setMsg({ key: slot.key, text: r.error, bad: true });
      else {
        setPics((p) => { const n = { ...p }; delete n[slot.key]; return n; });
        setMsg({ key: slot.key, text: "Back to the original picture." });
      }
      setBusy(null);
    });
  }

  return (
    <div className="mt-6">
      <div role="tablist" aria-label="Page" className="flex flex-wrap gap-2">
        {pages.map((p) => (
          <button
            key={p}
            role="tab"
            aria-selected={page === p}
            onClick={() => setPage(p)}
            className={`rounded-full px-4 py-2 text-[14px] font-semibold ${page === p ? "bg-teal text-white" : "bg-white text-ink ring-1 ring-[#e4dcc2] hover:bg-[#fbf8ee]"}`}
          >
            {p}{count(p) ? ` · ${count(p)} changed` : ""}
          </button>
        ))}
      </div>

      <ul className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {shown.map((s) => {
          const changed = !!pics[s.key];
          const src = pics[s.key] ?? s.src;
          return (
            <li key={s.key} className="flex flex-col overflow-hidden rounded-[14px] border border-[#e4dcc2] bg-white">
              <div className="relative aspect-[4/3] bg-[#f4efdc]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src} alt="" className="absolute inset-0 h-full w-full object-contain" loading="lazy" />
              </div>
              <div className="flex flex-1 flex-col gap-3 p-4">
                <div>
                  <p className="font-semibold leading-snug">{s.label}</p>
                  <p className="mt-1 text-[13px]">{changed ? "Replaced picture" : "Original picture"}</p>
                  {s.note && <p className="mt-1 text-[13px] text-[#6b5f3a]">{s.note}</p>}
                </div>
                <div className="mt-auto flex flex-wrap items-center gap-2">
                  <label className={`inline-flex h-10 cursor-pointer items-center rounded-[10px] bg-teal px-4 text-[14px] font-semibold text-white hover:bg-teal-dark ${busy ? "pointer-events-none opacity-60" : ""}`}>
                    {busy === s.key ? "Saving…" : "Replace"}
                    <input type="file" accept="image/*" className="sr-only" onChange={(e) => { replace(s, e.target.files?.[0]); e.target.value = ""; }} />
                  </label>
                  {changed && (
                    <button type="button" disabled={!!busy} onClick={() => reset(s)} className="inline-flex h-10 items-center rounded-[10px] px-3 text-[14px] font-semibold ring-1 ring-[#d9d0b3] hover:bg-[#fbf8ee] disabled:opacity-60">
                      Reset to original
                    </button>
                  )}
                </div>
                {msg?.key === s.key && (
                  <p role="status" className={`text-[13px] font-semibold ${msg.bad ? "text-[#b3261e]" : "text-[#1d5b38]"}`}>{msg.text}</p>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
