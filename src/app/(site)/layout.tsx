import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Floating from "@/components/Floating";
import Popup from "@/components/Popup";
import Reveal from "@/components/Reveal";
import { getPics, getPopups, getSettings } from "@/lib/data";
import { pic } from "@/lib/images";
import { SITE } from "@/lib/site";
import { modeFrom } from "@/lib/mode";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const [settings, popups, pics] = await Promise.all([getSettings(), getPopups(), getPics()]);
  const logo = pic(pics, "brand.logo");
  const mode = modeFrom(settings);
  // Structured data for Google (School + WebSite). Uses the same facts as the page footer.
  const abs = (u: string) => (u.startsWith("http") ? u : SITE.url + u);
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["School", "EducationalOrganization"],
        "@id": `${SITE.url}/#school`,
        name: SITE.name,
        alternateName: SITE.short,
        url: SITE.url,
        logo: abs("/icon-512.png"),
        image: abs(pic(pics, "brand.share")),
        description: `CBSE school in Kaikurichi, Pudukkottai for ${SITE.classes}. ${SITE.tagline}.`,
        slogan: SITE.motto.join(" · "),
        foundingDate: String(SITE.established),
        telephone: settings.phone,
        email: settings.email,
        hasMap: SITE.mapLink,
        address: { "@type": "PostalAddress", streetAddress: "Aranthangi Road, Kaikurichi", addressLocality: "Pudukkottai", postalCode: "622303", addressRegion: "Tamil Nadu", addressCountry: "IN" },
        areaServed: { "@type": "City", name: "Pudukkottai" },
        contactPoint: [{ "@type": "ContactPoint", contactType: "admissions", telephone: settings.phone, email: settings.email, availableLanguage: ["English", "Tamil"], areaServed: "IN" }],
        department: {
          "@type": "EducationalOrganization",
          name: `${SITE.name} · Admission office`,
          telephone: settings.phone,
          hasMap: SITE.officeMapLink,
          address: { "@type": "PostalAddress", streetAddress: "1157, Ground Floor, Periyar Nagar, Rajagopalapuram", addressLocality: "Pudukkottai", postalCode: "622003", addressRegion: "Tamil Nadu", addressCountry: "IN" },
        },
      },
      { "@type": "WebSite", "@id": `${SITE.url}/#website`, url: SITE.url, name: SITE.name, inLanguage: "en-IN", publisher: { "@id": `${SITE.url}/#school` } },
    ],
  };
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] btn">Skip to content</a>
      <Header mode={mode} logo={logo} />
      <main id="main">{children}</main>
      <Footer settings={settings} mode={mode} logo={logo} />
      <Floating phone={settings.phone} whatsapp={settings.whatsapp} mode={mode} />
      {popups[0] && <Popup popup={popups[0]} />}
      <Reveal />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </>
  );
}
