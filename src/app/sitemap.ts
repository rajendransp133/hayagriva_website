import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";
import { getAlbums, getEvents, getNotices, getVideos } from "@/lib/data";

export const revalidate = 3600;

const abs = (u: string) => (u.startsWith("http") ? u : SITE.url + u);
const day = (d?: string | null) => (d ? new Date(d) : undefined);

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [albums, events, videos, notices] = await Promise.all([getAlbums(), getEvents(), getVideos(), getNotices()]);
  // Only pages fed by dated items get a lastModified (a fake "changed now" on every page is noise to Google).
  const latest = (ds: (string | null | undefined)[]) => ds.filter((d): d is string => !!d).sort().at(-1);
  const changed: Record<string, string | undefined> = {
    "": latest([...notices.map((n) => n.date), ...events.map((e) => e.date)]),
    "/notices": latest(notices.map((n) => n.date)),
    "/events": latest(events.map((e) => e.date)),
    "/gallery": latest(albums.map((a) => a.date)),
  };
  const pages: [string, number][] = [["", 1], ["/admissions", 0.9], ["/about", 0.8], ["/academics", 0.8], ["/facilities", 0.8], ["/contact", 0.8], ["/gallery", 0.6], ["/events", 0.6], ["/notices", 0.6]];
  if (videos.length) pages.push(["/videos", 0.5]);
  return [
    ...pages.map(([p, priority]) => ({ url: SITE.url + p, lastModified: day(changed[p]), changeFrequency: "weekly" as const, priority })),
    ...albums.map((a) => ({ url: `${SITE.url}/gallery/${a.slug}`, lastModified: day(a.date), priority: 0.5, images: a.photos.slice(0, 20).map(abs) })),
    ...events.map((e) => ({ url: `${SITE.url}/events/${e.slug}`, lastModified: day(e.date), priority: 0.5, images: [e.cover_url, ...(e.photos ?? [])].filter((x): x is string => !!x).slice(0, 10).map(abs) })),
  ];
}
