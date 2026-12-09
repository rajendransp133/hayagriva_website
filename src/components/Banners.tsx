"use client";
import Img from "@/components/Img";
import { useState } from "react";
import Lightbox from "yet-another-react-lightbox";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import "yet-another-react-lightbox/styles.css";
import type { Banner } from "@/lib/types";

/** Admission posters: shown large; tap to open full screen with pinch / scroll zoom. */
export default function Banners({ banners }: { banners: Banner[] }) {
  const [i, setI] = useState(0);
  const [open, setOpen] = useState(false);
  const b = banners[i];
  const full = (x: Banner) => x.full_url || x.image_url;
  return (
    <div className="mt-10">
      <button type="button" onClick={() => setOpen(true)} className="lift mx-auto block w-full max-w-[880px] cursor-zoom-in overflow-hidden rounded-[24px] bg-paper" aria-label={`Open ${b.title} full screen`}>
        <Img sizes="(min-width: 1024px) 60vw, 100vw" src={b.image_url} alt={b.title} className="block h-auto w-full" />
      </button>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <button type="button" className="btn" onClick={() => setOpen(true)}>View Full Size</button>
        <a className="btn btn-paper" href={full(b)} download>Download Poster</a>
        {banners.length > 1 && (
          <>
            <button type="button" className="btn btn-paper" onClick={() => setI((i - 1 + banners.length) % banners.length)}>Previous</button>
            <span className="tabular text-(length:--t-body)">{i + 1} / {banners.length}</span>
            <button type="button" className="btn btn-paper" onClick={() => setI((i + 1) % banners.length)}>Next</button>
          </>
        )}
      </div>
      <Lightbox
        open={open}
        close={() => setOpen(false)}
        index={i}
        on={{ view: ({ index }) => setI(index) }}
        slides={banners.map((x) => ({ src: full(x), alt: x.title }))}
        plugins={[Zoom]}
        zoom={{ maxZoomPixelRatio: 3, scrollToZoom: true }}
        carousel={{ finite: banners.length < 2 }}
        render={banners.length < 2 ? { buttonPrev: () => null, buttonNext: () => null } : undefined}
      />
    </div>
  );
}
