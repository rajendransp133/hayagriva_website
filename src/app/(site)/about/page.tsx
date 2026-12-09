import { seo } from "@/lib/seo";
import Img from "@/components/Img";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Backdrop from "@/components/Backdrop";
import { getPics, getSettings } from "@/lib/data";
import { SITE } from "@/lib/site";
import { lists, pic } from "@/lib/images";
import { keepNames } from "@/lib/text";

export const generateMetadata = () => seo({ path: "/about", title: "About Us – English-Medium CBSE School in Pudukkottai", description: "Story, vision, mission, values and leaders of Hayagriva International School, an English-medium CBSE school in Kaikurichi, Pudukkottai. Established 2027." });
export const revalidate = 300;

// The traditional order of reverence, mother to the divine: each step rises and deepens.
const VALUES = [
  { word: "MATA", meaning: "Mother", alt: "Yashoda with the young Krishna, painting by Raja Ravi Varma", text: "Unconditional love, care and compassion.", cls: "bg-paper text-teal-deep" },
  { word: "PITA", meaning: "Father", alt: "Vasudeva carrying the infant Krishna across the Yamuna, Indian miniature painting", text: "Inner strength, guidance and personal responsibility.", cls: "bg-teal-light text-teal-deep" },
  { word: "GURU", meaning: "Teacher", alt: "Krishna and Balarama studying with their guru Sandipani, Indian manuscript painting", text: "Knowledge, guidance and timeless wisdom.", cls: "bg-teal text-paper" },
  { word: "DEIVAM", meaning: "Divine", alt: "Goddess Saraswati with her veena, painting by Raja Ravi Varma", text: "Faith, gratitude and humility.", cls: "bg-teal-deep text-paper" },
];

const MOTTO = [
  ["Aspire", "Dream high, guided by wisdom."],
  ["Rise", "Overcome challenges with strength and determination."],
  ["Shine", "Achieve excellence with humility and compassion."],
];

const CHARACTER = ["Self-discipline", "Punctuality", "Mutual Respect", "Positive Behaviour", "Accountability", "Honesty", "Integrity", "Empathy", "Kindness", "Patience", "Self-control", "Teamwork", "Leadership", "Social Responsibility"];

