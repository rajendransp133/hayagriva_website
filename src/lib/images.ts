// Every picture on the public pages, as a named slot the admin can replace (/admin/images).
// The page text is fixed in code; the pictures are not. Replacements live in the `site_images` table
// (key → url); a slot with no row shows its original picture below.
import { CARE_BLOCKS, ECA, FACILITY_GROUPS, FEATURES, LEADERS, SPORTS, STAGES } from "./site";

export type Slot = { key: string; page: string; label: string; src: string; note?: string };
/** Replacements from the database, key → url. */
export type Pics = Record<string, string>;

const slug = (s: string) => s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const CUTOUT = "Cut-out picture: use a PNG/WebP with a transparent background so it stands on the colour.";

export const PAGES = ["All pages", "Home", "About", "Academics", "Facilities", "Admissions", "Events", "Gallery", "Videos", "Notices", "Contact"] as const;

export const IMAGE_SLOTS: Slot[] = [
  // ── Shared
  { key: "brand.logo", page: "All pages", label: "School logo (menu bar, footer and browser tab)", src: "/brand/heritage-seal.png", note: "Square PNG with a transparent background." },
  { key: "brand.share", page: "All pages", label: "Link preview picture (WhatsApp, Facebook) · 1200×630", src: "/og/hayagriva-og.jpg" },
  ...Array.from({ length: 12 }, (_, i) => ({
    key: `enquire.${i + 1}`, page: "All pages", label: `Enquiry section photo strip · picture ${i + 1} (Home and Admissions)`,
    src: ["/media/campus.jpg", "/media/prekg.webp", "/media/smart.jpg", "/media/uniform-pair.webp", "/media/football.jpg", "/media/campus-front.jpg", "/media/arts.jpg", "/media/lav.webp", "/media/kidszone.jpg", "/media/lunch-meals.jpg", "/media/teens.webp", "/media/bus-hayagriva.jpg"][i],
  })),
  ...Array.from({ length: 4 }, (_, i) => ({
    key: `close.${i + 1}`, page: "All pages", label: `Closing pictures · ${i + 1} of 4 (Events, Gallery, Notices, Videos)`,
    src: ["/media/campus.jpg", "/media/prekg.webp", "/media/smart.jpg", "/media/uniform-pair.webp"][i],
  })),
  ...LEADERS.map((l) => ({ key: `leader.${l.key}`, page: "All pages", label: `${l.name}, ${l.role} (Home and About)`, src: l.image })),
  ...STAGES.map((s) => ({ key: `stage.${s.id}`, page: "All pages", label: `${s.name} stage children (Home and Academics)`, src: s.image, note: CUTOUT })),

  // ── Home
  { key: "home.hero-left", page: "Home", label: "Top · children on the left (young pair)", src: "/media/prekg.webp", note: CUTOUT },
  { key: "home.hero-right", page: "Home", label: "Top · children on the right (senior pair)", src: "/media/teens.webp", note: CUTOUT },
  { key: "home.campus", page: "Home", label: "Campus photo", src: "/media/campus-wide.jpg" },
  ...FEATURES.map((f, i) => ({ key: `feature.${i + 1}`, page: "Home", label: `What every child gets · ${f.name}`, src: f.image })),

  // ── About
  { key: "about.hero", page: "About", label: "Top picture (school logo)", src: "/brand/heritage-seal-outline.png", note: CUTOUT },
  { key: "about.faculty", page: "About", label: "Experienced & dedicated faculty", src: "/media/classroom-hayagriva.jpg" },
  { key: "about.visit", page: "About", label: "Visit the campus", src: "/media/campus.jpg" },
  { key: "about.value-mata", page: "About", label: "Our values · Mata (mother)", src: "/media/value-mata.jpg" },
  { key: "about.value-pita", page: "About", label: "Our values · Pita (father)", src: "/media/value-pita.jpg" },
  { key: "about.value-guru", page: "About", label: "Our values · Guru (teacher)", src: "/media/value-guru.jpg" },
  { key: "about.value-deivam", page: "About", label: "Our values · Deivam (divine)", src: "/media/value-deivam.jpg" },

  // ── Academics
  { key: "academics.hero", page: "Academics", label: "Top picture", src: "/media/uniform-pair.webp", note: CUTOUT },
  { key: "academics.early", page: "Academics", label: "Early years", src: "/media/early-montessori.jpg" },
  { key: "academics.wellness", page: "Academics", label: "Morning wellness", src: "/media/campus-wide.jpg" },
  ...[...SPORTS.outdoor, ...SPORTS.indoor].map((s) => ({ key: `sport.${slug(s.name)}`, page: "Academics", label: `Sports · ${s.name}`, src: s.image })),
  ...ECA.map((g) => ({ key: `eca.${slug(g.group)}`, page: "Academics", label: `Extra-curricular · ${g.group} (collage)`, src: g.image })),

  // ── Facilities
  { key: "facilities.hero", page: "Facilities", label: "Top picture", src: "/media/campus-front.jpg" },
  ...FACILITY_GROUPS.flatMap((g) => g.items.filter((f) => f.image).map((f) => ({ key: `facility.${slug(f.name)}`, page: "Facilities", label: f.name, src: f.image! }))),
  ...CARE_BLOCKS.map((b, i) => ({ key: `care.${i + 1}`, page: "Facilities", label: b.name, src: b.image })),

  // ── Other pages
  { key: "admissions.hero", page: "Admissions", label: "Top picture", src: "/media/prekg.webp", note: CUTOUT },
  { key: "events.hero", page: "Events", label: "Top picture", src: "/media/campus-front.jpg" },
  { key: "gallery.hero", page: "Gallery", label: "Top picture", src: "/media/kidszone.jpg" },
  { key: "videos.hero", page: "Videos", label: "Top picture", src: "/media/campus-front.jpg" },
  { key: "videos.empty", page: "Videos", label: "Picture shown until videos are added", src: "/media/campus-wide.jpg" },
  { key: "notices.hero", page: "Notices", label: "Top picture", src: "/media/lav.webp", note: CUTOUT },
  { key: "contact.hero", page: "Contact", label: "Top picture", src: "/media/campus-front.jpg" },
  { key: "contact.1", page: "Contact", label: "Picture row · 1 (campus)", src: "/media/campus.jpg" },
  { key: "contact.2", page: "Contact", label: "Picture row · 2 (main entrance)", src: "/media/campus-front.jpg" },
  { key: "contact.3", page: "Contact", label: "Picture row · 3 (uniform)", src: "/media/prekg.webp", note: CUTOUT },
  { key: "contact.4", page: "Contact", label: "Picture row · 4 (uniform)", src: "/media/teens.webp", note: CUTOUT },
];

