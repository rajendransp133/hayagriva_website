import { seo } from "@/lib/seo";
import Img from "@/components/Img";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Backdrop from "@/components/Backdrop";
import AlbumTile from "@/components/AlbumTile";
import { getAlbums, getMode, getPics } from "@/lib/data";
import { ACADEMIC_FOCUS, SITE } from "@/lib/site";
import Grades from "@/components/Grades";
import { lists, pic } from "@/lib/images";

export const generateMetadata = () => seo({ path: "/academics", title: "CBSE Curriculum & Sports, LKG to Grade VIII – Pudukkottai", description: "CBSE curriculum from LKG to Grade VIII (NCF, NEP 2020) with sports, activities and morning wellness at Hayagriva International School, Pudukkottai." });
export const revalidate = 300;

const FILLS = ["bg-teal-deep text-paper", "bg-teal text-paper", "bg-teal-mid text-paper", "bg-teal-light text-teal-deep"];

const EARLY = ["Foundational Literacy & Numeracy", "Language & Communication", "Cognitive Skills", "Fine & Gross Motor Skills", "Creativity", "Problem-solving", "Sensory Awareness", "Social & Emotional Skills", "Life Skills"];

export default async function Academics() {
  const [albums, mode, pics] = await Promise.all([getAlbums(), getMode(), getPics()]);
  const { ECA, SPORTS, STAGES } = lists(pics);
  const sportsAlbums = albums.filter((a) => a.category === "sports");
  return (
    <>
      <PageHero tone="saffron" slot="page-academics" title="Joyful CBSE Learning" note="Some pictures on this page are for illustration only. Photos of our own campus and students will be added soon." intro="LKG to Grade VIII on the CBSE curriculum, guided by the National Curriculum Framework and aligned with NEP 2020, with technology-enabled teaching and NCERT learning outcomes." image={pic(pics, "academics.hero")} imageAlt="Two primary students in the Hayagriva uniform" cutout />

      <section data-hdr="paper" className="chapter isolate bg-paper">
        <Backdrop color="#fbf6e1" pattern="teal" />
        <div className="wrap">
          <div className="grid12 gap-y-6" data-reveal>
            <h2 className="t-h2 col-span-12 text-teal-deep lg:col-span-5">The Hayagriva Learning Experience</h2>
            <p className="col-span-12 text-(length:--t-lead) leading-[1.5] lg:col-span-6 lg:col-start-7">
              We recognise every child as a unique individual with distinct abilities, interests and learning styles, and provide a nurturing, enriching and secure environment that empowers every child to realise their full potential.
            </p>
          </div>
          <ul className="mt-12 grid gap-[10px] md:grid-cols-2" data-reveal>
            {STAGES.map((s, i) => (
              <li key={s.id} className={`grid grid-cols-1 items-end gap-x-4 sm:grid-cols-[1fr_auto] overflow-hidden rounded-[24px] p-6 pb-0 sm:p-7 sm:pb-0 md:p-9 md:pb-0 ${i === 0 ? "md:col-span-2" : ""} ${FILLS[i]}`}>
                <div className="sm:pb-7 md:pb-9">
                  <h3 className="font-display text-(length:--t-h3) font-extrabold uppercase leading-[1.05] tracking-[0.04em]">{s.name} <span className="whitespace-nowrap">stage</span></h3>
                  <p className="mt-3 text-(length:--t-body) font-semibold"><Grades grades={s.grades} /></p>
                  <p className="mt-6 max-w-[34ch] text-(length:--t-body)">{s.text}</p>
                </div>
                <Img sizes="(min-width: 1024px) 25vw, 60vw" src={s.image} alt={s.alt} className="mt-6 h-[170px] w-auto max-w-full justify-self-end object-contain object-bottom sm:mt-0 sm:h-[260px] sm:max-w-[46vw] md:max-w-[22vw]" loading="lazy" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section data-hdr="saffron" className="chapter isolate bg-saffron">
        <div className="wrap grid12 items-center gap-y-10">
          <div className="col-span-12 lg:col-span-6" data-reveal>
            <h2 className="t-h2">Early Years, a Joyful Beginning</h2>
            <p className="mt-6 text-(length:--t-lead) leading-[1.5]">Our Kindergarten programme (LKG and UKG) follows NCF, with play-based, activity-based, Montessori-inspired and experiential learning.</p>
            <p className="mt-4 text-(length:--t-body) leading-[1.55]">Through storytelling, rhymes, music, movement, art and purposeful play, children explore, discover and learn at their own pace, growing in confidence, independence, cooperation and environmental awareness.</p>
            <ul className="mt-8 flex flex-wrap gap-[10px]">
              {EARLY.map((e) => <li key={e} className="rounded-full bg-paper px-4 py-2 text-(length:--t-small) font-bold">{e}</li>)}
            </ul>
          </div>
          <div className="col-span-12 overflow-hidden rounded-[24px] lg:col-span-5 lg:col-start-8" data-reveal>
            <Img src={pic(pics, "academics.early")} alt="A young child playing with a wooden Montessori stacking toy" className="aspect-[4/5] w-full object-cover" loading="lazy" />
          </div>
        </div>
      </section>

      <section data-hdr="light" className="chapter isolate bg-saffron-light">
        <Backdrop color="#f8c64e" pattern="ink" />
        <div className="wrap grid12 gap-y-10">
          <h2 className="t-h2 col-span-12 text-teal-deep lg:col-span-4" data-reveal>Our Academic Focus</h2>
          <ul className="col-span-12 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:col-span-8" data-reveal>
            {ACADEMIC_FOCUS.map(([h, t]) => (
              <li key={h}>
                <h3 className="text-(length:--t-card) font-bold">{h}</h3>
                <p className="mt-1 text-(length:--t-body)">{t}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section data-hdr="deep" className="chapter bg-teal-deep text-paper">
        <div className="wrap grid12 items-center gap-y-10">
          <div className="col-span-12 overflow-hidden rounded-[24px] md:col-span-5" data-reveal>
            <Img src={pic(pics, "academics.wellness")} alt="The open, green Hayagriva campus" className="aspect-[4/3] w-full object-cover" loading="lazy" />
          </div>
          <div className="col-span-12 md:col-span-6 md:col-start-7" data-reveal>
            <h2 className="t-h2">Morning Wellness &amp; Value Education</h2>
            <p className="mt-6 text-(length:--t-body) leading-[1.55]">Every school day begins with a morning prayer, then a structured wellness programme of Yoga and Brain Gym, for physical well-being, concentration and emotional balance.</p>
            <ul className="mt-8 grid gap-[10px] sm:grid-cols-3">
              {[["Prayer", "Every Morning"], ["Yoga & Brain Gym", "Every Morning"], ["Shloka Class", "Every Tuesday"]].map(([h, t]) => (
                <li key={h} className="rounded-[20px] bg-teal p-5">
                  <p className="text-(length:--t-lead) font-bold text-saffron-light">{h}</p>
                  <p className="mt-1 text-(length:--t-small)">{t}</p>
                </li>
              ))}
            </ul>
            <p className="mt-[10px] rounded-[20px] bg-saffron p-5 text-ink">
              <span className="text-(length:--t-lead) font-bold">School Hours</span>{" "}
              <span className="whitespace-nowrap text-(length:--t-lead)">{SITE.hours}</span>
              <span className="block text-(length:--t-small)">LKG to Grade VIII</span>
            </p>
          </div>
        </div>
      </section>

      <section id="sports" data-hdr="teal" className="chapter isolate scroll-mt-[76px] bg-teal text-paper">
        <Backdrop color="#005f6b" pattern="light" />
        <div className="wrap">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end" data-reveal>
            <h2 className="t-h2">Sports &amp; Physical Education</h2>
            <p className="max-w-[40ch] text-(length:--t-body)">Our sports programme promotes physical fitness, teamwork, resilience and sportsmanship.</p>
          </div>
          {(["outdoor", "indoor"] as const).map((k) => (
            <div key={k} className="mt-12">
              <h3 className="font-display text-(length:--t-h3) font-bold text-saffron-light">{k === "outdoor" ? "Sports" : "Indoor Games"}</h3>
              <ul className="mt-5 grid grid-cols-2 gap-[10px] sm:grid-cols-3" data-reveal>
                {SPORTS[k].map((s) => (
                  <li key={s.name}>
                    <div className="relative aspect-[4/3] overflow-hidden rounded-[24px] bg-teal-dark">
                      <Img sizes="(min-width: 768px) 25vw, 50vw" src={s.image} alt={s.name} className="h-full w-full object-cover transition-transform duration-700 hover:scale-105" loading="lazy" />
                      {s.badge && (
                        <p className="sport-seal" aria-label={s.badge.join(" ")}>
                          {s.badge.map((t) => <span key={t}>{t}</span>)}
                        </p>
                      )}
                    </div>
                    <p className="mt-2 text-(length:--t-body) font-bold">{s.name}</p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          {sportsAlbums.length > 0 && (
            <div className="mt-16">
              <h3 className="font-display text-(length:--t-h3) font-bold text-saffron-light">Sports Albums</h3>
              <div className="mt-5 grid grid-cols-2 gap-x-3 gap-y-7 md:grid-cols-4">
                {sportsAlbums.map((a, i) => <AlbumTile key={a.id} album={a} i={i} />)}
              </div>
            </div>
          )}
        </div>
      </section>

      <section id="eca" data-hdr="paper" className="chapter scroll-mt-[76px] bg-paper">
        <div className="wrap">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end" data-reveal>
            <h2 className="t-h2 text-teal-deep">Extra-Curricular Activities</h2>
            <p className="max-w-[44ch] text-(length:--t-body)">A diverse range of activities helps students discover their interests, nurture their talents and express their creativity.</p>
          </div>
          <ul className="mt-12 grid gap-[10px] md:grid-cols-2 lg:grid-cols-3" data-reveal>
            {ECA.map((g, i) => (
              <li key={g.group} className={`flex flex-col gap-6 rounded-[24px] p-3 pb-7 md:pb-9 ${["bg-saffron text-ink", "bg-teal-deep text-paper", "bg-saffron-light text-ink"][i]}`}>
                <div className="aspect-[4/3] overflow-hidden rounded-[16px] bg-paper">
                  <Img sizes="(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 92vw" src={g.image} alt={`${g.group}: ${g.items.join(", ")}`} className="h-full w-full object-cover" loading="lazy" />
                </div>
                <h3 className="px-4 font-display text-(length:--t-h3) font-extrabold leading-[1.05] md:px-6">{g.group}</h3>
                <ul className="space-y-1 px-4 text-(length:--t-lead) font-semibold md:px-6">
                  {g.items.map((n) => <li key={n}>{n}</li>)}
                </ul>
              </li>
            ))}
          </ul>
          {mode.open
            ? <Link href="/admissions#enquire" className="btn mt-14">Enquire for {mode.year}</Link>
            : <Link href="/contact" className="btn mt-14">Contact the School</Link>}
        </div>
      </section>
    </>
  );
}