export default async function About() {
  const [s, pics] = await Promise.all([getSettings(), getPics()]);
  const { LEADERS } = lists(pics);
  const messages = { chairman: s.chairman_message, secretary: s.secretary_message };
  const paras = s.about_text.split(/\n\s*\n/).filter(Boolean);
  return (
    <>
      <PageHero slot="page-about" tone="teal" title="About Hayagriva" intro={<span className="block text-(length:--t-body) sm:whitespace-nowrap">{SITE.tagline}.</span>} image={pic(pics, "about.hero")} imageAlt="The Hayagriva International School logo: the horse and open book in a laurel seal with the motto Aspire, Rise, Shine" cutout />

      <section data-hdr="paper" className="chapter bg-paper">
        <div className="wrap grid12 gap-y-10">
          <div className="col-span-12 lg:col-span-4" data-reveal>
            <h2 className="t-h2 text-teal-deep">About Us</h2>
            <p className="mt-4 text-(length:--t-body) font-semibold">Established {SITE.established} · CBSE Curriculum</p>
            <p className="mt-3 text-(length:--t-small) font-bold uppercase tracking-[0.14em] text-teal">{SITE.values.join(" · ")}</p>
            <Link href="/academics#sports" className="group mt-8 block max-w-[420px]">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[24px] bg-saffron-pale">
                <Img sizes="(min-width: 1024px) 30vw, 90vw" src={pic(pics, "sport.pickleball")} alt="A pickleball court" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
                <p className="sport-seal" aria-label="1st time in Pudukkottai"><span>1st</span><span>time in</span><span>Pudukkottai</span></p>
              </div>
              <p className="mt-3 text-(length:--t-card) font-bold text-teal-deep">Pickleball <span className="font-semibold text-ink">· 1st time in Pudukkottai</span></p>
            </Link>
          </div>
          <div className="col-span-12 space-y-6 text-(length:--t-lead) leading-[1.5] lg:col-span-7 lg:col-start-6" data-reveal>
            {paras.map((p, i) => <p key={i}>{keepNames(p)}</p>)}
          </div>
          <div className="col-span-12 mt-6 grid gap-[10px] md:grid-cols-2" data-reveal>
            <div className="rounded-[24px] bg-teal-deep p-7 text-paper md:p-10">
              <h3 className="font-display text-(length:--t-h3) font-extrabold leading-none text-saffron-light">Our Vision</h3>
              <p className="mt-6 text-(length:--t-lead) leading-[1.5]">{s.vision_text}</p>
            </div>
            <div className="rounded-[24px] bg-saffron p-7 text-ink md:p-10">
              <h3 className="font-display text-(length:--t-h3) font-extrabold leading-none text-teal-deep">Our Mission</h3>
              <p className="mt-6 text-(length:--t-lead) leading-[1.5]">{s.mission_text}</p>
            </div>
          </div>
        </div>
      </section>

      <section data-hdr="saffron" className="chapter isolate bg-saffron" aria-labelledby="values-title">
        <Backdrop color="#f2a900" pattern="ink" />
        <div className="wrap grid12 gap-y-12">
          <div className="col-span-12 lg:col-span-4" data-reveal>
            <h2 id="values-title" className="t-h2">Our Values</h2>
            <p className="mt-6 max-w-[38ch] text-(length:--t-body) leading-[1.55]">Our values embody the essence of Hayagriva, drawing on timeless principles that shape our character and guide our lives.</p>
            <p className="mt-4 max-w-[38ch] text-(length:--t-body) font-semibold leading-[1.55]">These values form the roots of our character and the foundation of our educational journey.</p>
          </div>
          <ol className="col-span-12 grid gap-[10px] sm:grid-cols-2 lg:col-span-8 lg:grid-cols-4" data-reveal>
            {VALUES.map((v) => (
              <li key={v.word} className={`flex flex-col gap-5 rounded-[24px] p-3 pb-6 ${v.cls}`}>
                <div className="aspect-[4/5] overflow-hidden rounded-[16px] bg-paper">
                  <Img sizes="(min-width: 1024px) 15vw, (min-width: 640px) 45vw, 90vw" src={pic(pics, `about.value-${v.word.toLowerCase()}`)} alt={v.alt} className="h-full w-full object-cover" loading="lazy" />
                </div>
                <p className="px-3 font-display text-(length:--t-h3) font-extrabold leading-none">{v.word}</p>
                <div className="px-3">
                  <p className="text-(length:--t-card) font-bold">{v.meaning}</p>
                  <p className="mt-2 text-(length:--t-small) leading-[1.45]">{v.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section data-hdr="deep" className="chapter relative isolate overflow-hidden bg-teal-deep text-paper" aria-labelledby="motto-title">
        <div className="wrap">
          <h2 id="motto-title" className="t-h2" data-reveal>Our Motto</h2>
          {/* The seal's ribbon, set large: ASPIRE | RISE | SHINE with each meaning under its word. */}
          <div className="motto-ribbon mt-12" data-reveal>
            <ol className="grid bg-saffron text-teal-deep md:grid-cols-3">
              {MOTTO.map(([w, t], i) => (
                <li key={w} className={`px-6 py-7 text-center md:py-9 ${i ? "border-t-4 border-teal-deep md:border-l-4 md:border-t-0" : ""}`}>
                  <p className="font-display text-(length:--t-hero) font-extrabold uppercase leading-none tracking-[0.02em]"><span className="motto-initial">{w[0]}</span>{w.slice(1)}</p>
                  <p className="mt-3 text-(length:--t-body) leading-[1.4] text-ink md:hidden">{t}</p>
                </li>
              ))}
            </ol>
          </div>
          <ul className="mt-10 hidden gap-6 md:grid md:grid-cols-3" data-reveal>
            {MOTTO.map(([w, t]) => (
              <li key={w} className="text-center text-(length:--t-lead) leading-[1.45] md:px-6">
                <span className="sr-only">{w}: </span>{t}
              </li>
            ))}
          </ul>
          <p className="mx-auto mt-16 max-w-[40ch] text-center font-display text-(length:--t-h3) font-semibold leading-[1.3] text-saffron-light" data-reveal>
            The higher we aspire and rise, the deeper our roots in values must remain.
          </p>
        </div>
      </section>

      <section data-hdr="light" className="chapter isolate bg-saffron-light">
        <Backdrop color="#f8c64e" pattern="ink" />
        <div className="wrap grid12 gap-y-10">
          <div className="col-span-12 lg:col-span-5" data-reveal>
            <h2 className="t-h2 text-teal-deep">Discipline &amp; Character</h2>
            <p className="mt-6 text-(length:--t-lead) leading-[1.5]">At Hayagriva, we believe that discipline is the foundation of excellence. Students build good habits and a strong sense of responsibility in everyday life.</p>
            <p className="mt-4 text-(length:--t-lead) leading-[1.5]">Through positive guidance and meaningful experiences, they grow into confident, compassionate and responsible individuals.</p>
          </div>
          <ul className="col-span-12 flex flex-wrap content-start gap-[10px] lg:col-span-6 lg:col-start-7" data-reveal>
            {CHARACTER.map((c) => (
              <li key={c} className="rounded-full bg-teal-deep px-5 py-3 text-(length:--t-body) font-bold text-paper">{c}</li>
            ))}
          </ul>
        </div>
      </section>

      <section data-hdr="paper" className="chapter bg-paper">
        <div className="wrap grid12 items-center gap-y-10">
          <div className="col-span-12 overflow-hidden rounded-[24px] md:col-span-6" data-reveal>
            <Img src={pic(pics, "about.faculty")} alt="A bright classroom ready for young learners" className="aspect-[4/3] w-full object-cover" loading="lazy" />
          </div>
          <div className="col-span-12 md:col-span-5 md:col-start-8" data-reveal>
            <h2 className="t-h2 text-teal-deep">Experienced &amp; Dedicated Faculty</h2>
            <p className="mt-6 text-(length:--t-body) leading-[1.55]">Qualified, experienced and passionate educators from across India bring diverse expertise and innovative teaching to the classroom. They are mentors, guides and facilitators, giving individual attention in a safe, supportive and child-friendly environment.</p>
            <p className="mt-4 text-(length:--t-body) leading-[1.55]">Student-centred teaching, interactive methods and continuous professional development help them meet every child&apos;s needs and inspire curiosity and exploration.</p>
          </div>
        </div>
      </section>

      {LEADERS.filter((l) => messages[l.key as keyof typeof messages]?.trim()).map((l, i) => (
        <section key={l.key} data-hdr={i ? "light" : "paper"} className={`chapter ${i ? "bg-saffron-light" : "bg-saffron-pale"}`}>
          <div className="wrap grid12 items-center gap-y-10">
            <div className={`col-span-12 md:col-span-5 ${i ? "md:order-2 md:col-start-8" : ""}`} data-reveal>
              <div className="aspect-[4/5] overflow-hidden rounded-[24px]">
                <Img sizes="(min-width: 768px) 30vw, 90vw" src={l.image} alt={`${l.name}, ${l.role}`} className="h-full w-full object-cover" loading="lazy" />
              </div>
            </div>
            <div className={`col-span-12 md:col-span-6 ${i ? "md:order-1" : "md:col-start-7"}`} data-reveal>
              <h2 className="t-h2 text-teal-deep">{l.role}&apos;s message</h2>
              <blockquote className="mt-8 text-(length:--t-lead) leading-[1.55]">“{messages[l.key as keyof typeof messages]}”</blockquote>
              <p className="mt-8 font-display text-(length:--t-h3) font-bold text-teal-deep">{keepNames(l.name)}</p>
              <p className="text-(length:--t-body)">{l.role}{l.years ? ` · ${l.years} ${l.line}` : ""}</p>
            </div>
          </div>
        </section>
      ))}

      <section data-hdr="deep" className="chapter bg-teal-deep text-paper">
        <div className="wrap grid12 items-end gap-y-8">
          <div className="col-span-12 overflow-hidden rounded-[24px] lg:col-span-8" data-reveal>
            <Img src={pic(pics, "about.visit")} alt="The Hayagriva campus at golden hour" className="drift aspect-[4/3] w-full object-cover object-bottom" loading="lazy" />
          </div>
          <div className="col-span-12 lg:col-span-4" data-reveal>
            <h2 className="t-h2">Visit the Campus</h2>
            <p className="mt-4 text-(length:--t-body)">{SITE.schoolAddress}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/admissions#enquire" className="btn">Schedule a Campus Visit</Link>
              <a href={SITE.mapLink} target="_blank" rel="noopener" className="btn btn-paper">Directions</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
