// Starter content. Used when Supabase is not configured, and uploaded to
// Supabase by scripts/seed.mjs. Items marked SAMPLE must be confirmed by the school.
import type { Album, Background, Banner, Doc, EventItem, Notice, Popup, Settings, Video } from "./types";
import { SITE } from "./site";

export const seedSettings: Settings = {
  id: 1,
  phone: SITE.phone,
  whatsapp: SITE.whatsapp,
  email: SITE.email,
  school_address: SITE.schoolAddress,
  office_address: SITE.officeAddress,
  office_hours: "", // add from /admin/settings
  admissions_open: true, // website mode: true = admissions open, false = school in session
  admission_year: "2027–28",
  // Leaders' messages: add their own words in /admin/settings (sections stay hidden while empty).
  chairman_message: "",
  secretary_message: "",
  about_text:
    "Established in 2027, Hayagriva International School (CBSE Curriculum) is the realisation of the heartfelt vision of our founder, Mr. ARS Subramanian, a successful businessman and a dedicated patron of social welfare and community service.\n\nWith a deep belief in the transformative power of education, he envisioned a school where every child is valued, every talent is nurtured and every dream is encouraged.\n\nHis aspiration is to create an inspiring learning environment that nurtures young minds into confident, knowledgeable, compassionate and responsible individuals, equipped not only to succeed in life but also to make a meaningful difference in society.",
  vision_text:
    "To nurture resilient and confident learners who grow into socially responsible leaders, embrace cultural diversity and serve communities with empathy, understanding and purpose.",
  mission_text:
    "To foster a happy and inspiring school where learning is a joy, offering enriching curricular and co-curricular experiences that encourage curiosity, independent thinking and a lifelong love for learning.",
};

export const seedNotices: Notice[] = [
  { id: "n1", title: "Admissions open for 2027–28: LKG to Grade VIII", body: "Application forms are available at the admission office in Periyar Nagar and online through the enquiry form.", date: "2026-11-20", category: "notice", in_ticker: true, published: true },
  { id: "n2", title: "Admission office now open at Periyar Nagar, Pudukkottai", body: SITE.officeAddress, date: "2026-11-20", category: "notice", in_ticker: true, published: true },
  { id: "n3", title: "School uniform: sports uniform on Wednesdays", body: "Students wear the prescribed regular uniform on all working days, except Wednesdays, when the sports uniform must be worn.", date: "2026-11-20", category: "circular", in_ticker: true, published: true },
];

export const seedEvents: EventItem[] = [
  { id: "e2", slug: "admission-launch-2027", title: "Admission launch for 2027–28", date: "2026-11-20", place: "Admission office, Periyar Nagar", summary: "Applications open for LKG to Grade VIII.", body: "Admissions for the academic year 2027–28 are now open.", cover_url: "/media/poster-2027-en.jpg", photos: ["/media/poster-2027-en.jpg"], published: true },
];

export const seedVideos: Video[] = [];

export const seedResources: Doc[] = [
  { id: "r1", title: "CBSE official website", url: "https://www.cbse.gov.in/", description: "Circulars, affiliation and examination notices.", category: "Official CBSE", published: true, sort: 1 },
  { id: "r2", title: "CBSE academic portal", url: "https://cbseacademic.nic.in/", description: "Curriculum, syllabus and teacher resources.", category: "Official CBSE", published: true, sort: 2 },
  { id: "r3", title: "NCERT textbooks (e-pathshala)", url: "https://epathshala.nic.in/", description: "Free digital NCERT textbooks for every class.", category: "Free learning", published: true, sort: 3 },
  { id: "r4", title: "DIKSHA learning platform", url: "https://diksha.gov.in/", description: "Lessons, videos and practice for students.", category: "Free learning", published: true, sort: 4 },
];

