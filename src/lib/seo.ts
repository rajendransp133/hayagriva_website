import type { Metadata } from "next";
import { SITE } from "@/lib/site";
import { pic } from "@/lib/images";
import { getMode, getPics } from "@/lib/data";

/**
 * Page metadata with its own canonical URL and link preview (WhatsApp, Facebook, X).
 * Next replaces the whole `openGraph` object when a page sets one, so every page goes
 * through here to keep the share picture (admin slot `brand.share`) attached.
 */
export const HOME_TITLE = `${SITE.name} – CBSE School in Pudukkottai`;

export async function seo({ path, title, description, image, type = "website" }: {
  path: string; title?: string; description?: string; image?: string | null; type?: "website" | "article";
}): Promise<Metadata> {
  const [pics, mode] = await Promise.all([getPics(), description ? null : getMode()]);
  const share = image || pic(pics, "brand.share");
  // Search phrases parents use: "CBSE school in Pudukkottai", "English medium school", "LKG admission".
  description ??= `English-medium CBSE school in Kaikurichi, Pudukkottai for ${SITE.classes}.${mode?.open ? ` Admissions open for ${mode.year}.` : ""} Smart classrooms, AC school bus, nutritious lunch, safe green campus.`;
  const full = title ? `${title} | ${SITE.name}` : HOME_TITLE;
  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: path },
    openGraph: {
      type, locale: "en_IN", siteName: SITE.name, url: path, title: full, description,
      images: [{ url: share, ...(image ? {} : { width: 1200, height: 630 }), alt: SITE.name }],
    },
    twitter: { card: "summary_large_image", title: full, description, images: [share] },
  };
}
