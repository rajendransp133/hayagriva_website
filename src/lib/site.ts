// Fixed, client-confirmed facts (see D:\hayagriva\CLAUDE.md). Editable copies of
// phone / email / addresses / leaders' messages live in the `settings` table.

export const SITE = {
  name: "Hayagriva International School",
  short: "Hayagriva",
  board: "CBSE",
  classes: "LKG to Grade VIII",
  year: "2027–28",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://hayagrivainternationalschool.com",
  phone: "+91 81226 23546",
  phoneHref: "tel:+918122623546",
  whatsapp: "918122623546",
  email: "hayagrivapdkt@gmail.com",
  schoolAddress: "Aranthangi Road, Kaikurichi, Pudukkottai – 622303",
  officeAddress:
    "1157, Ground Floor, Periyar Nagar, Rajagopalapuram, Pudukkottai – 622003",
  mapLink: "https://maps.app.goo.gl/aTQk3ok6y36hhLPz7",
  mapEmbed:
    "https://www.google.com/maps/embed?origin=mfe&pb=!1m2!2m1!1sKaikurichi,+Aranthangi+Road,+Pudukkottai+622303",
  quote: "From little learners to future leaders – a journey of excellence!",
  values: ["Mata", "Pita", "Guru", "Deivam"],
  tagline: "Rooted in Values, Guided by Wisdom, Inspired by Excellence",
  motto: ["Aspire", "Rise", "Shine"],
  established: 2027,
  hours: "9:00 a.m. – 3:30 p.m.",
  ageCutoff: "31 July 2027",
};

export type NavItem = { label: string; href: string; children?: NavItem[] };

export const NAV: NavItem[] = [
  { label: "About", href: "/about" },
  {
    label: "Academics", href: "/academics",
    children: [
      { label: "Curriculum & sports", href: "/academics" },
      { label: "Facilities", href: "/facilities" },
    ],
  },
  { label: "Admissions", href: "/admissions" },
  { label: "Events", href: "/events" },
  {
    label: "Gallery", href: "/gallery",
    children: [
      { label: "Photo albums", href: "/gallery" },
      { label: "Videos", href: "/videos" },
    ],
  },
  { label: "Notices", href: "/notices" },
  { label: "Contact", href: "/contact" },
];

export const CLASSES = [
  "LKG",
  "UKG",
  "Grade I",
  "Grade II",
  "Grade III",
  "Grade IV",
  "Grade V",
  "Grade VI",
  "Grade VII",
  "Grade VIII",
] as const;

// Recommended minimum age as on 31 July of the joining year (client doc: LKG 4, Grade I 6).
export const CLASS_MIN_AGE: Record<(typeof CLASSES)[number], number> = {
  LKG: 4,
  UKG: 5,
  "Grade I": 6,
  "Grade II": 7,
  "Grade III": 8,
  "Grade IV": 9,
  "Grade V": 10,
  "Grade VI": 11,
  "Grade VII": 12,
  "Grade VIII": 13,
};

export const STAGES = [
  {
    id: "foundational",
    name: "Foundational",
    classes: "LKG · UKG · Grade I · Grade II",
    members: ["LKG", "UKG", "Grade I", "Grade II"],
    text: "Guided by NCF-FS 2022, with play-based, activity-based, Montessori-inspired and experiential learning.",
    image: "/media/prekg.webp",
    alt: "Two young children in the yellow Hayagriva uniform with backpacks",
  },
  {
    id: "preparatory",
    name: "Preparatory",
    classes: "Grade III · IV · V",
    members: ["Grade III", "Grade IV", "Grade V"],
    text: "The CBSE curriculum, guided by NCF and aligned with NEP 2020, with technology-enabled teaching and NCERT learning outcomes.",
    image: "/media/lav.webp",
    alt: "Two primary students smiling in the Hayagriva uniform",
  },
  {
    id: "middle",
    name: "Middle",
    classes: "Grade VI · VII · VIII",
    members: ["Grade VI", "Grade VII", "Grade VIII"],
    text: "Hands-on learning in the composite science laboratory and the computer science laboratory, up to Grade VIII.",
    image: "/media/teens.webp",
    alt: "Two middle-school students in the senior uniform with a dark vest",
  },
];

