// One config per editable table. The admin list/edit screens render from these.
import { BG_SLOTS } from "@/lib/seed-data";

export type FieldType =
  | "text" | "textarea" | "date" | "bool" | "select" | "url" | "slug" | "number"
  | "image" | "images" | "file";

export type Field = {
  name: string;
  label: string;
  type: FieldType;
  required?: boolean;
  help?: string;
  options?: { value: string; label: string }[];
  /** For slug fields: the field it is generated from. */
  from?: string;
};

export type Resource = {
  key: string;
  table: string;
  title: string; // plural, for the nav
  singular: string;
  intro: string;
  list: string[]; // columns on the list screen (first is the link)
  order: { column: string; ascending: boolean };
  fields: Field[];
  publicPath: string; // revalidated after a save
};

const published: Field = { name: "published", label: "Show on website", type: "bool", help: "Untick to hide without deleting." };
const sort: Field = { name: "sort", label: "Order", type: "number", help: "Smaller numbers appear first." };

export const RESOURCES: Resource[] = [
  {
    key: "notices", table: "notices", title: "Notices & circulars", singular: "notice",
    intro: "Announcements on the notice board. Tick 'Scroll on home page' to add one to the moving ticker.",
    list: ["title", "category", "date", "published"], order: { column: "date", ascending: false }, publicPath: "/notices",
    fields: [
      { name: "title", label: "Title", type: "text", required: true },
      { name: "category", label: "Type", type: "select", required: true, options: [{ value: "notice", label: "Notice" }, { value: "circular", label: "Circular" }] },
      { name: "date", label: "Date", type: "date", required: true },
      { name: "body", label: "Details", type: "textarea" },
      { name: "file_url", label: "Attachment (PDF or image)", type: "file" },
      { name: "in_ticker", label: "Scroll on home page", type: "bool" },
      published,
    ],
  },
  {
    key: "events", table: "events", title: "Events", singular: "event",
    intro: "Celebrations, competitions and open days, each with its own page and photos.",
    list: ["title", "date", "place", "published"], order: { column: "date", ascending: false }, publicPath: "/events",
    fields: [
      { name: "title", label: "Title", type: "text", required: true },
      { name: "slug", label: "Web address", type: "slug", from: "title", required: true, help: "Filled from the title. Lower-case words joined by dashes." },
      { name: "date", label: "Date", type: "date", required: true },
      { name: "place", label: "Place", type: "text" },
      { name: "summary", label: "One-line summary", type: "text" },
      { name: "body", label: "Full description", type: "textarea" },
      { name: "cover_url", label: "Cover photo", type: "image" },
      { name: "photos", label: "Photos", type: "images", help: "Select many photos at once. They are resized before upload." },
      published,
    ],
  },
  {
    key: "albums", table: "albums", title: "Photo albums", singular: "album",
    intro: "Gallery albums. Sports albums also show on the Academics page.",
    list: ["title", "category", "date", "published"], order: { column: "date", ascending: false }, publicPath: "/gallery",
    fields: [
      { name: "title", label: "Album name", type: "text", required: true },
      { name: "slug", label: "Web address", type: "slug", from: "title", required: true },
      { name: "category", label: "Section", type: "select", required: true, options: [{ value: "gallery", label: "School life" }, { value: "sports", label: "Sports" }, { value: "facilities", label: "Facilities" }] },
      { name: "date", label: "Date", type: "date", required: true },
      { name: "description", label: "Description", type: "textarea" },
      { name: "photos", label: "Photos", type: "images", required: true, help: "Select many photos at once. Drag order with the arrows. The first photo is the cover unless you set one." },
      { name: "cover_url", label: "Cover photo (optional)", type: "image" },
      published,
    ],
  },
  {
    key: "videos", table: "videos", title: "Videos", singular: "video",
    intro: "Paste a YouTube link (recommended) or upload a short clip.",
    list: ["title", "date", "featured", "published"], order: { column: "date", ascending: false }, publicPath: "/videos",
    fields: [
      { name: "title", label: "Title", type: "text", required: true },
      { name: "date", label: "Date", type: "date" },
      { name: "youtube_url", label: "YouTube link", type: "url" },
      { name: "file_url", label: "Or upload a video file", type: "file" },
      { name: "featured", label: "Feature on home page", type: "bool" },
      published,
    ],
  },
  {
    key: "banners", table: "banners", title: "Admission posters", singular: "poster",
    intro: "Posters shown as a slideshow on the Admissions page.",
    list: ["title", "sort", "published"], order: { column: "sort", ascending: true }, publicPath: "/admissions",
    fields: [
      { name: "title", label: "Title", type: "text", required: true },
      { name: "image_url", label: "Poster image", type: "image", required: true },
      { name: "full_url", label: "Full-size file for zoom & download (optional)", type: "file", help: "The original high-resolution poster (JPG, PNG or PDF). If empty, the poster image is used." },
      { name: "link", label: "Link when clicked (optional)", type: "text", help: "For example /admissions#enquire" },
      sort, published,
    ],
  },
  {
    key: "popups", table: "popups", title: "Home popup", singular: "popup",
    intro: "The window that opens once per visit on the website. Only the first shown popup (by order) appears.",
    list: ["title", "sort", "published"], order: { column: "sort", ascending: true }, publicPath: "/",
    fields: [
      { name: "title", label: "Heading", type: "text", required: true },
      { name: "message", label: "Message", type: "textarea" },
      { name: "images", label: "Pictures (slideshow)", type: "images" },
      { name: "link", label: "Button link", type: "text", help: "For example /admissions#enquire" },
      { name: "link_label", label: "Button text", type: "text" },
      sort,
      { ...published, label: "Show popup now" },
    ],
  },
  {
    key: "backgrounds", table: "backgrounds", title: "Background pictures", singular: "background",
    intro: "Pictures behind each section of the website, like coloured pencils or a school desk. Choose the section, upload a wide photo, and set how much of the section colour covers it (higher = calmer, easier to read). Sections without a picture show the drawn doodle pattern.",
    list: ["slot", "overlay", "published"], order: { column: "slot", ascending: true }, publicPath: "/",
    fields: [
      { name: "slot", label: "Section", type: "select", required: true, options: BG_SLOTS },
      { name: "image_url", label: "Background picture (wide, at least 1600 px)", type: "image", help: "Leave empty to use the doodle pattern." },
      { name: "overlay", label: "Colour cover, 0–95", type: "number", help: "70–85 suits text-heavy sections; 25–45 shows more of the picture." },
      { ...published, label: "Use this picture" },
    ],
  },
];

export const SETTINGS_FIELDS: Field[] = [
  { name: "phone", label: "Phone (shown everywhere)", type: "text", required: true },
  { name: "whatsapp", label: "WhatsApp number (digits with country code, e.g. 918122623546)", type: "text", required: true },
  { name: "email", label: "Email", type: "text", required: true },
  { name: "school_address", label: "School address", type: "text" },
  { name: "office_address", label: "Admission office address", type: "text" },
  { name: "office_hours", label: "Office hours", type: "text" },
  { name: "about_text", label: "About the school (home and About page; blank line = new paragraph)", type: "textarea" },
  { name: "vision_text", label: "Our vision", type: "textarea" },
  { name: "mission_text", label: "Our mission", type: "textarea" },
  { name: "chairman_message", label: "Chairman's message", type: "textarea" },
  { name: "secretary_message", label: "Correspondent's message", type: "textarea" },
  { name: "social_links", label: "School pages elsewhere (Google Business Profile, Facebook, Instagram, YouTube): one link per line", type: "textarea", help: "Not shown on the page; tells Google these profiles belong to the school." },
];

export function getResource(key: string) {
  return RESOURCES.find((r) => r.key === key);
}
