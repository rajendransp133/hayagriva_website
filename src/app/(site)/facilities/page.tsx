import { seo } from "@/lib/seo";
import Img from "@/components/Img";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Backdrop from "@/components/Backdrop";
import { getPics } from "@/lib/data";
import { lists, pic } from "@/lib/images";

export const generateMetadata = () => seo({ path: "/facilities", title: "Campus & Facilities – CBSE School in Kaikurichi, Pudukkottai", description: "Smart and Montessori classrooms, library, labs, AC auditorium, CCTV, play areas, meals and AC school bus at Hayagriva International School, Pudukkottai." });

export const revalidate = 300;

export default async function Facilities() {
  const pics = await getPics();
  const { FACILITY_GROUPS, CARE_BLOCKS } = lists(pics);
  const [academic, care, play] = FACILITY_GROUPS;
  const withPic = academic.items.filter((f) => f.image);
  const noPic = academic.items.filter((f) => !f.image);
  return (
    <>
      <PageHero slot="page-facilities" tone="light" title="Spaces to Learn" note="Some pictures on this page are for illustration only. Photos of our own campus and students will be added soon." intro="Opportunities to explore. Freedom to excel. A thoughtfully designed campus for academic learning, physical fitness, creativity and holistic development." image={pic(pics, "facilities.hero")} imageAlt="Front view of the Hayagriva campus" />

      <section data-hdr="paper" className="chapter bg-paper">
        <div className="wrap">
          <h2 className="t-h2 text-teal-deep" data-reveal>{academic.title}</h2>
          <ul className="mt-12 grid gap-x-3 gap-y-10 sm:grid-cols-2 lg:grid-cols-3" data-reveal>
            {withPic.map((f, i) => {
              const wideEnd = noPic.length === 0 && i === withPic.length - 1 && (withPic.length + 1) % 3 === 2;
              return (
              <li key={f.name} className={i === 0 ? "sm:col-span-2" : wideEnd ? "lg:col-span-2" : ""}>
                <div className={`overflow-hidden rounded-[24px] bg-saffron-pale ${i === 0 ? "aspect-[16/9] sm:aspect-[2/1]" : wideEnd ? "aspect-[4/3] lg:aspect-[8/3]" : "aspect-[4/3]"}`}>
                  <Img sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" src={f.image} alt={f.name} className="h-full w-full object-cover transition-transform duration-700 hover:scale-105" loading="lazy" />
                </div>
                <h3 className="mt-4 text-(length:--t-card) font-bold">{f.name}</h3>
                <p className="mt-1 text-(length:--t-body)">{f.text}</p>
              </li>
              );
            })}
            {noPic.map((f) => (
              <li key={f.name} className="flex flex-col justify-end rounded-[24px] bg-saffron p-7 sm:col-span-2 lg:col-span-1">
                <p className="font-display text-(length:--t-h3) font-extrabold leading-[1.05]">{f.name}</p>
                <p className="mt-3 text-(length:--t-body)">{f.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section data-hdr="deep" className="chapter isolate bg-teal-deep text-paper">
        <Backdrop color="#00343b" pattern="light" />
        <div className="wrap grid12 gap-y-10">
          <h2 className="t-h2 col-span-12" data-reveal>{care.title}</h2>
          {/* Photo and cards share one row at equal height, so neither half is left empty. */}
          {care.items[0].image && (
            <div className="col-span-12 aspect-[4/3] overflow-hidden rounded-[24px] lg:col-span-7 lg:aspect-auto lg:min-h-[420px]" data-reveal>
              <Img sizes="(min-width: 1024px) 58vw, 100vw" src={care.items[0].image} alt={care.items[0].name} className="h-full w-full object-cover" loading="lazy" />
            </div>
          )}
          <ul className={`col-span-12 grid auto-rows-fr gap-[10px] sm:grid-cols-2 ${care.items[0].image ? "lg:col-span-5 lg:grid-cols-1" : ""}`} data-reveal>
            {care.items.map((f, i) => (
              <li key={f.name} className={`flex flex-col justify-end rounded-[24px] p-7 md:p-9 ${["bg-teal", "bg-saffron text-ink", "bg-teal-mid"][i % 3]}`}>
                <h3 className={`font-display text-(length:--t-h3) font-extrabold leading-[1.05] ${i % 3 === 1 ? "text-teal-deep" : "text-saffron-light"}`}>{f.name}</h3>
                <p className="mt-3 text-(length:--t-body)">{f.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section data-hdr="light" className="chapter isolate bg-saffron-light">
        <Backdrop color="#f8c64e" pattern="ink" />
        <div className="wrap">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end" data-reveal>
            <h2 className="t-h2 text-teal-deep">{play.title}</h2>
            <Link href="/academics#sports" className="btn">See the Sports List</Link>
          </div>
          <ul className="mt-12 grid gap-[10px] md:grid-cols-3" data-reveal>
            {play.items.map((f) => (
              <li key={f.name} className="overflow-hidden rounded-[24px] bg-paper">
                <Img sizes="(min-width: 768px) 33vw, 100vw" src={f.image} alt={f.name} className="aspect-[4/3] w-full object-cover" loading="lazy" />
                <div className="p-6">
                  <h3 className="text-(length:--t-card) font-bold">{f.name}</h3>
                  <p className="mt-1 text-(length:--t-body)">{f.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {CARE_BLOCKS.map((b, i) => (
        <section key={b.name} data-hdr={["saffron", "teal", "paper"][i]} className={`chapter ${["bg-saffron", "bg-teal text-paper", "bg-paper"][i]}`}>
          <div className="wrap grid12 items-center gap-y-10">
            <div className={`col-span-12 overflow-hidden rounded-[24px] md:col-span-6 ${i % 2 ? "md:order-2 md:col-start-7" : ""}`} data-reveal>
              <Img src={b.image} alt={b.alt} className={`aspect-[4/3] w-full object-cover ${i === 2 ? "drift object-bottom" : ""}`} loading="lazy" />
            </div>
            <div className={`col-span-12 md:col-span-5 ${i % 2 ? "md:order-1" : "md:col-start-8"}`} data-reveal>
              <h2 className={`t-h2 ${i === 1 ? "" : "text-teal-deep"}`}>{b.name}</h2>
              <p className="mt-6 text-(length:--t-lead) leading-[1.55]">{b.text}</p>
              {i === 2 && <Link href="/admissions#enquire" className="btn mt-8">Book a Campus Visit</Link>}
            </div>
          </div>
        </section>
      ))}
    </>
  );
}
