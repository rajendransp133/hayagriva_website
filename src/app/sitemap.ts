import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";
import { getAlbums, getEvents, getVideos } from "@/lib/data";

export const revalidate = 3600;

const abs = (u: string) => (u.startsWith("http") ? u : SITE.url + u);
const day = (d?: string | null) => (d ? new Date(d) : undefined);

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [albums, events, videos] = await Promise.all([getAlbums(), getEvents(), getVideos()]);
  const now = new Date();
  const pages: [string, number][] = [["", 1], ["/admissions", 0.9], ["/about", 0.8], ["/academics", 0.8], ["/facilities", 0.8], ["/contact", 0.8], ["/gallery", 0.6], ["/events", 0.6], ["/notices", 0.6]];
  if (videos.length) pages.push(["/videos", 0.5]);
  return [
    ...pages.map(([p, priority]) => ({ url: SITE.url + p, lastModified: now, changeFrequency: "weekly" as const, priority })),
    ...albums.map((a) => ({ url: `${SITE.url}/gallery/${a.slug}`, lastModified: day(a.date), priority: 0.5, images: a.photos.slice(0, 20).map(abs) })),
    ...events.map((e) => ({ url: `${SITE.url}/events/${e.slug}`, lastModified: day(e.date), priority: 0.5, images: [e.cover_url, ...(e.photos ?? [])].filter((x): x is string => !!x).slice(0, 10).map(abs) })),
  ];
}