export const seedAlbums: Album[] = [
  { id: "a1", slug: "our-campus", title: "Our campus", date: "2026-11-27", category: "gallery", description: "The Kaikurichi campus on Aranthangi Road.", cover_url: "/media/campus.jpg", photos: ["/media/campus.jpg", "/media/campus-front.jpg", "/media/campus-wide.jpg"], published: true },
  { id: "a2", slug: "uniforms", title: "Our uniforms", date: "2026-11-27", category: "gallery", description: "The Hayagriva school uniform.", cover_url: "/media/uniform-pair.webp", photos: ["/media/prekg.webp", "/media/uniform-pair.webp", "/media/lav.webp", "/media/teens.webp"], published: true },
  { id: "a3", slug: "admission-poster", title: "Admissions 2027–28", date: "2026-12-01", category: "gallery", description: "The admission poster.", cover_url: "/media/poster-2027-en.jpg", photos: ["/media/poster-2027-en.jpg"], published: true },
  { id: "a4", slug: "play-areas", title: "Play areas", date: "2026-11-20", category: "facilities", description: "Indoor and outdoor children's play areas.", cover_url: "/media/kidszone.jpg", photos: ["/media/kidszone.jpg", "/media/kgindoor.jpg", "/media/kgoutdoor.jpg"], published: true }, // SAMPLE pictures
  { id: "a5", slug: "classrooms", title: "Classrooms & labs", date: "2026-11-20", category: "facilities", description: "Smart classrooms, library, science and computer laboratories.", cover_url: "/media/smart.jpg", photos: ["/media/smart.jpg", "/media/classroom-hayagriva.jpg", "/media/library-hayagriva.jpg", "/media/science-lab-v2.jpg", "/media/computer.jpg"], published: true }, // SAMPLE pictures
  { id: "a6", slug: "sports", title: "Sports", date: "2026-11-20", category: "sports", description: "Outdoor and indoor games.", cover_url: "/media/football.jpg", photos: ["/media/football.jpg", "/media/volleyball.jpg", "/media/basketball-v2.jpg", "/media/cricket.jpg", "/media/kabaddi.jpg", "/media/pickleball.jpg", "/media/athletics.jpg", "/media/archery.jpg", "/media/skating.jpg", "/media/act-karate.jpg", "/media/act-silambam.jpg", "/media/tabletennis.jpg", "/media/carrom.jpg", "/media/chess.jpg", "/media/ludo.jpg", "/media/scrabble.jpg", "/media/boardgames.jpg"], published: true }, // SAMPLE pictures
  { id: "a7", slug: "arts-music", title: "Arts & music", date: "2026-11-20", category: "gallery", description: "Music, dance, art and craft.", cover_url: "/media/arts.jpg", photos: ["/media/arts.jpg", "/media/act-classical-music.jpg", "/media/act-western-music.jpg", "/media/act-classical-dance.jpg", "/media/act-mridangam.jpg", "/media/act-drums.jpg", "/media/act-keyboard.jpg", "/media/act-art.jpg", "/media/act-craft.jpg"], published: true }, // SAMPLE pictures
  { id: "a8", slug: "auditorium", title: "AC auditorium", date: "2026-11-20", category: "facilities", description: "Assemblies, cultural programmes and performances.", cover_url: "/media/ac.jpg", photos: ["/media/ac.jpg"], published: true }, // SAMPLE pictures
  { id: "a9", slug: "transport-lunch-safety", title: "Transport, lunch & safety", date: "2026-11-20", category: "facilities", description: "AC school bus, nutritious lunch and CCTV surveillance.", cover_url: "/media/bus-hayagriva.jpg", photos: ["/media/bus-hayagriva.jpg", "/media/lunch-meals.jpg", "/media/cctv.jpg"], published: true }, // SAMPLE pictures
  { id: "a10", slug: "management", title: "Our management", date: "2026-12-06", category: "gallery", description: "Founder & Chairman, President, Correspondent and Executive Director.", cover_url: "/media/leader-chairman.jpg", photos: ["/media/leader-chairman.jpg", "/media/leader-president.jpg", "/media/secretary-portrait.jpg", "/media/leader-executive-director.jpg"], published: true },
];

