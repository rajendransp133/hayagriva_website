"use client";
import { useEffect, useRef, useState } from "react";

// The home hero's top field: logo animation v3 ("Kolam line") played live as HTML/GSAP in the space
// above the ADMISSIONS / OPEN headline. The field starts dark teal (the kolam's earth) and turns cream
// when the animation's dawn spreads ("paper" message) — the hero follows via data-logo on .hero.
// Pages are built from logo/animation_v3 by scripts/build_intro.py into public/intro/.
// The home popup waits for "logo-intro-done".

// Before paint: tell the popup to wait (unless the popup is switched off for this visit).
const flag = `try{if(!/no(intro|popup)/.test(location.search))document.documentElement.dataset.intro="play"}catch(e){}`;

function pickFormat(el: HTMLElement) {
  const r = el.clientWidth / Math.max(1, el.clientHeight);
  return r > 1.25 ? "landscape" : r < 0.8 ? "vertical" : "square";
}

export default function LogoIntro() {
  const box = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  const [src, setSrc] = useState<string | null>(null);
  const [run, setRun] = useState(0);
  const [ready, setReady] = useState(false);
  const [done, setDone] = useState(false);
  const [failed, setFailed] = useState(false);

  const field = (state: "earth" | "paper") => {
    const hero = box.current?.closest<HTMLElement>(".hero");
    if (hero) hero.dataset.logo = state;
  };

  // Layout for the box's shape; reload only if the shape class changes on resize.
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const set = () => setSrc((cur) => {
      const next = `/intro/logo-${pickFormat(el)}.html`;
      return cur === next ? cur : next;
    });
    set();
    const ro = new ResizeObserver(set);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const announce = () => {
      if (document.documentElement.dataset.intro !== "play") return;
      document.documentElement.dataset.intro = "done";
      window.dispatchEvent(new Event("logo-intro-done"));
    };
    const onMsg = (e: MessageEvent) => {
      if (e.origin !== location.origin || e.source !== frame.current?.contentWindow || e.data?.type !== "logo-intro") return;
      if (e.data.state === "ready") setReady(true);
      if (e.data.state === "paper") field("paper");
      if (e.data.state === "done") { setDone(true); announce(); }
    };
    window.addEventListener("message", onMsg);
    const safety = setTimeout(announce, 12000);
    return () => { window.removeEventListener("message", onMsg); clearTimeout(safety); };
  }, []);

  // Not started within 5 s (slow or blocked) → the still seal on the cream field.
  useEffect(() => {
    if (!src || ready) return;
    const t = setTimeout(() => { setFailed(true); field("paper"); }, 5000);
    return () => clearTimeout(t);
  }, [src, ready, run]);

  const replay = () => { field("earth"); setReady(false); setDone(false); setRun((n) => n + 1); };

  return (
    <div ref={box} className="hero-logo">
      <script dangerouslySetInnerHTML={{ __html: flag }} />
      {failed ? (
        <div className="grid h-full place-items-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/seal-with-motto.svg" alt="" className="h-[78%] w-auto" />
        </div>
      ) : src && (
        <iframe
          key={`${src}-${run}`}
          ref={frame}
          src={src}
          title="Hayagriva International School logo animation"
          aria-hidden="true"
          tabIndex={-1}
          className={`absolute -inset-[2px] h-[calc(100%+4px)] w-[calc(100%+4px)] border-0 transition-opacity duration-300 ${ready ? "opacity-100" : "opacity-0"}`}
        />
      )}
      {done && !failed && (
        <button
          type="button"
          onClick={replay}
          className="absolute right-[var(--m)] top-3 rounded-full bg-teal-deep px-4 py-2 text-(length:--t-small) font-bold text-paper hover:bg-teal"
        >
          Replay
        </button>
      )}
    </div>
  );
}
