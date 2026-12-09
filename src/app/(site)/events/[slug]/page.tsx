import { seo } from "@/lib/seo";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import PageClose from "@/components/PageClose";
import Backdrop from "@/components/Backdrop";
import PhotoGrid from "@/components/Lightbox";
import { getEvent, getEvents, fmtDate } from "@/lib/data";

export const revalidate = 300;

export async function generateStaticParams() {
  return (await getEvents()).map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const e = await getEvent((await params).slug);
  if (!e) return { title: "Event" };
  return seo({ path: `/events/${e.slug}`, title: e.title, description: e.summary || `${e.title} at Hayagriva International School, Pudukkottai.`, image: e.cover_url || e.photos?.[0], type: "article" });
}

export default async function EventPage({ params }: { params: Promise<{ slug: string }> }) {
  const e = await getEvent((await params).slug);
  if (!e) notFound();
  return (
    <>
      <PageHero slot="page-events" tone="teal" title={e.title} intro={[fmtDate(e.date, { weekday: "long", day: "numeric", month: "long", year: "numeric" }), e.place].filter(Boolean).join(" · ")} image={e.cover_url ?? undefined} imageAlt={e.title}>
        <Link href="/events" className="btn btn-paper">All Events</Link>
      </PageHero>
      <section data-hdr="paper" className="chapter isolate bg-paper">
        <Backdrop color="#fbf6e1" pattern="teal" />
        <div className="wrap grid12 gap-y-12">
          <div className="col-span-12 lg:col-span-8" data-reveal>
            {e.summary && <p className="text-(length:--t-lead) font-semibold leading-snug">{e.summary}</p>}
            {e.body && <p className="mt-4 whitespace-pre-line text-(length:--t-body)">{e.body}</p>}
          </div>
          {e.photos && e.photos.length > 0 && (
            <div className="col-span-12">
              <h2 className="t-h2 mb-8 text-teal-deep">Photos</h2>
              <PhotoGrid photos={e.photos} title={e.title} />
            </div>
          )}
        </div>
      </section>
      <PageClose />
    </>
  );
}
