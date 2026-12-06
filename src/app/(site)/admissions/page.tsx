import { seo } from "@/lib/seo";
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import EnquireSection from "@/components/EnquireSection";
import Banners from "@/components/Banners";
import { getBackgrounds, getBanners, getMode, getPics, getSettings } from "@/lib/data";
import { pic } from "@/lib/images";
import { SITE } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const mode = await getMode();
  return mode.open
    ? seo({ path: "/admissions", title: `Admissions ${mode.year}`, description: `Admissions open for LKG to Grade VIII (CBSE) for ${mode.year} at Hayagriva International School, Kaikurichi, Pudukkottai. Age criteria, documents and enquiry form.` })
    : seo({ path: "/admissions", title: "Admissions", description: "Admission information for LKG to Grade VIII (CBSE) at Hayagriva International School, Pudukkottai: age criteria and documents." });
}
export const revalidate = 300;

const DOCS = [
  "5 recent passport-size photographs of the student",
  "Copy of the birth certificate",
  "Copy of student & parent Aadhaar cards",
  "Copy of community certificate (if applicable)",
  "Original transfer certificate (TC), Grade I & above",
  "One recent passport-size photograph of each parent",
  "Address proof of parents",
  "Blood group details of the student",
  "Copy of the student's APAAR ID, if already generated",
];

export default async function Admissions() {
  const [banners, s, bgs, mode, pics] = await Promise.all([getBanners(), getSettings(), getBackgrounds(), getMode(), getPics()]);
  return (
    <>
      <PageHero slot="page-admissions" tone="saffron" title={mode.open ? `Admissions ${mode.year}` : "Admissions"}
        intro={mode.open
          ? "LKG to Grade VIII, CBSE curriculum. For any information regarding admission, please contact the school office."
          : "Admissions for the next academic year will be announced here. For any information regarding admission, please contact the school office."} image={pic(pics, "admissions.hero")} imageAlt="Two young children in the yellow Hayagriva uniform" cutout />

      <section data-hdr="paper" className="chapter bg-paper">
        <div className="wrap grid12 gap-y-20">
          <div className="col-span-12 lg:col-span-6" data-reveal>
            <h2 className="t-h2 text-teal-deep">Age criteria</h2>
            <p className="mt-6 text-(length:--t-lead) leading-[1.5]">The recommended minimum age for admission is <strong>4 years for LKG</strong> and <strong>6 years for Grade I</strong>, as on 31st July of the year of admission, subject to the applicable Government and CBSE norms.</p>
            <p className="mt-4 text-(length:--t-body)">Note: the prescribed age criteria may be revised in accordance with prevailing Government regulations.</p>
          </div>
          <div className="col-span-12 lg:col-span-5 lg:col-start-8" data-reveal>
            <h2 className="t-h2 text-teal-deep">Document checklist</h2>
            <p className="mt-4 text-(length:--t-body)">Submit these with the completed application form at the time of admission.</p>
            <ul className="mt-6 space-y-4 text-(length:--t-body)">
              {DOCS.map((d) => (
                <li key={d} className="flex gap-3"><span className="mt-2 h-3 w-3 shrink-0 rounded-full bg-teal-deep" />{d}</li>
              ))}
            </ul>
            <p className="mt-8 text-(length:--t-body) font-semibold">For any further information regarding admission, please contact the school office.</p>
            <div className="mt-6 rounded-[24px] bg-saffron-pale p-7">
              <h3 className="text-(length:--t-card) font-bold">Admission office</h3>
              <p className="mt-2 text-(length:--t-body)">{s.office_address}</p>
              {s.office_hours && <p className="mt-1 text-(length:--t-body)">{s.office_hours}</p>}
              <a href={SITE.officeMapLink} target="_blank" rel="noopener" className="link mt-3 block text-(length:--t-body) font-semibold">Admission office in Google Maps</a>
              <a className="link mt-3 inline-block text-(length:--t-card) font-bold" href={"tel:" + s.phone.replace(/[^\d+]/g, "")}>{s.phone}</a>
            </div>
          </div>
        </div>
      </section>

      {mode.open && banners.length > 0 && (
        <section data-hdr="deep" className="chapter bg-teal-deep text-paper">
          <div className="wrap">
            <h2 className="t-h2" data-reveal>Admission posters</h2>
            <Banners banners={banners} />
          </div>
        </section>
      )}

      <EnquireSection
        full
        bg={bgs["page-admissions-enquire"]}
        year={mode.open ? mode.year : null}
        title={mode.open ? "Send an admission enquiry" : "Send an enquiry"}
        text={mode.open
          ? "Tell us your child's name and the class you are looking for, and the admission office will get in touch."
          : "Leave your details and the school office will get in touch."}
      />
    </>
  );
}
