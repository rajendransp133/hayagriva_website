import Img from "@/components/Img";
import { getBackgrounds } from "@/lib/data";
import Backdrop from "./Backdrop";
import Doodle from "./Doodle";

const TONES = {
  teal: { cls: "bg-teal text-paper", body: "text-white", hdr: "teal", accent: "text-saffron-light", color: "#005f6b", pattern: "light" },
  deep: { body: "", cls: "bg-teal-deep text-paper", hdr: "deep", accent: "text-saffron-light", color: "#00343b", pattern: "light" },
  saffron: { body: "", cls: "bg-saffron text-ink", hdr: "saffron", accent: "text-teal-deep", color: "#f2a900", pattern: "ink" },
  light: { body: "", cls: "bg-saffron-light text-ink", hdr: "light", accent: "text-teal-deep", color: "#f8c64e", pattern: "ink" },
  mint: { body: "", cls: "bg-teal-light text-teal-deep", hdr: "mint", accent: "text-teal", color: "#a9d0d4", pattern: "teal" },
} as const;

/** Inner-page opener: a full colour field with the page title set very large. */
export default async function PageHero({
  title, intro, note, tone = "teal", image, imageAlt = "", cutout = false, slot, children,
}: {
  slot?: string; title: string; intro: React.ReactNode; note?: string; tone?: keyof typeof TONES; image?: string; imageAlt?: string; cutout?: boolean; children?: React.ReactNode;
}) {
  const t = TONES[tone];
  const bg = slot ? (await getBackgrounds())[slot] : undefined;
  return (
    <section data-hdr={t.hdr} className={`${t.cls} relative isolate overflow-hidden`}>
      <Backdrop bg={bg} color={t.color} pattern={t.pattern as "light" | "ink" | "teal"} />
      <Doodle name="star" className={`right-[4%] top-8 h-12 w-12 ${t.accent}`} />
      <div className="wrap grid12 min-h-[min(78svh,760px)] items-end gap-y-8 pb-[clamp(48px,7vw,96px)] pt-[clamp(48px,8vw,120px)]">
        <div className={`col-span-12 ${image ? "lg:col-span-7" : "lg:col-span-10"}`} data-reveal>
          <h1 className="font-display font-extrabold leading-[0.9] tracking-[-0.03em] text-(length:--t-hero) text-balance">{title}</h1>
          <p className={`mt-6 max-w-[48ch] text-(length:--t-lead) leading-snug ${t.body}`}>{intro}</p>
          {note && <p className="mt-4 max-w-[52ch] text-(length:--t-small) italic leading-snug opacity-80">{note}</p>}
          {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
        </div>
        {image && (
          <div className="col-span-12 lg:col-span-5" data-reveal>
            {cutout ? (
              <Img sizes="(min-width: 1024px) 40vw, 90vw" src={image} alt={imageAlt} className="hop mx-auto h-auto max-h-[56svh] w-full object-contain" />
            ) : (
              <div className="aspect-[4/5] max-h-[60svh] w-full overflow-hidden rounded-[24px] lg:ml-auto">
                <Img sizes="(min-width: 1024px) 40vw, 100vw" src={image} alt={imageAlt} className="drift h-full w-full object-cover" />
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
