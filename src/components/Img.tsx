/* eslint-disable @next/next/no-img-element */
import type { ImgHTMLAttributes } from "react";

/**
 * Drop-in <img> that serves pictures through Next's image optimiser (AVIF/WebP, resized to the screen).
 * It keeps the plain <img> element, so every class, animation and object-fit on the page works unchanged.
 * Local /media files and Supabase Storage pictures are optimised; SVGs and other hosts pass through as they are.
 * `sizes` says how wide the picture shows (default: half the screen on desktop, full width on phones).
 */
const WIDTHS = [256, 384, 640, 828, 1080, 1200, 1920, 2048];

function optimisable(src: string) {
  if (/\.svg(\?|$)/i.test(src)) return false;
  if (src.startsWith("/")) return true;
  return /^https:\/\/[^/]+\.supabase\.co\/storage\/v1\/object\/public\//.test(src);
}

export default function Img({ src, sizes = "(min-width: 1024px) 50vw, 100vw", decoding = "async", ...rest }: Omit<ImgHTMLAttributes<HTMLImageElement>, "src"> & { src?: string }) {
  if (!src || !optimisable(src)) return <img src={src} decoding={decoding} {...rest} />;
  const url = (w: number) => `/_next/image?url=${encodeURIComponent(src)}&w=${w}&q=75`;
  return <img src={url(1080)} srcSet={WIDTHS.map((w) => `${url(w)} ${w}w`).join(", ")} sizes={sizes} decoding={decoding} {...rest} />;
}