const DEFAULTS: Record<string, string> = Object.fromEntries(IMAGE_SLOTS.map((s) => [s.key, s.src]));

/** The picture for a slot: the admin's replacement, else the original. */
export function pic(p: Pics, key: string): string {
  const v = p[key] ?? DEFAULTS[key];
  if (v === undefined) throw new Error(`Unknown picture slot: ${key}`);
  return v;
}

/** The site.ts lists with each picture resolved through its slot. */
export function lists(p: Pics) {
  return {
    STAGES: STAGES.map((s) => ({ ...s, image: pic(p, `stage.${s.id}`) })),
    FEATURES: FEATURES.map((f, i) => ({ ...f, image: pic(p, `feature.${i + 1}`) })),
    LEADERS: LEADERS.map((l) => ({ ...l, image: pic(p, `leader.${l.key}`) })),
    FACILITY_GROUPS: FACILITY_GROUPS.map((g) => ({ ...g, items: g.items.map((f) => (f.image ? { ...f, image: pic(p, `facility.${slug(f.name)}`) } : f)) })),
    CARE_BLOCKS: CARE_BLOCKS.map((b, i) => ({ ...b, image: pic(p, `care.${i + 1}`) })),
    ECA: ECA.map((g) => ({ ...g, image: pic(p, `eca.${slug(g.group)}`) })),
    SPORTS: {
      ...SPORTS,
      outdoor: SPORTS.outdoor.map((s) => ({ ...s, image: pic(p, `sport.${slug(s.name)}`) })),
      indoor: SPORTS.indoor.map((s) => ({ ...s, image: pic(p, `sport.${slug(s.name)}`) })),
    },
  };
}
