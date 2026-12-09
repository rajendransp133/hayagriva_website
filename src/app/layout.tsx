import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { SITE } from "@/lib/site";
import { getPics } from "@/lib/data";
import { Analytics } from "@vercel/analytics/next";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import { HOME_TITLE, seo } from "@/lib/seo";
import "./globals.css";

// Self-hosted (Latin subset of the OFL variable fonts) so builds never depend on fetching Google Fonts.
const garamond = localFont({ src: "./fonts/EBGaramond-var.woff2", weight: "400 800", variable: "--font-garamond", display: "swap" });
const opensans = localFont({ src: "./fonts/OpenSans-var.woff2", weight: "300 800", variable: "--font-opensans", display: "swap" });

export async function generateMetadata(): Promise<Metadata> {
  const pics = await getPics();
  // Shared defaults (description, preview picture); each page sets its own canonical through seo().
  const { alternates: _drop, ...base } = await seo({ path: "/" });
  void _drop;
  return {
    ...base,
    metadataBase: new URL(SITE.url),
    title: { default: HOME_TITLE, template: `%s | ${SITE.name}` },
    applicationName: SITE.name,
    category: "education",
    keywords: [
      "Hayagriva International School", "school in Pudukkottai", "CBSE school in Pudukkottai", "best CBSE school in Pudukkottai",
      "English medium school in Pudukkottai", "international school Pudukkottai", "LKG admission Pudukkottai", "school admission Pudukkottai",
      "primary school Pudukkottai", "kindergarten Pudukkottai", "CBSE school Kaikurichi", "school on Aranthangi Road", "CBSE school near Aranthangi",
    ],
    formatDetection: { telephone: false, email: false, address: false },
    // Indexing is allowed by default; only ask Google for large picture previews. /admin and 404 add noindex themselves.
    robots: { googleBot: { "max-image-preview": "large", "max-snippet": -1 } },
    ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ? { verification: { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION } } : {}),
    // Tab icon: the full school seal with a cream outline (favicon.ico in app/, PNGs in public/).
    // If the school uploads its own logo in /admin → Pictures, that picture is used instead.
    icons: pics["brand.logo"]
      ? { icon: pics["brand.logo"], apple: pics["brand.logo"] }
      : {
          icon: [
            { url: "/icon-32.png?v=2", sizes: "32x32", type: "image/png" },
            { url: "/icon-192.png?v=2", sizes: "192x192", type: "image/png" },
          ],
          apple: { url: "/apple-touch-icon.png?v=2", sizes: "180x180" },
        },
  };
}

export const viewport: Viewport = { themeColor: "#005f6b" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${garamond.variable} ${opensans.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        {children}
        <Analytics />
        <GoogleAnalytics />
      </body>
    </html>
  );
}
