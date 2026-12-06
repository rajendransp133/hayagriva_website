import { seo } from "@/lib/seo";
import PageHero from "@/components/PageHero";
import PageClose from "@/components/PageClose";
import { getNotices, fmtDate, getPics } from "@/lib/data";
import { pic } from "@/lib/images";

export const generateMetadata = () => seo({ path: "/notices", title: "Notices & circulars", description: "Latest notices, circulars and events from Hayagriva International School, Pudukkottai." });
export const revalidate = 300;

export default async function Notices() {
  const [notices, pics] = await Promise.all([getNotices(), getPics()]);
  const groups = [
    { key: "notice", label: "Notices" },
    { key: "circular", label: "Circulars" },
  ] as const;
  return (
    <>
      <PageHero slot="page-notices" tone="teal" title="Notice board" intro="Announcements and circulars from the school office, newest first." image={pic(pics, "notices.hero")} imageAlt="Two students in the Hayagriva uniform" cutout />
      <section data-hdr="paper" className="chapter bg-paper">
        <div className="wrap grid12 gap-y-16">
          {groups.map((g) => {
            const items = notices.filter((n) => n.category === g.key);
            return (
              <div key={g.key} className="col-span-12 lg:col-span-6" data-reveal>
                <h2 className="t-h2 text-teal-deep">{g.label}</h2>
                {items.length === 0 ? (
                  <p className="mt-6 text-(length:--t-body)">Nothing posted yet.</p>
                ) : (
                  <ul className="mt-8 grid gap-1">
                    {items.map((n, i) => (
                      <li key={n.id} id={n.id} className={`rounded-[18px] p-5 ${i % 2 ? "bg-saffron-pale" : "bg-[#f6eccb]"}`}>
                        <p className="tabular text-(length:--t-small) font-bold text-teal">{fmtDate(n.date, { weekday: "long", day: "numeric", month: "long", year: "numeric" })}</p>
                        <h3 className="mt-1 text-(length:--t-body) font-bold leading-snug md:text-(length:--t-card)">{n.title}</h3>
                        {n.body && <p className="mt-2 whitespace-pre-line text-(length:--t-body)">{n.body}</p>}
                        {n.file_url && (
                          <a href={n.file_url} target="_blank" rel="noopener" className="btn btn-ink mt-4 !min-h-[42px]">Download attachment</a>
                        )}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </div>
      </section>
      <PageClose />
    </>
  );
}
