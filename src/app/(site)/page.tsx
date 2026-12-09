import { seo } from "@/lib/seo";
import Img from "@/components/Img";
import Link from "next/link";
import Journey from "@/components/Journey";
import NoticeTabs, { type Tab } from "@/components/NoticeTabs";
import AlbumTile from "@/components/AlbumTile";
import Faq from "@/components/Faq";
import EnquireSection from "@/components/EnquireSection";
import Backdrop from "@/components/Backdrop";
import Doodle from "@/components/Doodle";
import LogoIntro from "@/components/LogoIntro";
import { getAlbums, getBackgrounds, getEvents, getNotices, getPics, getSettings, fmtDate } from "@/lib/data";
import { modeFrom } from "@/lib/mode";
import { MORE_FEATURES, SITE } from "@/lib/site";
import { lists, pic } from "@/lib/images";
import { keepNames } from "@/lib/text";

export const generateMetadata = () => seo({ path: "/" });

export const revalidate = 300;

const day = (d: string) => fmtDate(d, { weekday: "long" });

export default async function Home() {
  const [settings, notices, albums, bg, events, pics] = await Promise.all([getSettings(), getNotices(), getAlbums(8), getBackgrounds(), getEvents(), getPics()]);
  const { FEATURES, LEADERS, STAGES } = lists(pics);
  const ticker = notices.filter((n) => n.in_ticker);
  const mode = modeFrom(settings);
  // Hero headline: two lines across the seam. Admissions open, or the school's motto in session.
  const headline = mode.open ? ["Admissions", "open"] : ["Aspire, Rise", "& shine"];

  const tabs: Tab[] = [
    {
      key: "notices", label: "Notices", more: "/notices",
      count: `${notices.filter((n) => n.category === "notice").length} posted`,
      bands: notices.filter((n) => n.category === "notice").slice(0, 5).map((n) => ({
        id: n.id, date: fmtDate(n.date), day: day(n.date), title: n.title, note: n.body,
        href: n.file_url || "/notices", action: n.file_url ? "Download" : "Read",
      })),
    },
    {
      key: "circulars", label: "Circulars", more: "/notices",
      count: `${notices.filter((n) => n.category === "circular").length} posted`,
      bands: notices.filter((n) => n.category === "circular").slice(0, 5).map((n) => ({
        id: n.id, date: fmtDate(n.date), day: day(n.date), title: n.title, note: n.body,
        href: n.file_url || "/notices", action: n.file_url ? "Download" : "Read",
      })),
    },
    {
      key: "events", label: "Events", more: "/events",
      count: `${events.length} listed`,
      bands: events.slice(0, 5).map((e) => ({
        id: e.id, date: fmtDate(e.date), day: day(e.date), title: e.title, note: [e.place, e.summary].filter(Boolean).join(" · "),
        href: `/events/${e.slug}`, action: "Details",
      })),
    },
  ];

  return (
    <>
      {/* ── Hero: the seal is drawn in the top field, the headline ribbon across the seam ── */}
      <section data-hdr="paper" data-logo="earth" className="hero isolate" aria-labelledby="hero-title">
        <Backdrop color="#005f6b" pattern="light" />
        <div className="hero-top isolate overflow-hidden">
          <LogoIntro />
        </div>
        {/* The seal's ribbon, set large across the seam: one colour, teal on saffron, folded tails. */}
        <h1 id="hero-title" className="hero-headline z-[2]" data-long={mode.open ? undefined : ""}>
          {/* Read by search engines and screen readers; the ribbon stays the visible headline. */}
          <span className="sr-only">{SITE.name}, English-medium CBSE school in Pudukkottai: </span>
          <span className="hero-ribbon"><span className="hero-band">{headline[0]}<br className="hero-br" /> {headline[1]}</span></span>
        </h1>
        <div className="pointer-events-none absolute bottom-0 left-[max(2%,var(--m))] z-[1] hidden lg:block">
          <Img sizes="(min-width: 1024px) 25vw, 60vw" src={pic(pics, "home.hero-left")} alt="Young children in the yellow Hayagriva International School uniform, Pudukkottai" className="hop h-[34svh] w-auto" />
        </div>
        <div className="pointer-events-none absolute bottom-0 right-[max(2%,var(--m))] z-[1] hidden lg:block">
          <Img sizes="(min-width: 1024px) 25vw, 60vw" src={pic(pics, "home.hero-right")} alt="Middle-school students in the Hayagriva uniform" className="hop h-[37svh] w-auto" style={{ animationDelay: "1.4s" }} />
        </div>
        <div className="absolute inset-x-0 bottom-[clamp(40px,7svh,64px)] z-[1] wrap text-center text-paper">
          <p className="mx-auto max-w-[30ch] text-(length:--t-lead) leading-snug text-white sm:max-w-[44ch]">
            A CBSE school in <span className="whitespace-nowrap">Kaikurichi, Pudukkottai</span><br />
            from LKG to Grade VIII
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            {mode.open ? (
              <Link href="#enquire" className="btn">Enroll Now</Link>
            ) : (
              <>
                <Link href="/about" className="btn">About the School</Link>
                <Link href="#enquire" className="btn btn-paper">Visit or Get in Touch</Link>
              </>
            )}
          </div>
        </div>
      </section>

      {/* ── The campus, continuing the teal field ───────────────────── */}
      <section data-hdr="teal" className="relative isolate bg-teal pb-[var(--gap)] text-paper" aria-labelledby="campus-title">
        <Backdrop color="#005f6b" pattern="light" />
        {ticker.length > 0 && (
          <div className="overflow-hidden bg-teal-dark py-4" aria-label="Notice Board">
            <div className="marquee" style={{ ["--dur" as string]: `${ticker.length * 12}s` }}>
              {[0, 1].map((k) => (
                <ul key={k} className="flex shrink-0" aria-hidden={k === 1}>
                  {ticker.map((n) => (
                    <li key={n.id} className="flex items-center whitespace-nowrap px-8 text-(length:--t-body)">
                      <span className="mr-3 inline-block h-3 w-3 rounded-full bg-saffron" />
                      <Link href="/notices" className="hover:underline">{n.title}</Link>
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        )}
        <div className="wrap pt-16" data-reveal>
          <div className="relative overflow-hidden rounded-[24px]">
            <Img sizes="100vw" src={pic(pics, "home.campus")} alt="Hayagriva International School campus in Kaikurichi, Pudukkottai at golden hour: a four-storey cream and brick building behind a green lawn" width={2062} height={1410} className="drift aspect-[4/3] w-full object-cover object-[50%_60%] md:aspect-[21/9]" />
          </div>
          <div className="mt-6 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <h2 id="campus-title" className="t-h2">Our Green Campus</h2>
            <p className="max-w-[46ch] text-(length:--t-body) text-white">
              Kaikurichi, Pudukkottai – 622303. A spacious campus nestled amidst lush greenery.{" "}
              <a href={SITE.mapLink} target="_blank" rel="noopener" className="link font-semibold">Open in Google Maps</a>
            </p>
          </div>
        </div>
      </section>

      {/* ── Intro: about the school ─────────────────────────────────── */}
      <section data-hdr="paper" className="relative isolate bg-paper py-[var(--gap)]" aria-labelledby="intro-title">
        <Backdrop bg={bg["home-intro"]} color="#fbf6e1" pattern="teal" />
        <div className="wrap">
          <div className="grid12 rounded-[24px] bg-saffron-pale" data-reveal>
            <div className="col-span-12 p-5 sm:p-6 md:col-span-5 md:p-10">
              <h2 id="intro-title" className="t-h2 text-teal-deep">About Us</h2>
              <p className="mt-3 font-display text-(length:--t-h3) sm:mt-5 font-bold leading-[1.15] text-teal-deep">{SITE.tagline}</p>
              <p className="mt-4 text-(length:--t-small) font-semibold text-teal">{SITE.values.join(" · ")}</p>
              <p className="mt-1 text-(length:--t-small) font-semibold text-teal">{SITE.motto.join(" · ")}</p>
            </div>
            <div className="col-span-12 space-y-4 p-5 pt-0 text-(length:--t-lead) leading-[1.5] sm:p-6 sm:pt-0 md:col-span-7 md:p-10">
              {settings.about_text.split(/\n\s*\n/).filter(Boolean).slice(0, 2).map((p, i) => <p key={i}>{p}</p>)}
              <Link href="/about" className="link inline-block font-semibold text-teal-deep">More About Us, Our Vision and Values</Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Features: specimens on colour tiles ──────────────────────── */}
      <section data-hdr="saffron" className="chapter isolate bg-saffron" aria-labelledby="features-title">
        <Backdrop bg={bg["home-features"]} color="#f2a900" pattern="ink" />
        <div className="wrap grid12 gap-y-10">
          <div className="col-span-12 lg:col-span-3" data-reveal>
            <h2 id="features-title" className="t-h2 relative">What Every Child Gets</h2>
            <ul className="mt-8 space-y-2 text-(length:--t-body) font-semibold">
              {MORE_FEATURES.map((f) => (
                <li key={f} className="flex items-center gap-3"><span className="h-3 w-3 shrink-0 rounded-full bg-teal-deep" />{f}</li>
              ))}
            </ul>
          </div>
          <ul className="col-span-12 grid grid-cols-2 gap-x-[10px] gap-y-8 md:grid-cols-3 lg:col-span-9" data-reveal>
            {FEATURES.map((f, i) => (
              <li key={f.name} className={f.wide ? "col-span-2 md:order-none order-first" : ""}>
                <div className={`overflow-hidden rounded-[24px] ${f.wide ? "aspect-[8/5]" : "aspect-[4/5]"} ${["bg-teal-deep", "bg-paper", "bg-saffron-light"][i % 3]}`}>
                  <Img sizes="(min-width: 1024px) 25vw, 50vw" src={f.image} alt={f.alt} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 hover:scale-105" />
                </div>
                <h3 className="mt-3 text-(length:--t-body) font-bold leading-tight sm:text-(length:--t-card)">{f.name}</h3>
                <p className="mt-1 text-(length:--t-small)">{f.fact}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Journey: stages accordion + class finder (the live thing) ── */}
      <Journey bg={bg["home-classes"]} mode={mode} stages={STAGES} />

      {/* ── Leaders ─────────────────────────────────────────────────── */}
      <section data-hdr="light" className="chapter isolate bg-saffron-light" aria-labelledby="leaders-title">
        <Backdrop bg={bg["home-leaders"]} color="#f8c64e" pattern="ink" />
        <div className="wrap">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end" data-reveal>
            <h2 id="leaders-title" className="t-h2 relative max-w-[14ch] text-teal-deep">Led by Experience</h2>
            <Link href="/about" className="btn btn-ink self-start md:self-auto">About Us</Link>
          </div>
          <div className="mt-10 grid gap-10 md:mt-14 md:grid-cols-2 md:gap-8">
            {LEADERS.map((l) => (
              <article key={l.key} className="grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-end gap-4 sm:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] sm:gap-5" data-reveal>
                <div className="aspect-[4/5] overflow-hidden rounded-[24px] bg-paper">
                  <Img sizes="(min-width: 768px) 20vw, 45vw" src={l.image} alt={`${l.name}, ${l.role}`} loading="lazy" className="h-full w-full object-cover" />
                </div>
                <div>
                  {l.years && <p className="font-display font-extrabold leading-[0.8] tracking-[-0.04em] text-teal text-(length:--t-display)">{l.years}</p>}
                  {l.line && <p className="mt-2 text-(length:--t-body) font-semibold leading-[1.35]">{l.line}</p>}
                  <h3 className={`${l.years || l.line ? "mt-3 sm:mt-5" : ""} font-display text-(length:--t-h3) font-bold leading-tight text-teal-deep`}>{keepNames(l.name)}</h3>
                  <p className="text-(length:--t-small)">{l.role}</p>
                  {l.bio && <p className="mt-3 text-(length:--t-small) leading-[1.45]">{l.bio}</p>}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── Gallery: photo tiles with label strips ───────────────────── */}
      <section data-hdr="paper" className="chapter isolate bg-paper" aria-labelledby="gallery-title">
        <Backdrop bg={bg["home-gallery"]} color="#fbf6e1" pattern="teal" />
        <div className="wrap">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <h2 id="gallery-title" className="t-h2 relative text-teal-deep">Life at Hayagriva<Doodle name="squiggle" className="-bottom-10 left-0 h-10 w-28 text-saffron" /></h2>
            <Link href="/gallery" className="link text-(length:--t-body) font-semibold">All Albums</Link>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-x-3 gap-y-7 md:grid-cols-4" data-reveal>
            {albums.map((a, i) => <AlbumTile key={a.id} album={a} i={i} />)}
          </div>
        </div>
      </section>

      {/* ── Notice board: tabs and bands ────────────────────────────── */}
      <section data-hdr="teal" className="chapter isolate bg-teal text-paper" aria-labelledby="board-title">
        <Backdrop bg={bg["home-notices"]} color="#005f6b" pattern="light" />
        <div className="wrap">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <h2 id="board-title" className="t-h2">
              <span className="text-saffron-light">What&apos;s Happening</span><br />at school
            </h2>
            <Link href="/notices" className="btn self-start md:self-auto">Open the Notice Board</Link>
          </div>
          <NoticeTabs tabs={tabs} />
        </div>
      </section>

      <Faq mode={mode} settings={settings} ld />

      {mode.open ? (
        <EnquireSection
          bg={bg["home-enquire"]}
          year={mode.year}
          title={`Schedule a Campus Visit or Ask About ${mode.year}`}
          text="Leave your number, your child's name and the class you are looking for, and the admission office will get in touch."
        />
      ) : (
        <EnquireSection
          bg={bg["home-enquire"]}
          title="Visit or Get in Touch"
          text="Leave your name, your child's name and your number, and the school office will get in touch."
        />
      )}
    </>
  );
}
