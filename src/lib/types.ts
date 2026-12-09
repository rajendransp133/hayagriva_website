export type Base = {
  id: string;
  published?: boolean;
  sort?: number;
  created_at?: string;
};

export type Notice = Base & {
  title: string;
  body?: string | null;
  date: string;
  category: "notice" | "circular";
  file_url?: string | null;
  in_ticker?: boolean;
};

export type EventItem = Base & {
  slug: string;
  title: string;
  date: string;
  place?: string | null;
  summary?: string | null;
  body?: string | null;
  cover_url?: string | null;
  photos?: string[] | null;
};

export type Album = Base & {
  slug: string;
  title: string;
  date: string;
  category: "gallery" | "sports" | "facilities";
  description?: string | null;
  cover_url?: string | null;
  photos: string[];
};

export type Video = Base & {
  title: string;
  date?: string | null;
  youtube_url?: string | null;
  file_url?: string | null;
  featured?: boolean;
};

export type Banner = Base & {
  title: string;
  image_url: string;
  full_url?: string | null; // optional larger file for zoom / download
  link?: string | null;
};

export type Achiever = Base & {
  name: string;
  achievement: string;
  class_name?: string | null;
  year?: string | null;
  image_url?: string | null;
};

export type Popup = Base & {
  title: string;
  message?: string | null;
  images?: string[] | null;
  link?: string | null;
  link_label?: string | null;
};

export type Doc = Base & {
  title: string;
  category?: string | null;
  file_url?: string | null;
  url?: string | null;
  date?: string | null;
  description?: string | null;
};

export type Staff = Base & {
  name: string;
  role: string;
  subject?: string | null;
  qualification?: string | null;
  photo_url?: string | null;
};

export type Background = Base & {
  slot: string;
  image_url?: string | null;
  overlay: number; // 0–95: how strongly the section colour covers the photo
};

export type Settings = {
  id: number;
  phone: string;
  whatsapp: string;
  email: string;
  school_address: string;
  office_address: string;
  office_hours: string;
  admissions_open: boolean;
  admission_year?: string | null; // e.g. "2027–28" (website mode, /admin/mode)
  chairman_message: string;
  secretary_message: string;
  about_text: string;
  vision_text: string;
  mission_text: string;
  social_links?: string | null; // one URL per line → JSON-LD sameAs
};

export type Enquiry = {
  id: string;
  parent_name: string;
  phone: string;
  email?: string | null;
  child_name?: string | null;
  class_applying?: string | null;
  message?: string | null;
  status: "new" | "contacted" | "admitted" | "closed";
  created_at: string;
};
