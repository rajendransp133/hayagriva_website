import { seo } from "@/lib/seo";
import Img from "@/components/Img";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import PageClose from "@/components/PageClose";
import Backdrop from "@/components/Backdrop";
import VideoEmbed from "@/components/VideoEmbed";
import { getVideos, fmtDate, getPics } from "@/lib/data";
import { pic } from "@/lib/images";

export const generateMetadata = () => seo({ path: "/videos", title: "Videos", description: "Videos from Hayagriva International School, a CBSE school in Pudukkottai." });
export const revalidate = 300;

export default async function Videos() {
  const [videos, pics] = await Promise.all([getVideos(), getPics()]);
  return (
    <>
      <PageHero slot="page-videos" tone="deep" title="Videos" intro="Videos from Hayagriva International School, Kaikurichi: the campus, school events and celebrations." image={pic(pics, "videos.hero")} imageAlt="Front view of the campus" />
      <section data-hdr="paper" className="chapter isolate bg-paper">
        <Backdrop color="#fbf6e1" pattern="teal" />
        <div className="wrap">
          {videos.length === 0 ? (
            <div className="grid overflow-hidden rounded-[24px] bg-teal-deep text-paper md:grid-cols-[1.4fr_1fr]" data-reveal>
              <div className="relative aspect-video md:aspect-auto md:min-h-[420px]">
                <Img src={pic(pics, "videos.empty")} alt="The Hayagriva campus at golden hour" className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
                <span className="absolute left-1/2 top-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-saffron text-ink sm:h-20 sm:w-20" aria-hidden="true">
                  <svg width="28" height="28" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="currentColor" /></svg>
                </span>
              </div>
              <div className="flex flex-col justify-end p-6 sm:p-9">
                <h2 className="t-h2">Videos Will Appear Here</h2>
                <p className="mt-4 text-(length:--t-body)">Videos from the school will be posted here. Until then, you are welcome to visit the campus.</p>
                <Link href="/admissions#enquire" className="btn mt-6 self-start">Book a Campus Visit</Link>
              </div>
            </div>
          ) : (
            <>
              <h2 className="t-h2 text-teal-deep">All Videos</h2>
              <ul className="mt-10 grid gap-x-6 gap-y-12 md:grid-cols-2" data-reveal>
                {videos.map((v) => (
                  <li key={v.id}>
                    <VideoEmbed {...v} />
                    <h3 className="mt-4 text-(length:--t-card) font-bold">{v.title}</h3>
                    {v.date && <p className="text-(length:--t-small)">{fmtDate(v.date)}</p>}
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </section>
      <PageClose />
    </>
  );
}
