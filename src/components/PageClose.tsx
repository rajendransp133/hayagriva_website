import Img from "@/components/Img";
import Link from "next/link";
import { getMode, getPics } from "@/lib/data";
import { pic } from "@/lib/images";

const PICS = [
  { key: "close.1", alt: "The Hayagriva campus at golden hour", cls: "object-cover object-bottom" },
  { key: "close.2", alt: "Young children in the yellow uniform", cls: "object-contain object-bottom bg-saffron-light" },
  { key: "close.3", alt: "An AC smart classroom", cls: "object-cover" },
  { key: "close.4", alt: "Primary students in the lavender and grey uniform", cls: "object-contain object-bottom bg-teal-light" },
];

/** Shared closing chapter for list pages: real pictures and the main action (admissions or contact, by website mode). */
export default async function PageClose() {
  const [mode, pics] = await Promise.all([getMode(), getPics()]);
  return (
    <section data-hdr="saffron" className="chapter bg-saffron" aria-labelledby="close-title">
      <div className="wrap">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end" data-reveal>
          <h2 id="close-title" className={`t-h2 ${mode.open ? "md:whitespace-nowrap" : "max-w-[16ch]"}`}>{mode.open ? `Admissions open for ${mode.year}` : "Come and See the Campus"}</h2>
          <div className="flex flex-wrap gap-3">
            {mode.open
              ? <Link href="/admissions#enquire" className="btn btn-ink">Enquire Now</Link>
              : <Link href="/contact" className="btn btn-ink">Contact Us</Link>}
            <Link href="/gallery" className="btn btn-paper">See the Campus</Link>
          </div>
        </div>
        <ul className="mt-12 grid grid-cols-2 gap-[10px] md:grid-cols-4" data-reveal>
          {PICS.map((p) => ({ ...p, src: pic(pics, p.key) })).map((p) => (
            <li key={p.key} className="lift aspect-[4/5] overflow-hidden rounded-[24px]">
              <Img sizes="(min-width: 768px) 25vw, 50vw" src={p.src} alt={p.alt} className={`h-full w-full ${p.cls}`} loading="lazy" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