export const ACADEMIC_FOCUS = [
  ["Concepts first", "Academic excellence through conceptual understanding, experiential and competency-based learning."],
  ["LSRW skills", "Listening, speaking, reading and writing for effective communication."],
  ["Every kind of learner", "Experiences that cater to multiple intelligences and individual learning needs."],
  ["Think and solve", "Critical thinking, creativity and problem-solving through practical use of knowledge."],
  ["Ask and observe", "Analytical thinking, inquiry-based learning, observation and logical reasoning."],
  ["Learn together", "Collaboration, teamwork, communication and peer learning."],
  ["Digital literacy", "Confident and responsible use of technology."],
  ["Real-life links", "Classroom learning connected to real-life experiences."],
  ["Life skills", "Independent learning, self-confidence, leadership and essential life skills."],
  ["Values", "Ethical values, social responsibility and a lifelong love for learning."],
];

export const FEATURES = [
  { name: "Bag less, learn smart", fact: "Smart classrooms.", image: "/media/smart.jpg", alt: "A smart classroom with a large interactive screen" },
  { name: "Nutritious lunch included", fact: "Well-balanced meals for students across all classes.", image: "/media/lunch.jpg", alt: "A South Indian meal served on a banana leaf", wide: true },
  { name: "AC transport", fact: "Safe, comfortable, punctual air-conditioned transport.", image: "/media/bus.jpg", alt: "A yellow school bus" },
  { name: "Sports & games", fact: "Pickleball, kabaddi, cricket, archery, skating and more.", image: "/media/football.jpg", alt: "Children playing football" },
  { name: "Holistic development", fact: "Karate, Silambam, music, dance, Mridangam and art.", image: "/media/arts.jpg", alt: "Children painting at an arts festival" },
];

export const MORE_FEATURES = [
  "Safe, green campus with CCTV",
  "Faculty from across India",
  "Yoga & Brain Gym every morning",
  "Montessori classrooms",
];

type Facility = { name: string; text: string; image?: string };

export const FACILITY_GROUPS: { id: string; title: string; items: Facility[] }[] = [
  {
    id: "academic",
    title: "Academic infrastructure",
    items: [
      { name: "Smart classrooms", text: "Technology-enabled classrooms for interactive and engaging learning.", image: "/media/smart.jpg" },
      { name: "Montessori classrooms", text: "Montessori materials for hands-on exploration, independence and practical life skills.", image: "/media/classroom.jpg" },
      { name: "School library", text: "A dedicated space to nurture reading habits and independent learning.", image: "/media/library.jpg" },
      { name: "Composite science lab", text: "Hands-on scientific learning and exploration up to Grade VIII.", image: "/media/science.jpg" },
      { name: "Computer science lab", text: "Digital literacy and technology skills up to Grade VIII.", image: "/media/computer.jpg" },
      { name: "Indoor AC auditorium", text: "Assemblies, cultural programmes and performances.", image: "/media/ac.jpg" },
      { name: "Art & activity rooms", text: "Creative spaces for artistic expression, imagination and hands-on learning.", image: "/media/arts.jpg" },
    ],
  },
  {
    id: "care",
    title: "Student care & safety",
    items: [
      { name: "CCTV surveillance", text: "Security measures for a safe and secure school environment.", image: "/media/cctv.jpg" },
      { name: "Wellness room & first aid", text: "Care, comfort and first-aid support whenever a child feels unwell." },
    ],
  },
  {
    id: "play",
    title: "Sports & recreation",
    items: [
      { name: "Indoor & outdoor sports areas", text: "Dedicated spaces for recreation and physical development.", image: "/media/basketball.jpg" },
      { name: "Indoor children's play area", text: "Imaginative play, sensory exploration and social interaction.", image: "/media/kidszone.jpg" },
      { name: "Outdoor children's play area", text: "Active play for balance, coordination and joyful exploration.", image: "/media/kgoutdoor.jpg" },
    ],
  },
];

