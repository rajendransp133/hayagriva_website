"use client";
import Img from "@/components/Img";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { Popup as P } from "@/lib/types";

export default function Popup({ popup }: { popup: P }) {
  const [show, setShow] = useState(false);
  const [i, setI] = useState(0);
  const images = popup.images ?? [];
  const key = "popup-" + popup.id;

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

  if (!show) return null;
  return (
    <div className="fixed inset-0 z-[70] grid place-items-center bg-ink/70 p-4" onClick={close}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="popup-title"
        className="relative grid max-h-[92svh] w-full max-w-[880px] overflow-auto rounded-[24px] bg-saffron text-ink shadow-[0_30px_80px_rgba(0,0,0,0.4)] md:grid-cols-[1fr_1.1fr]"
        onClick={(e) => e.stopPropagation()}
      >
        {images.length > 0 && (
          <div className="relative bg-teal-deep">
            <Img sizes="(min-width: 768px) 60vw, 100vw" src={images[i]} alt={popup.title} className="h-full max-h-[60svh] w-full object-contain md:max-h-[80svh]" />
            {images.length > 1 && (
              <div className="absolute inset-x-0 bottom-3 flex justify-center gap-2">
                <button className="btn btn-paper !min-h-[40px]" onClick={() => setI((i - 1 + images.length) % images.length)} aria-label="Previous picture">Prev</button>
                <button className="btn btn-paper !min-h-[40px]" onClick={() => setI((i + 1) % images.length)} aria-label="Next picture">Next</button>
              </div>
            )}
          </div>
        )}
        <div className="flex flex-col gap-5 p-7 md:p-10">
          <h2 id="popup-title" className="t-h2 !text-(length:--t-h2)">{popup.title}</h2>
          {popup.message && <p className="text-[18px]">{popup.message}</p>}
          <div className="mt-auto flex flex-wrap gap-3">
            {popup.link && (
              <Link href={popup.link} className="btn btn-ink" onClick={close}>{popup.link_label || "Read more"}</Link>
            )}
            <button className="btn btn-paper" onClick={close}>Close</button>
          </div>
        </div>
      </div>
    </div>
  );
}
