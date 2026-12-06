"use client";
import Img from "@/components/Img";
import { useState } from "react";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

export default function PhotoGrid({ photos, title }: { photos: string[]; title: string }) {
  const [index, setIndex] = useState(-1);
  const cols = ["columns-1", "columns-1 sm:columns-2", "columns-2", "columns-2 md:columns-3", "columns-2 md:columns-3 lg:columns-4"][Math.min(photos.length, 4)];
  return (
    <>
      <ul className={`gap-3 ${cols}`}>
        {photos.map((src, i) => (
          <li key={src + i} className="mb-3 break-inside-avoid">
            <button onClick={() => setIndex(i)} className="lift block w-full overflow-hidden rounded-[20px] bg-saffron-light" aria-label={`Open photo ${i + 1} of ${photos.length}`}>
              <Img sizes="(min-width: 1024px) 25vw, 50vw" src={src} alt={`${title}, photo ${i + 1}`} loading="lazy" className="w-full" />
            </button>
          </li>
        ))}
      </ul>
      <Lightbox open={index >= 0} index={index} close={() => setIndex(-1)} slides={photos.map((src) => ({ src }))} />
    </>
  );
}