export const CARE_BLOCKS = [
  { name: "Nutritious & balanced meals", text: "We provide nutritious, well-balanced meals to students across all classes, supporting healthy growth, physical well-being and active learning. Good nutrition is vital to children's health, development and readiness to learn.", image: "/media/lunch.jpg", alt: "A balanced South Indian meal" },
  { name: "Safe & comfortable AC transport", text: "Our air-conditioned school transport gives students a safe, comfortable and convenient journey to and from school, with a strong emphasis on safety and punctuality.", image: "/media/bus.jpg", alt: "A yellow school bus" },
  { name: "A green & serene campus", text: "Nestled amidst lush greenery, our spacious campus blends the tranquillity of nature with modern facilities. With safety and well-being at its heart, children have the freedom to explore, discover and flourish.", image: "/media/campus.jpg", alt: "The Hayagriva campus at golden hour" },
];

export const SPORTS = {
  outdoor: [
    { name: "Football", image: "/media/football.jpg" },
    { name: "Volleyball", image: "/media/volleyball.jpg" },
    { name: "Basketball", image: "/media/basketball.jpg" },
    { name: "Cricket", image: "/media/cricket.jpg" },
    { name: "Kabaddi", image: "/media/kabaddi.jpg" },
    { name: "Pickleball", image: "/media/pickleball.jpg" },
    { name: "Athletics", image: "/media/athletics.jpg" },
    { name: "Archery", image: "/media/archery.jpg" },
    { name: "Skating", image: "/media/skating.jpg" },
  ],
  indoor: [
    { name: "Table tennis", image: "/media/tabletennis.jpg" },
    { name: "Carrom", image: "/media/carrom.jpg" },
    { name: "Chess", image: "/media/chess.jpg" },
    { name: "Ludo", image: "/media/ludo.jpg" },
    { name: "Scrabble", image: "/media/scrabble.jpg" },
    { name: "Board games", image: "/media/boardgames.jpg" },
  ],
};

export const ECA = [
  { group: "Sports & skill development", items: ["Karate", "Silambam", "Skating", "Archery", "Chess"] },
  { group: "Music & performing arts", items: ["Classical music", "Western music", "Classical dance", "Mridangam", "Drums", "Keyboard"] },
  { group: "Creative arts", items: ["Art", "Craft"] },
];

export type Leader = { key: string; name: string; role: string; years?: number; line?: string; image: string };

export const LEADERS: Leader[] = [
  {
    key: "chairman",
    name: "ARS. Subramanian",
    role: "Founder & Chairman",
    years: 13,
    line: "years of experience in educational leadership and administration",
    image: "/media/chairman.jpg",
  },
  {
    key: "president",
    name: "SP. Shanti",
    role: "President",
    years: 15,
    line: "years of school leadership",
    image: "/media/president.jpg",
  },
  {
    key: "executive-director",
    name: "SP. Ramu",
    role: "Executive Director",
    image: "/media/executive-director.jpg",
  },
  {
    // key stays "secretary": settings column secretary_message + image slot leader.secretary
    key: "secretary",
    name: "R. Aswini Nachammai",
    role: "Correspondent",
    years: 7,
    line: "years of academic experience",
    image: "/media/secretary-portrait.jpg",
  },
];

