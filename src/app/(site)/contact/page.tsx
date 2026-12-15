import { seo } from "@/lib/seo";
import Img from "@/components/Img";
import PageHero from "@/components/PageHero";
import EnquiryForm from "@/components/EnquiryForm";
import { getPics, getSettings } from "@/lib/data";
import { pic } from "@/lib/images";
import { modeFrom } from "@/lib/mode";
import { SITE } from "@/lib/site";
import Social from "@/components/Social";

export const generateMetadata = () => seo({ path: "/contact", title: "Contact – School on Aranthangi Road, Pudukkottai", description: "Address, phone, email and map for Hayagriva International School (CBSE), Aranthangi Road, Kaikurichi, Pudukkottai, and its admission office in Periyar Nagar." });
export const revalidate = 300;

export default async function Contact() {
  const [s, pics] = await Promise.all([getSettings(), getPics()]);
  const mode = modeFrom(s);
  const tel = "tel:" + s.phone.replace(/[^\d+]/g, "");
  return (
    <>
      <PageHero slot="page-contact" tone="teal" title="Come and Say Hello" intro="For any further information regarding admission, please contact the school office. The admission office is in Pudukkottai town. The school is located on Aranthangi Road." image={pic(pics, "contact.hero")} imageAlt="The main entrance of the Hayagriva campus">
        <a href={tel} className="btn">Call {s.phone}</a>
        <a href={`https://wa.me/${s.whatsapp}`} target="_blank" rel="noopener" className="btn btn-paper">WhatsApp</a>
      </PageHero>

      <section data-hdr="paper" className="chapter bg-paper">
        <div className="wrap grid12 gap-y-10">
          <div className="col-span-12 grid gap-8 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1" data-reveal>
            <div className="rounded-[24px] bg-saffron p-7">
              <h2 className="font-display text-(length:--t-h3) font-bold leading-tight">School Campus</h2>
              <p className="mt-3 text-(length:--t-body)">{s.school_address}</p>
              <p className="mt-1 text-(length:--t-body)">School hours (LKG to Grade VIII) <span className="whitespace-nowrap font-semibold">{SITE.hours}</span></p>
              <a href={SITE.mapLink} target="_blank" rel="noopener" className="link mt-4 inline-block text-(length:--t-body) font-semibold">Directions in Google Maps</a>
            </div>
            <div className="rounded-[24px] bg-saffron-light p-7">
              <h2 className="font-display text-(length:--t-h3) font-bold leading-tight">Admission Office</h2>
              <p className="mt-3 text-(length:--t-body)">{s.office_address}</p>
              {s.office_hours && <p className="mt-1 text-(length:--t-body)">{s.office_hours}</p>}
              <a href={SITE.officeMapLink} target="_blank" rel="noopener" className="link mt-4 inline-block text-(length:--t-body) font-semibold">Directions in Google Maps</a>
            </div>
            <div className="rounded-[24px] bg-teal-light p-7 text-teal-deep">
              <h2 className="font-display text-(length:--t-h3) font-bold leading-tight">Phone & Email</h2>
              <a href={tel} className="link mt-3 block text-(length:--t-card) font-bold">{s.phone}</a>
              <a href={`mailto:${s.email}`} className="link mt-1 block text-(length:--t-body)">{s.email}</a>
              <p className="mt-5 text-(length:--t-small) font-semibold">Follow Us</p>
              <Social tone="light" className="mt-2" />
            </div>
          </div>
          <div className="col-span-12 min-h-[420px] overflow-hidden rounded-[24px] bg-teal-light lg:col-span-7" data-reveal>
            <iframe title="Map: Hayagriva International School, Kaikurichi" src={SITE.mapEmbed} className="h-full min-h-[420px] w-full" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
          <ul className="col-span-12 grid grid-cols-2 gap-[10px] md:grid-cols-4" data-reveal>
            {[
              [pic(pics, "contact.1"), "The Campus at Golden Hour", "object-bottom"],
              [pic(pics, "contact.2"), "The Main Entrance", ""],
              [pic(pics, "contact.3"), "Our Uniform", "object-contain object-bottom bg-saffron"],
              [pic(pics, "contact.4"), "Our Uniform", "object-contain object-bottom bg-teal-light"],
            ].map(([src, cap, cls]) => (
              <li key={src}>
                <div className="aspect-[4/5] overflow-hidden rounded-[24px]">
                  <Img sizes="(min-width: 768px) 25vw, 50vw" src={src} alt={cap} className={`h-full w-full object-cover ${cls}`} loading="lazy" />
                </div>
                <p className="mt-2 text-(length:--t-small) font-semibold">{cap}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="enquire" data-hdr="saffron" className="chapter scroll-mt-[76px] bg-saffron">
        <div className="wrap">
          <h2 className="t-h2 max-w-[16ch]" data-reveal>Send Us a Message</h2>
          <p className="mt-4 max-w-[52ch] text-(length:--t-body)">For admissions or campus visit.</p>
          <div className="mt-10"><EnquiryForm full year={mode.open ? mode.year : null} /></div>
        </div>
      </section>
    </>
  );
}
