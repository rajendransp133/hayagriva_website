import Link from "next/link";
import Image from "next/image";
import type { Settings } from "@/lib/types";
import { SITE } from "@/lib/site";
import Social from "@/components/Social";
import type { Mode } from "@/lib/mode";

const LINKS: [string, string][] = [
  ["About Us", "/about"], ["Academics & Sports", "/academics"], ["Facilities", "/facilities"], ["Admissions", "/admissions"],
  ["Events", "/events"], ["Photo Albums", "/gallery"], ["Videos", "/videos"], ["Notice Board", "/notices"], ["Contact", "/contact"],
];

export default function Footer({ settings, mode, logo }: { settings: Settings; mode: Mode; logo: string }) {
  const tel = "tel:" + settings.phone.replace(/[^\d+]/g, "");
  const wa = `https://wa.me/${settings.whatsapp}?text=${encodeURIComponent(mode.open ? `Hello, I would like to know about admissions for ${mode.year}.` : "Hello, I would like to know more about Hayagriva International School.")}`;
  return (
    <footer data-hdr="deep" className="relative isolate bg-teal-deep text-paper">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 opacity-50" style={{ backgroundImage: "url(/media/bg/doodles-light.svg)", backgroundSize: "480px 480px" }} />
      {/* playful scalloped top edge */}
      <svg aria-hidden="true" viewBox="0 0 1440 40" preserveAspectRatio="none" className="absolute inset-x-0 -top-[39px] h-10 w-full text-teal-deep">
        <path fill="currentColor" d="M0 40 C60 0 120 0 180 40 C240 0 300 0 360 40 C420 0 480 0 540 40 C600 0 660 0 720 40 C780 0 840 0 900 40 C960 0 1020 0 1080 40 C1140 0 1200 0 1260 40 C1320 0 1380 0 1440 40 Z" />
      </svg>

      {/* the school + the one number to call */}
      <div className="wrap grid items-end gap-x-10 gap-y-10 pb-10 pt-14 sm:pt-16 lg:grid-cols-12 lg:pb-12 lg:pt-20">
        <div className="lg:col-span-6">
          <Link href="/" className="inline-flex items-center gap-4 sm:gap-5" aria-label="Hayagriva International School, home">
            <Image src={logo} alt="" width={112} height={112} className="h-20 w-20 sm:h-28 sm:w-28" />
            <span className="font-display text-(length:--t-h3) font-extrabold leading-[0.98]">
              Hayagriva
              <span className="block text-(length:--t-lead) font-semibold text-saffron-light">International School</span>
            </span>
          </Link>
          <p className="mt-6 max-w-[34ch] font-display text-(length:--t-lead) leading-snug">{SITE.tagline}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-3">
            <p className="text-(length:--t-small) font-semibold text-saffron-light">Follow Us</p>
            <Social />
          </div>
        </div>
        <div className="lg:col-span-6 lg:text-right">
          <p className="text-(length:--t-body) font-semibold text-saffron-light">{mode.open ? `Admissions ${mode.year}` : "Call or WhatsApp the School Office"}</p>
          <a href={tel} className="mt-1 block whitespace-nowrap font-display text-(length:--t-h2) font-extrabold leading-[1.05] hover:text-saffron-light">{settings.phone}</a>
          <div className="mt-5 flex flex-wrap gap-3 lg:justify-end">
            <a href={tel} className="btn">Call Now</a>
            <a href={wa} target="_blank" rel="noopener" className="btn btn-paper">WhatsApp Us</a>
          </div>
        </div>
      </div>

      {/* three colour cards: campus, office, pages */}
      <div className="wrap grid gap-[10px] pb-14 md:grid-cols-2 lg:grid-cols-3 lg:pb-20">
        <div className="flex flex-col rounded-[24px] bg-saffron p-6 text-ink sm:p-8">
          <h2 className="font-display text-(length:--t-h3) font-extrabold leading-none">School Campus</h2>
          <p className="mt-4 text-(length:--t-body) leading-[1.5]">{settings.school_address}</p>
          <p className="mt-2 text-(length:--t-body)">School hours (LKG to Grade VIII) <span className="whitespace-nowrap">{SITE.hours}</span></p>
          <a href={SITE.mapLink} target="_blank" rel="noopener" className="link mt-auto inline-block pt-6 text-(length:--t-body) font-bold">Open in Google Maps</a>
        </div>
        <div className="flex flex-col rounded-[24px] bg-teal-light p-6 text-teal-deep sm:p-8">
          <h2 className="font-display text-(length:--t-h3) font-extrabold leading-none">Admission Office</h2>
          <p className="mt-4 text-(length:--t-body) leading-[1.5]">{settings.office_address}</p>
          {settings.office_hours && <p className="mt-2 text-(length:--t-body)">{settings.office_hours}</p>}
          <a href={SITE.officeMapLink} target="_blank" rel="noopener" className="link mt-3 inline-block text-(length:--t-body) font-bold">Open in Google Maps</a>
          <a className="link mt-auto inline-block break-all pt-6 text-(length:--t-body) font-bold" href={`mailto:${settings.email}`}>{settings.email}</a>
        </div>
        <nav aria-label="Footer" className="rounded-[24px] bg-teal p-6 sm:p-8 md:col-span-2 lg:col-span-1">
          <h2 className="font-display text-(length:--t-h3) font-extrabold leading-none">Explore</h2>
          <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 text-(length:--t-small) md:grid-cols-3 lg:grid-cols-2">
            {LINKS.map(([label, href]) => (
              <li key={href}>
                <Link href={href} className="inline-block py-0.5 hover:text-saffron-light hover:underline underline-offset-4">{label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {/* bottom bar */}
      <div className="bg-[#002a30] pb-24 pt-5 text-(length:--t-small) sm:pb-5">
        <div className="wrap flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <p className="font-semibold tracking-[0.04em] text-saffron-light">MATA · PITA · GURU · DEIVAM</p>
          <p>© {new Date().getFullYear()} Hayagriva International School, Kaikurichi, Pudukkottai · CBSE</p>
          <p className="flex gap-5 whitespace-nowrap">
            <Link className="link inline-block py-0.5" href="/admin">Staff Login</Link>
            <a className="link inline-block py-0.5" href="#main">Back to Top</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
