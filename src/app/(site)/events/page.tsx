import { seo } from "@/lib/seo";
import Img from "@/components/Img";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import PageClose from "@/components/PageClose";
import Backdrop from "@/components/Backdrop";
import { getEvents, fmtDate, getPics } from "@/lib/data";
import { pic } from "@/lib/images";

export const generateMetadata = () => seo({ path: "/events", title: "School Events – Pudukkottai", description: "News and events from Hayagriva International School, a CBSE school in Kaikurichi, Pudukkottai." });
export const revalidate = 300;

const FILLS = ["bg-teal-deep text-paper", "bg-saffron text-ink", "bg-teal-light text-teal-deep"];

export default async function Events() {
  const [events, pics] = await Promise.all([getEvents(), getPics()]);
  const today = new Date().toISOString().slice(0, 10);
  const upcoming = events.filter((e) => e.date >= today).reverse();
  const past = events.filter((e) => e.date < today);
  // Few events: one grid with a tag on each card. Many: split into coming up / past.
  const groups = events.length <= 6
    ? [{ label: "All Events", items: [...upcoming, ...past] }].filter((g) => g.items.length > 0)
    : [
        { label: "Coming Up", items: upcoming },
        { label: "Past Events", items: past },
      ].filter((g) => g.items.length > 0);
  return (
    <>
      <PageHero slot="page-events" tone="saffron" title="Events at Hayagriva" intro="News and events from the school." image={pic(pics, "events.hero")} imageAlt="Front view of the Hayagriva campus" />
      <section data-hdr="paper" className="chapter isolate bg-paper">
        <Backdrop color="#fbf6e1" pattern="teal" />
        <div className="wrap">
          {groups.length === 0 && <p className="text-(length:--t-body)">Events will be listed here soon.</p>}
          {groups.map((g) => (
            <div key={g.label} className="mb-16 last:mb-0">
              <h2 className="t-h2 text-teal-deep" data-reveal>{g.label}</h2>
              <ul className="mt-8 grid gap-x-3 gap-y-8 sm:grid-cols-2 lg:grid-cols-3" data-reveal>
                {g.items.map((e, i) => (
                  <li key={e.id}>
                    <Link href={`/events/${e.slug}`} className="lift group block h-full">
                      <div className="relative aspect-[4/3] overflow-hidden rounded-t-[24px] bg-saffron-light">
                        <span className={`absolute left-3 top-3 z-[1] rounded-full px-3 py-1 text-(length:--t-small) font-bold ${e.date >= today ? "bg-saffron text-ink" : "bg-paper text-teal-deep"}`}>{e.date >= today ? "Upcoming" : "Past"}</span>
                        {e.cover_url && (
                          <Img sizes="(min-width: 768px) 33vw, 100vw" src={e.cover_url} alt={e.title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
                        )}
                      </div>
                      <div className={`rounded-b-[24px] p-5 ${FILLS[i % 3]}`}>
                        <p className="tabular flex flex-wrap justify-between gap-2 text-(length:--t-small) font-semibold">
                          <span>{fmtDate(e.date, { weekday: "short", day: "numeric", month: "short", year: "numeric" })}</span>
                          {e.place && <span>{e.place}</span>}
                        </p>
                        <h3 className="mt-2 text-(length:--t-card) font-bold leading-snug">{e.title}</h3>
                        {e.summary && <p className="mt-1 text-(length:--t-small)">{e.summary}</p>}
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
      <PageClose />
    </>
  );
}