export const seedBanners: Banner[] = [
  { id: "b1", title: "Admissions open 2027–28 (English)", image_url: "/media/poster-2027-en.jpg", full_url: "/media/poster-2027-en-full.jpg", link: null, published: true },
  { id: "b2", title: "Admissions open 2027–28 (Tamil)", image_url: "/media/poster-2027-ta.jpg", full_url: null, link: null, published: true },
];
export const seedPopups: Popup[] = [
  { id: "p1", title: "Admissions open for 2027–28", message: "LKG to Grade VIII · CBSE. Visit the admission office at Periyar Nagar or send an enquiry.", images: ["/media/poster-2027-en.jpg"], link: "/admissions#enquire", link_label: "Enquire now", published: true },
];
export const seedDisclosures: Doc[] = [
  { id: "d1", title: "General information", category: "A. General information", published: true, sort: 1 },
  { id: "d2", title: "Affiliation / upgradation letter", category: "B. Documents and information", published: true, sort: 2 },
  { id: "d3", title: "Society / trust registration certificate", category: "B. Documents and information", published: true, sort: 3 },
  { id: "d4", title: "No objection certificate (NOC) from the State Government", category: "B. Documents and information", published: true, sort: 4 },
  { id: "d5", title: "Recognition certificate under RTE Act, 2009", category: "B. Documents and information", published: true, sort: 5 },
  { id: "d6", title: "Building safety certificate", category: "B. Documents and information", published: true, sort: 6 },
  { id: "d7", title: "Fire safety certificate", category: "B. Documents and information", published: true, sort: 7 },
  { id: "d8", title: "Water, health and sanitation certificates", category: "B. Documents and information", published: true, sort: 8 },
  { id: "d9", title: "Fee structure of the school", category: "C. Result and academics", published: true, sort: 9 },
  { id: "d10", title: "Annual academic calendar", category: "C. Result and academics", published: true, sort: 10 },
  { id: "d11", title: "List of School Management Committee (SMC)", category: "C. Result and academics", published: true, sort: 11 },
  { id: "d12", title: "List of Parent Teacher Association (PTA) members", category: "C. Result and academics", published: true, sort: 12 },
  { id: "d13", title: "Staff details (teaching)", category: "D. Staff", published: true, sort: 13 },
  { id: "d14", title: "School infrastructure details", category: "E. School infrastructure", published: true, sort: 14 },
];

// Background picture for each section. Empty image → the drawn doodle pattern is used.
export const BG_SLOTS = [
  { value: "home-intro", label: "Home · Aspire, rise & shine" },
  { value: "home-features", label: "Home · What every child gets (saffron)" },
  { value: "home-classes", label: "Home · LKG to Grade VIII" },
  { value: "home-leaders", label: "Home · Led by experience" },
  { value: "home-story", label: "Home · Story (dark teal)" },
  { value: "home-gallery", label: "Home · Life at Hayagriva" },
  { value: "home-notices", label: "Home · Notice board (teal)" },
  { value: "home-enquire", label: "Home · Enquiry form (cream)" },
  { value: "page-about", label: "About page · top" },
  { value: "page-academics", label: "Academics page · top" },
  { value: "page-facilities", label: "Facilities page · top" },
  { value: "page-admissions", label: "Admissions page · top" },
  { value: "page-admissions-enquire", label: "Admissions page · enquiry form (cream)" },
  { value: "page-gallery", label: "Gallery page · top" },
  { value: "page-events", label: "Events page · top" },
  { value: "page-videos", label: "Videos page · top" },
  { value: "page-contact", label: "Contact page · top" },
  { value: "page-notices", label: "Notices page · top" },
];

const bg = (slot: string, image_url: string | null, overlay: number): Background => ({ id: slot, slot, image_url, overlay, published: true });
export const seedBackgrounds: Background[] = [
  bg("home-hero", "/media/bg/pencils.jpg", 78),
  bg("home-intro", "/media/bg/desk-white.jpg", 72),
  bg("home-features", "/media/bg/desk-yellow.jpg", 72),
  bg("home-classes", null, 0),
  bg("home-leaders", null, 0),
  bg("home-story", "/media/bg/crafts-blue.jpg", 86),
  bg("home-gallery", "/media/bg/pencils-row.jpg", 70),
  bg("home-notices", null, 0),
  bg("home-enquire", null, 0),
  bg("page-about", "/media/bg/crafts-blue.jpg", 82),
  bg("page-academics", "/media/bg/desk-yellow.jpg", 60),
  bg("page-facilities", "/media/bg/pencils-row.jpg", 60),
  bg("page-admissions", "/media/bg/desk-yellow.jpg", 60),
  bg("page-admissions-enquire", null, 0),
  bg("page-gallery", "/media/bg/pencils.jpg", 55),
  bg("page-events", "/media/bg/desk-yellow.jpg", 60),
  bg("page-videos", "/media/bg/crafts-blue.jpg", 86),
  bg("page-contact", "/media/bg/crafts-blue.jpg", 82),
  bg("page-notices", null, 0),
];
