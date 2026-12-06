"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";

const ID = process.env.NEXT_PUBLIC_GA_ID;

/** Google Analytics 4. Loads only when NEXT_PUBLIC_GA_ID is set, and never on the admin pages. */
export default function GoogleAnalytics() {
  const path = usePathname();
  if (!ID || path?.startsWith("/admin")) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${ID}`} strategy="afterInteractive" />
      <Script id="ga4" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${ID}');`}
      </Script>
    </>
  );
}

/** Report a sent enquiry as a GA4 lead (no-op without GA). */
export function trackLead(classApplying?: string) {
  const w = window as unknown as { gtag?: (...a: unknown[]) => void };
  w.gtag?.("event", "generate_lead", { form: "enquiry", class: classApplying || "" });
}
