import Img from "@/components/Img";
import type { Background } from "@/lib/types";
import Backdrop from "./Backdrop";
import Doodle from "./Doodle";
import EnquiryForm from "./EnquiryForm";
import { getPics } from "@/lib/data";
import { pic } from "@/lib/images";


/** Enquiry block used on Home and Admissions: moving photo strip, heading, form bar. */
export default async function EnquireSection({ title, text, full = false, bg, year = null }: { title: string; text: string; full?: boolean; bg?: Background; year?: string | null }) {
  const pics = await getPics();
  const STRIP = Array.from({ length: 12 }, (_, i) => pic(pics, `enquire.${i + 1}`));
  return (
    <section id="enquire" data-hdr="paper" className="relative isolate scroll-mt-[76px] overflow-hidden bg-paper pb-[var(--gap)] pt-12" aria-labelledby="enquire-title">
      <Backdrop bg={bg} color="#fbf6e1" pattern="teal" />
      <div className="overflow-hidden" aria-hidden="true">
        <div className="marquee gap-2" style={{ ["--dur" as string]: "70s" }}>
          {[...STRIP, ...STRIP].map((src, i) => (
            <div key={i} className={`h-[110px] shrink-0 overflow-hidden rounded-[18px] bg-saffron-pale md:h-[150px] ${["aspect-[3/4]", "aspect-square", "aspect-[3/2]"][i % 3]}`}>
              <Img sizes="220px" src={src} alt="" loading="lazy" className={`h-full w-full ${/^\/media\/.*\.webp$/.test(src) ? "object-contain object-bottom" : "object-cover"}`} />
            </div>
          ))}
        </div>
      </div>
      <div className="wrap mt-[72px]" data-reveal>
        <h2 id="enquire-title" className="t-h2 relative max-w-[16ch] text-teal-deep">{title}<Doodle name="plane" className="-right-20 top-0 hidden h-16 w-16 text-teal-deep md:block" /></h2>
        <p className="mt-4 max-w-[52ch] text-(length:--t-body)">{text}</p>
        <div className="mt-10">
          <EnquiryForm full={full} year={year} />
        </div>
      </div>
    </section>
  );
}