// Pictures not owned by the school (stand-ins until the school uploads its own).
export const CREDITS = [
  {"what": "Sports: pickleball", "title": "Harry B. Anderson Tennis Center - Pickleball Courts 1-3.jpg", "creator": "GA Kevin", "license": "CC0", "page": "https://commons.wikimedia.org/wiki/File:Harry_B._Anderson_Tennis_Center_-_Pickleball_Courts_1-3.jpg"},
  {"what": "Sports: kabaddi", "title": "Kabaddi Tournament, Ramakrishna Mission, Coimbatore (2)", "creator": "Belur Math, Howrah", "license": "pdm", "page": "https://www.flickr.com/photos/112254964@N05/24581506517"},
  {"what": "Sports: cricket", "title": "U S service members play cricket and softball with local nationals (9077131", "creator": "U.S. Air Force photo by Staff Sgt. Nash Truitt", "license": "Public domain", "page": "https://commons.wikimedia.org/wiki/File:U_S_service_members_play_cricket_and_softball_with_local_nationals_(9077131).jpg"},
  {"what": "Sports: athletics", "title": "USMC-111011-M-WO380-076.jpg", "creator": "Cpl. Kristin E. Moreno", "license": "Public domain", "page": "https://commons.wikimedia.org/wiki/File:USMC-111011-M-WO380-076.jpg"},
  {"what": "Sports: archery", "title": "Project 366 #239: 260812 Stay On Target!", "creator": "comedy_nose", "license": "pdm", "page": "https://www.flickr.com/photos/23408922@N07/7865159650"},
  {"what": "Sports: skating", "title": "Pair of Roller skates.jpg", "creator": "Eimanam", "license": "CC0", "page": "https://commons.wikimedia.org/wiki/File:Pair_of_Roller_skates.jpg"},
  {"what": "Indoor games: ludo", "title": "Bodleian Libraries, Ludo & royal ludo.jpg", "creator": "Unknown", "license": "Public domain", "page": "https://commons.wikimedia.org/wiki/File:Bodleian_Libraries,_Ludo_%26_royal_ludo.jpg"},
  {"what": "Indoor games: scrabble", "title": "Scrabble Finnish game.jpg", "creator": "Apinanaivot", "license": "CC0", "page": "https://commons.wikimedia.org/wiki/File:Scrabble_Finnish_game.jpg"},
  {"what": "Indoor games: board games", "title": "Memory (game).JPG", "creator": "Photo by KF, July 2005.", "license": "Public domain", "page": "https://commons.wikimedia.org/wiki/File:Memory_(game).JPG"},
  {"what": "About values: Mata", "title": "Yashoda with Krishna, Raja Ravi Varma.jpg", "creator": "Raja Ravi Varma", "license": "Public domain", "page": "https://commons.wikimedia.org/wiki/File:Yashoda_with_Krishna,_Raja_Ravi_Varma.jpg"},
  {"what": "About values: Pita", "title": "Unknown artist, India - Vasudeva carries the Infant Krishna across the Yamu", "creator": "anonymous", "license": "Public domain", "page": "https://commons.wikimedia.org/wiki/File:Unknown_artist,_India_-_Vasudeva_carries_the_Infant_Krishna_across_the_Yamuna_River_-_93.3_-_Minneapolis_Institute_of_Art.jpg"},
  {"what": "About values: Guru", "title": "Krishna and Balarama Studying with the Brahman Sandipani (1525-1550 CE).jpg", "creator": "Michigan University", "license": "Public domain", "page": "https://commons.wikimedia.org/wiki/File:Krishna_and_Balarama_Studying_with_the_Brahman_Sandipani_(1525-1550_CE).jpg"},
  {"what": "About values: Deivam", "title": "Raja Ravi Varma, Goddess Saraswati.jpg", "creator": "Raja Ravi Varma", "license": "Public domain", "page": "https://commons.wikimedia.org/wiki/File:Raja_Ravi_Varma,_Goddess_Saraswati.jpg"},
  { "what": "Background: coloured pencils", "title": "Coloring pencils background", "creator": "rawpixel", "license": "CC0", "page": "https://www.rawpixel.com/image/5908058/image-background-public-domain-art" },
  { "what": "Background: school desk (white)", "title": "Office supplies background", "creator": "rawpixel", "license": "CC0", "page": "https://www.rawpixel.com/image/5967300/office-supplies-background" },
  { "what": "Background: school desk (yellow)", "title": "Office supplies background", "creator": "rawpixel", "license": "CC0", "page": "https://www.rawpixel.com/image/5966927/office-supplies-background" },
  { "what": "Background: blue craft supplies", "title": "Blue arts and crafts supplies flat lay", "creator": "rawpixel", "license": "CC0", "page": "https://www.rawpixel.com/image/11515821/blue-arts-and-crafts-supplies-flat-lay" },
  { "what": "Background: pencils in a row", "title": "Free colorful pencils image", "creator": "rawpixel", "license": "CC0", "page": "https://www.rawpixel.com/image/5911710/image-background-white-public-domain" },
  {
    "what": "School bus",
    "title": "Yellow school bus",
    "creator": "usepa / rawpixel",
    "license": "CC0",
    "page": "https://www.rawpixel.com/image/9648143/photo-image-yellow-school-bus"
  },
  {
    "what": "Lunch",
    "title": "Traditional South Indian meal on a banana leaf",
    "creator": "Jose Varghese",
    "license": "CC0",
    "page": "https://wordpress.org/photos/photo/71268977c5/"
  },
  {
    "what": "Library",
    "title": "Ryerson University Library",
    "creator": "Open Grid Scheduler / Grid Engine",
    "license": "CC0",
    "page": "https://www.flickr.com/photos/29155878@N03/17102877981"
  },
  {
    "what": "Science lab",
    "title": "Lab Tour",
    "creator": "NIH-NCATS",
    "license": "Public domain",
    "page": "https://www.flickr.com/photos/64860478@N05/38218800171"
  },
  {
    "what": "Smart classroom",
    "title": "Smart classroom",
    "creator": "rawpixel",
    "license": "CC0",
    "page": "https://www.rawpixel.com/image/5940407/free-public-domain-cc0-photo"
  },
  {
    "what": "Computer room",
    "title": "Computer classroom",
    "creator": "rawpixel",
    "license": "CC0",
    "page": "https://www.rawpixel.com/image/6026535/computer-classroom-free-public-domain-cc0-image"
  },
  {
    "what": "Arts",
    "title": "2022 Community Youth Arts Festival",
    "creator": "rawpixel",
    "license": "CC0",
    "page": "https://www.rawpixel.com/image/9658104/image-face-art-person"
  },
  {
    "what": "Kids play zone",
    "title": "A colorful children’s play area features a ball pit filled with pla…",
    "creator": "Faisal Ahammad",
    "license": "CC0",
    "page": "https://wordpress.org/photos/photo/8768b87a24/"
  },
  {
    "what": "Indoor play area",
    "title": "藤岡市中栗須、西上州やまびこ街道",
    "creator": "takanori00",
    "license": "CC0",
    "page": "https://www.flickr.com/photos/121004196@N06/14469674363"
  },
  {
    "what": "Auditorium",
    "title": "Auditorium",
    "creator": "cogdogblog",
    "license": "CC0",
    "page": "https://www.flickr.com/photos/37996646802@N01/532845393"
  },
  {
    "what": "CCTV",
    "title": "CCTV camera protection",
    "creator": "rawpixel",
    "license": "CC0",
    "page": "https://www.rawpixel.com/image/6040515/photo-image-public-domain-camera-wall"
  },
  {
    "what": "Outdoor play area",
    "title": "A playground filled with colorful structures invites play and fun, …",
    "creator": "Camila Rayza Mendoza Vargas",
    "license": "CC0",
    "page": "https://wordpress.org/photos/photo/32469fa45d/"
  },
  {
    "what": "Football",
    "title": "Free closeup soccer ball grass",
    "creator": "rawpixel",
    "license": "CC0",
    "page": "https://www.rawpixel.com/image/5916861/image-public-domain-green-free"
  },
  {
    "what": "Volleyball",
    "title": "Faculty vs Students Volleyball",
    "creator": "Maine School of Science and Mathematics",
    "license": "Public domain",
    "page": "https://www.flickr.com/photos/78729420@N07/54116940211"
  },
  {
    "what": "Basketball",
    "title": "2013_07_06_Mogadishu_Basketball_C.jpg",
    "creator": "AMISOM Public Information",
    "license": "CC0",
    "page": "https://www.flickr.com/photos/61765479@N08/9232310862"
  },
  {
    "what": "Table tennis",
    "title": "Table Tennis",
    "creator": "keramotul.islam",
    "license": "CC0",
    "page": "https://www.flickr.com/photos/185731357@N07/51411701957"
  },
  {
    "what": "Carrom",
    "title": "Carrom table game",
    "creator": "rawpixel",
    "license": "CC0",
    "page": "https://www.rawpixel.com/image/6039891/carrom-table-game-free-public-domain-cc0-photo"
  },
  {
    "what": "Chess",
    "title": "Chess pieces board",
    "creator": "rawpixel",
    "license": "CC0",
    "page": "https://www.rawpixel.com/image/6026767/photo-image-public-domain-black-white"
  },
  {
    "what": "Classroom",
    "title": "Elfton Elementary School Classroom interior (Pre-K, Kindergarten, F…",
    "creator": "PatrickRich",
    "license": "Public domain",
    "page": "https://www.flickr.com/photos/91689877@N03/50543822908"
  },
  {
    "what": "Robotics",
    "title": "AIM/AROW 2010",
    "creator": "US Coast Guard Academy",
    "license": "Public domain",
    "page": "https://www.flickr.com/photos/43228104@N07/4821699708"
  }
];
