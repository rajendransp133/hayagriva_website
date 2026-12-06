import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <section data-hdr="saffron" className="grid min-h-[70svh] place-items-center bg-saffron px-6 text-center">
      <div>
        <h1 className="t-display !text-(length:--t-hero)">Lost?</h1>
        <p className="mt-4 text-(length:--t-body)">That page has galloped away.</p>
        <Link href="/" className="btn btn-ink mt-8">Back to home</Link>
      </div>
    </section>
  );
}
