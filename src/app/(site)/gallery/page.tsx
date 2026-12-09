import { seo } from "@/lib/seo";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import PageClose from "@/components/PageClose";
import AlbumTile from "@/components/AlbumTile";
import { getAlbums, getPics } from "@/lib/data";
import { pic } from "@/lib/images";

export const generateMetadata = () => seo({ path: "/gallery", title: "Photo Gallery – School Life in Pudukkottai", description: "Photographs of the Hayagriva International School campus, classrooms, uniforms, sports and school life in Kaikurichi, Pudukkottai." });
export const revalidate = 300;

export default async function Gallery() {
  const [albums, pics] = await Promise.all([getAlbums(), getPics()]);
  return (
    <>
      <PageHero slot="page-gallery" tone="light" title="Photo Gallery" intro="Photos of the Hayagriva campus in Kaikurichi: classrooms, uniforms, sports, play areas and school life." image={pic(pics, "gallery.hero")} imageAlt="A colourful play area with a ball pit">
        <Link href="/admissions#enquire" className="btn btn-ink">Book a Campus Visit</Link>
      </PageHero>
      <section data-hdr="paper" className="chapter bg-paper">
        <div className="wrap">
          <h2 className="t-h2 text-teal-deep">All Albums</h2>
          <div className="mt-10 grid grid-cols-2 gap-x-3 gap-y-7 md:grid-cols-3 lg:grid-cols-4" data-reveal>
            {albums.map((a, i) => <AlbumTile key={a.id} album={a} i={i} />)}
          </div>
        </div>
      </section>
      <PageClose />
    </>
  );
}
