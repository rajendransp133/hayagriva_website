"use client";
import Img from "@/components/Img";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Popup as P } from "@/lib/types";

export default function Popup({ popup }: { popup: P }) {
  const [show, setShow] = useState(false);
  const [i, setI] = useState(0);
  const images = popup.images ?? [];
  const key = "popup-" + popup.id;
  // Height of the text block, so the picture can take only what is left of the screen (no scrolling on phones).
  const textRef = useRef<HTMLDivElement>(null);
  const [textH, setTextH] = useState(0);

  useEffect(() => {
    if (sessionStorage.getItem(key) || location.search.includes("nopopup")) return;
    let t: ReturnType<typeof setTimeout> | undefined;
    const start = () => { t = setTimeout(() => setShow(true), 1800); };
    // On the home page, wait until the logo intro has finished.
    if (document.documentElement.dataset.intro === "play") window.addEventListener("logo-intro-done", start, { once: true });
    else start();
    return () => { clearTimeout(t); window.removeEventListener("logo-intro-done", start); };
  }, [key]);

  const close = () => {
    sessionStorage.setItem(key, "1");
    setShow(false);
  };

  useEffect(() => {
    if (!show) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  useEffect(() => {
    const el = textRef.current;
    if (!show || !el) return;
    const ro = new ResizeObserver(() => setTextH(el.offsetHeight));
    ro.observe(el);
    return () => ro.disconnect();
  }, [show]);

  if (!show) return null;
  return (
    <div className="fixed inset-0 z-[70] grid place-items-center bg-ink/70 p-4" onClick={close}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="popup-title"
        className="relative flex max-h-[calc(100svh-2rem)] w-full max-w-[880px] flex-col overflow-hidden rounded-[24px] bg-saffron text-ink shadow-[0_30px_80px_rgba(0,0,0,0.4)] md:grid md:max-h-[92svh] md:grid-cols-[1fr_1.1fr] md:overflow-auto"
        style={{ ["--txt" as string]: `${textH}px` }}
        onClick={(e) => e.stopPropagation()}
      >
        {images.length > 0 && (
          <div className="relative shrink-0 bg-teal-deep">
            <Img sizes="(min-width: 768px) 60vw, 100vw" src={images[i]} alt={popup.title} className="mx-auto h-auto max-h-[calc(100svh-2rem-var(--txt))] w-full object-contain md:h-full md:max-h-[80svh]" />
            {images.length > 1 && (
              <div className="absolute inset-x-0 bottom-3 flex justify-center gap-2">
                <button className="btn btn-paper !min-h-[40px]" onClick={() => setI((i - 1 + images.length) % images.length)} aria-label="Previous picture">Prev</button>
                <button className="btn btn-paper !min-h-[40px]" onClick={() => setI((i + 1) % images.length)} aria-label="Next picture">Next</button>
              </div>
            )}
          </div>
        )}
        <div ref={textRef} className="flex shrink-0 flex-col gap-3 p-5 sm:gap-5 sm:p-7 md:shrink md:p-10">
          <h2 id="popup-title" className="t-h2 !text-[clamp(24px,6.6vw,30px)] sm:!text-(length:--t-h2)">{popup.title}</h2>
          {popup.message && <p className="line-clamp-4 text-(length:--t-body) sm:line-clamp-none">{popup.message}</p>}
          <div className="mt-auto flex flex-wrap gap-2 sm:gap-3">
            {popup.link && (
              <Link href={popup.link} className="btn btn-ink" onClick={close}>{popup.link_label || "Read More"}</Link>
            )}
            <button className="btn btn-paper" onClick={close}>Close</button>
          </div>
        </div>
      </div>
    </div>
  );
}
