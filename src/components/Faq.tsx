import Link from "next/link";
import Backdrop from "@/components/Backdrop";
import { SITE } from "@/lib/site";
import type { Mode } from "@/lib/mode";
import type { Settings } from "@/lib/types";

/**
 * Questions parents type into Google ("CBSE school in Pudukkottai", "LKG admission age",
 * "school timings"…), answered only with facts the site already states. Visible text is what
 * ranks, so this is the main local-search block (user OK'd it as an exception to the
 * docx-only text rule, Dec 2026). `ld` adds FAQPage structured data (one page only).
 */
export function faqItems(
  mode: Mode,
  s: Pick<Settings, "phone" | "office_address" | "school_address">,
) {
  return [
    {
      q: "Is Hayagriva International School a CBSE school in Pudukkottai?",
      a: `Yes. Hayagriva International School is an English-medium school following the CBSE curriculum, on Aranthangi Road, Kaikurichi, Pudukkottai, Tamil Nadu. It was established in ${SITE.established}.`,
    },
    {
      q: "Which classes does the school have?",
      a: `${SITE.classes}: kindergarten (LKG, UKG), primary (Grades I to V) and middle school (Grades VI to VIII), in the NEP 2020 stages Foundational, Preparatory and Middle.`,
    },
    {
      q: "What is the age for LKG and Grade I admission?",
      a: `The recommended minimum age is 4 years for LKG and 6 years for Grade I, as on 31st March of the year of admission, subject to the applicable Government and CBSE norms.`,
    },
    {
      q: mode.open
        ? `How do I apply for admission in ${mode.year}?`
        : "How do I apply for admission?",
      a: mode.open
        ? `Admissions are open for ${mode.year}, LKG to Grade VIII. Call the admission office on ${s.phone}, visit it at ${s.office_address}, or send the enquiry form on this website.`
        : `Admissions for the next academic year will be announced on this website. For any information, call the school office on ${s.phone} or send the enquiry form on this website.`,
    },
    {
      q: "Where is the school?",
      a: `The campus is on Aranthangi Road, Kaikurichi, Pudukkottai – 622303. The admission office is at ${s.office_address}.`,
    },
    {
      q: "What are the school timings?",
      a: `${SITE.hours}, LKG to Grade VIII.`,
    },
    {
      q: "Is there a school bus and lunch?",
      a: "Yes. Safe, comfortable, air-conditioned school transport, and nutritious, well-balanced lunch included for students across all classes.",
    },
  ];
}

export default function Faq({
  mode,
  settings,
  ld = false,
}: {
  mode: Mode;
  settings: Settings;
  ld?: boolean;
}) {
  const items = faqItems(mode, settings);
  const json = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((i) => ({
      "@type": "Question",
      name: i.q,
      acceptedAnswer: { "@type": "Answer", text: i.a },
    })),
  };
  return (
    <section
      data-hdr="saffron"
      className="chapter relative isolate bg-saffron"
      aria-labelledby="faq-title"
    >
      <Backdrop color="#f2a900" pattern="ink" />
      <div className="wrap grid12 gap-y-10">
        <div className="col-span-12 lg:col-span-4" data-reveal>
          <h2 id="faq-title" className="t-h2 text-teal-deep">
            Parents Ask
          </h2>
          <p className="mt-5 text-(length:--t-body)">
            About our CBSE school in Pudukkottai.
          </p>
          <Link href="/admissions" className="btn btn-ink mt-8 inline-block">
            Admissions
          </Link>
        </div>
        <div className="col-span-12 lg:col-span-8" data-reveal>
          {items.map((i) => (
            <details
              key={i.q}
              className="faq group border-t-2 border-teal-deep/25 last:border-b-2"
            >
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 text-(length:--t-card) font-bold leading-snug text-teal-deep">
                <h3>{i.q}</h3>
                <span
                  aria-hidden="true"
                  className="mt-1 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-teal-deep text-paper transition-transform group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="max-w-[62ch] pb-6 text-(length:--t-body) leading-[1.55]">
                {i.a}
              </p>
            </details>
          ))}
        </div>
      </div>
      {ld && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(json).replace(/</g, "\\u003c"),
          }}
        />
      )}
    </section>
  );
}
