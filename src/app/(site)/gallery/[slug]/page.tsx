import { seo } from "@/lib/seo";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PhotoGrid from "@/components/Lightbox";
import PageClose from "@/components/PageClose";
import { getAlbum, getAlbums, fmtDate } from "@/lib/data";

export const revalidate = 300;

export async function generateStaticParams() {
  return (await getAlbums()).map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const a = await getAlbum((await params).slug);
  if (!a) return { title: "Gallery" };
  return seo({ path: `/gallery/${a.slug}`, title: `${a.title} · Gallery`, description: a.description || `${a.photos.length} photographs: ${a.title}, Hayagriva International School, Pudukkottai.`, image: a.cover_url || a.photos[0] });
}

export default async function AlbumPage({ params }: { params: Promise<{ slug: string }> }) {
  const a = await getAlbum((await params).slug);
  if (!a) notFound();
  return (
    <>
    <section data-hdr="paper" className="chapter bg-paper !pt-[clamp(48px,7vw,96px)]">
      <div className="wrap">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <h1 className="font-display text-(length:--t-hero) font-extrabold leading-[0.9] tracking-[-0.03em] text-teal-deep">{a.title}</h1>
          <p className="text-(length:--t-body)">{fmtDate(a.date, { month: "long", year: "numeric" })} · {a.photos.length} photos · <Link href="/gallery" className="link font-semibold">All Albums</Link></p>
        </div>
        {a.description && <p className="mt-4 max-w-[52ch] text-(length:--t-lead)">{a.description}</p>}
        <div className="mt-12" data-reveal><PhotoGrid photos={a.photos} title={a.title} /></div>
      </div>
    </section>
    <PageClose />
    </>
  );
}
