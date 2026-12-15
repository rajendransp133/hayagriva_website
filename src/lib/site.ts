// Fixed, client-confirmed facts (see D:\hayagriva\CLAUDE.md). Editable copies of
// phone / email / addresses / leaders' messages live in the `settings` table.

export const SITE = {
  name: "Hayagriva International School",
  short: "Hayagriva",
  board: "CBSE",
  classes: "LKG to Grade VIII",
  year: "2027–28",
  url:
    process.env.NEXT_PUBLIC_SITE_URL ||
    "https://hayagrivainternationalschool.com",
  phone: "+91 81226 23546",
  phoneHref: "tel:+918122623546",
  whatsapp: "918122623546",
  email: "hayagrivapdkt@gmail.com",
  schoolAddress: "Aranthangi Road, Kaikurichi, Pudukkottai – 622303",
  officeAddress:
    "1157, Ground Floor, Periyar Nagar, Rajagopalapuram, Pudukkottai – 622003",
  mapLink: "https://maps.app.goo.gl/aTQk3ok6y36hhLPz7",
  officeMapLink: "https://maps.app.goo.gl/qRm2rQk8gHiJZCma9",
  mapEmbed:
    "https://www.google.com/maps/embed?origin=mfe&pb=!1m2!2m1!1sKaikurichi,+Aranthangi+Road,+Pudukkottai+622303",
  quote: "From little learners to future leaders – a journey of excellence!",
  values: ["MATA", "PITA", "GURU", "DEIVAM"],
  tagline: "Rooted in Values, Guided by Wisdom, Inspired by Excellence",
  motto: ["Aspire", "Rise", "Shine"],
  established: 2027,
  hours: "9:00 a.m. – 3:45 p.m.", // LKG to Grade VIII (client doc said Pre.KG; school has no Pre-KG)
  ageCutoff: "31 March 2027",
};

// School pages on social media (footer + Contact page + JSON-LD sameAs).
export const SOCIAL = [
  { name: "X", label: "Hayagriva on X", href: "https://x.com/Hayagriva_Pdk" },
  {
    name: "Threads",
    label: "Hayagriva on Threads",
    href: "https://www.threads.com/@hayagriva_international_school",
  },
  {
    name: "LinkedIn",
    label: "Hayagriva on LinkedIn",
    href: "https://www.linkedin.com/in/hayagriva-international-school",
  },
] as const;

export type NavItem = { label: string; href: string; children?: NavItem[] };

export const NAV: NavItem[] = [
  { label: "About", href: "/about" },
  {
    label: "Academics",
    href: "/academics",
    children: [
      { label: "Curriculum & Sports", href: "/academics" },
      { label: "Facilities", href: "/facilities" },
    ],
  },
  { label: "Admissions", href: "/admissions" },
  { label: "Events", href: "/events" },
  {
    label: "Gallery",
    href: "/gallery",
    children: [
      { label: "Photo Albums", href: "/gallery" },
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

// Recommended minimum age as on 31 March of the joining year (client doc: LKG 4, Grade I 6).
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
    // Pre-KG is shown only here (the school runs it but does not advertise it); class finder/forms stay LKG+.
    classes: "Pre-KG · LKG · UKG · Grade I · Grade II",
    grades: ["Pre-KG", "LKG", "UKG", "Grade I", "Grade II"],
    members: ["LKG", "UKG", "Grade I", "Grade II"],
    text: "Guided by NCF, with play-based, activity-based, Montessori-inspired and experiential learning.",
    image: "/media/house-uniform-kids.webp",
    alt: "Three children playing football in the blue, orange and red Hayagriva house T-shirts",
  },
  {
    id: "preparatory",
    name: "Preparatory",
    classes: "Grade III · IV · V",
    grades: ["Grade III", "IV", "V"],
    members: ["Grade III", "Grade IV", "Grade V"],
    text: "The CBSE curriculum, guided by NCF and aligned with NEP 2020, with technology-enabled teaching and NCERT learning outcomes.",
    image: "/media/lav.webp",
    alt: "Two primary students smiling in the Hayagriva uniform",
  },
  {
    id: "middle",
    name: "Middle",
    classes: "Grade VI · VII · VIII",
    grades: ["Grade VI", "VII", "VIII"],
    members: ["Grade VI", "Grade VII", "Grade VIII"],
    text: "Hands-on learning in the composite science laboratory and the computer science laboratory.",
    image: "/media/teens.webp",
    alt: "Two middle-school students in the senior uniform with a dark vest",
  },
];

export const ACADEMIC_FOCUS = [
  [
    "Concepts First",
    "Academic excellence through conceptual understanding, experiential and competency-based learning.",
  ],
  [
    "LSRW Skills",
    "Listening, speaking, reading and writing for effective communication.",
  ],
  [
    "Every Kind of Learner",
    "Experiences that cater to multiple intelligences and individual learning needs.",
  ],
  [
    "Think and Solve",
    "Critical thinking, creativity and problem-solving through practical use of knowledge.",
  ],
  [
    "Ask and Observe",
    "Analytical thinking, inquiry-based learning, observation and logical reasoning.",
  ],
  [
    "Learn Together",
    "Collaboration, teamwork, communication and peer learning.",
  ],
  ["Digital Literacy", "Confident and responsible use of technology."],
  ["Real-Life Links", "Classroom learning connected to real-life experiences."],
  [
    "Life Skills",
    "Independent learning, self-confidence, leadership and essential life skills.",
  ],
  [
    "Values",
    "Ethical values, social responsibility and a lifelong love for learning.",
  ],
];

export const FEATURES = [
  {
    name: "Bag Less, Learn Smart",
    fact: "Smart classrooms.",
    image: "/media/smart.jpg",
    alt: "A smart classroom with a large interactive screen",
  },
  {
    name: "Nutritious Lunch Included",
    fact: "Well-balanced meals for students across all classes.",
    image: "/media/lunch-meals.jpg",
    alt: "A South Indian vegetarian meal in a steel plate on a banana leaf: rice, sambar, rasam, dal, vegetable poriyal, buttermilk, payasam, parotta and appalam",
    wide: true,
  },
  {
    name: "AC Transport",
    fact: "Safe, comfortable, punctual air-conditioned transport.",
    image: "/media/bus-hayagriva.jpg",
    alt: "The yellow air-conditioned school bus",
  },
  {
    name: "Sports & Games",
    fact: "Pickleball, kabaddi, cricket, archery, skating and more.",
    image: "/media/football.jpg",
    alt: "Children playing football",
  },
  {
    name: "Holistic Development",
    fact: "Karate, Silambam, music, dance and art.",
    image: "/media/arts.jpg",
    alt: "Children painting at an arts festival",
  },
];

export const MORE_FEATURES = [
  "Safe, Green Campus with CCTV",
  "Faculty from Across India",
  "Yoga & Brain Gym Every Morning",
  "Montessori Classrooms",
];

type Facility = { name: string; text: string; image?: string };

export const FACILITY_GROUPS: {
  id: string;
  title: string;
  items: Facility[];
}[] = [
  {
    id: "academic",
    title: "Academic Infrastructure",
    items: [
      {
        name: "Smart Classrooms",
        text: "Technology-enabled classrooms for interactive and engaging learning.",
        image: "/media/smart.jpg",
      },
      {
        name: "Montessori Classrooms",
        text: "Montessori materials for hands-on exploration, independence and practical life skills.",
        image: "/media/classroom-hayagriva.jpg",
      },
      {
        name: "School Library",
        text: "A dedicated space to nurture reading habits and independent learning.",
        image: "/media/library-hayagriva.jpg",
      },
      {
        name: "Composite Science Lab",
        text: "Hands-on scientific learning and exploration.",
        image: "/media/science-lab-v2.jpg",
      },
      {
        name: "Computer Science Lab",
        text: "Digital literacy and technology skills.",
        image: "/media/computer.jpg",
      },
      {
        name: "Robotics Lab",
        text: "Hands-on learning in robotics, coding and problem-solving.",
        image: "/media/robotics-v2.jpg",
      },
      {
        name: "Indoor AC Auditorium",
        text: "Assemblies, cultural programmes and performances.",
        image: "/media/ac.jpg",
      },
      {
        name: "Art & Activity Rooms",
        text: "Creative spaces for artistic expression, imagination and hands-on learning.",
        image: "/media/arts.jpg",
      },
    ],
  },
  {
    id: "care",
    title: "Student Care & Safety",
    items: [
      {
        name: "CCTV Surveillance",
        text: "Security measures for a safe and secure school environment.",
        image: "/media/cctv.jpg",
      },
      {
        name: "Wellness Room & First Aid",
        text: "Care, comfort and first-aid support whenever a child feels unwell.",
      },
    ],
  },
  {
    id: "play",
    title: "Sports & Recreation",
    items: [
      {
        name: "Indoor & Outdoor Sports Areas",
        text: "Dedicated spaces for recreation and physical development.",
        image: "/media/playground-big.jpg",
      },
      {
        name: "Indoor Children's Play Area",
        text: "Imaginative play, sensory exploration and social interaction.",
        image: "/media/kidszone.jpg",
      },
      {
        name: "Outdoor Children's Play Area",
        text: "Active play for balance, coordination and joyful exploration.",
        image: "/media/kgoutdoor.jpg",
      },
    ],
  },
];

export const CARE_BLOCKS = [
  {
    name: "Nutritious & Balanced Meals",
    text: "We provide nutritious, well-balanced meals to students across all classes, supporting healthy growth, physical well-being and active learning. Good nutrition is vital to children's health, development and readiness to learn.",
    image: "/media/lunch-meals.jpg",
    alt: "A South Indian vegetarian meal in a steel plate on a banana leaf: rice, sambar, rasam, dal, vegetable poriyal, buttermilk, payasam, parotta and appalam",
  },
  {
    name: "Safe & Comfortable AC Transport",
    text: "Our air-conditioned school transport gives students a safe, comfortable and convenient journey to and from school, with a strong emphasis on safety and punctuality.",
    image: "/media/bus-hayagriva.jpg",
    alt: "The yellow air-conditioned school bus",
  },
  {
    name: "A Green & Serene Campus",
    text: "Nestled amidst lush greenery, our spacious campus blends the tranquillity of nature with modern facilities. With safety and well-being at its heart, children have the freedom to explore, discover and flourish.",
    image: "/media/campus.jpg",
    alt: "The Hayagriva campus at golden hour",
  },
];

export type Sport = { name: string; image: string; badge?: string[] };
export const SPORTS: { outdoor: Sport[]; indoor: Sport[] } = {
  outdoor: [
    { name: "Football", image: "/media/football.jpg" },
    { name: "Volleyball", image: "/media/volleyball.jpg" },
    { name: "Basketball", image: "/media/basketball-v2.jpg" },
    { name: "Cricket", image: "/media/cricket.jpg" },
    { name: "Kabaddi", image: "/media/kabaddi.jpg" },
    {
      name: "Pickleball",
      image: "/media/pickleball.jpg",
      badge: ["1st", "time in", "Pudukkottai"],
    },
    { name: "Athletics", image: "/media/athletics.jpg" },
    { name: "Archery", image: "/media/archery.jpg" },
    { name: "Skating", image: "/media/skating.jpg" },
  ],
  indoor: [
    { name: "Table Tennis", image: "/media/tabletennis.jpg" },
    { name: "Carrom", image: "/media/carrom.jpg" },
    { name: "Chess", image: "/media/chess.jpg" },
    { name: "Ludo", image: "/media/ludo.jpg" },
    { name: "Scrabble", image: "/media/scrabble.jpg" },
    { name: "Board Games", image: "/media/boardgames.jpg" },
  ],
};

export const ECA = [
  {
    group: "Sports & Skill Development",
    image: "/media/eca-sports.jpg",
    items: ["Karate", "Silambam", "Skating", "Archery", "Chess"],
  },
  {
    group: "Music & Performing Arts",
    image: "/media/eca-music-v2.jpg",
    items: ["Classical Music", "Classical Dance", "Drums", "Keyboard"],
  },
  {
    group: "Creative Arts",
    image: "/media/eca-creative.jpg",
    items: ["Art", "Craft"],
  },
];

export type Leader = {
  key: string;
  name: string;
  role: string;
  years?: number;
  line?: string;
  bio?: string;
  image: string;
};

export const LEADERS: Leader[] = [
  {
    key: "chairman",
    name: "ARS. Subramanian",
    role: "Founder & Chairman",
    years: 13,
    line: "years of experience in educational leadership and administration",
    image: "/media/leader-chairman.jpg",
  },
  {
    key: "president",
    name: "SP. Shanti",
    role: "President",
    years: 15,
    line: "years of school leadership",
    image: "/media/leader-president.jpg",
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
  {
    key: "executive-director",
    name: "SP. Ramu",
    role: "Executive Director",
    years: 10,
    line: "years of experience",
    bio: "An accomplished architect, experienced across Pudukkottai, Chennai and other major cities, who builds exceptional schools and inspiring learning spaces.",
    image: "/media/leader-executive-director.jpg",
  },
];

// Pictures not owned by the school (stand-ins until the school uploads its own).
export const CREDITS = [
  {
    what: "Extra-curricular collage: karate",
    title: "Children's Karate tournament at Makerere University in Kampala.jpg",
    creator: "Samson Ssemakadde",
    license: "CC0",
    page: "https://commons.wikimedia.org/wiki/File:Children%27s_Karate_tournament_at_Makerere_University_in_Kampala.jpg",
  },
  {
    what: "Extra-curricular collage: silambam",
    title: "Silambam in tamilnadu.jpg",
    creator: "SAHAYA RAJAN S",
    license: "CC0",
    page: "https://commons.wikimedia.org/wiki/File:Silambam_in_tamilnadu.jpg",
  },
  {
    what: "Extra-curricular collage: classical music",
    title: "S.R Rajasree(Right) S.R Mahadeva Sarma(left).jpg",
    creator: "SpinzySowmy",
    license: "CC0",
    page: "https://commons.wikimedia.org/wiki/File:S.R_Rajasree(Right)_S.R_Mahadeva_Sarma(left).jpg",
  },
  {
    what: "Extra-curricular collage: classical dance",
    title: "Bharatanatyam",
    creator: "navyaspurthi",
    license: "pdm",
    page: "https://www.flickr.com/photos/157254655@N06/48011925571",
  },
  {
    what: "Extra-curricular collage: drums",
    title: "OutsideBRX-15.JPG",
    creator:
      "Original uploader and author was TommySalamiiiiii at en.wikipedia",
    license: "Public domain",
    page: "https://commons.wikimedia.org/wiki/File:OutsideBRX-15.JPG",
  },
  {
    what: "Extra-curricular collage: keyboard",
    title: "Keyboard practice (Unsplash).jpg",
    creator: "João Silas joaosilas",
    license: "CC0",
    page: "https://commons.wikimedia.org/wiki/File:Keyboard_practice_(Unsplash).jpg",
  },
  {
    what: "Extra-curricular collage: art",
    title:
      "Children decorate a paper tiaras during the Military Child Education Coalit",
    creator: "Cpl. Sarah Wolff",
    license: "Public domain",
    page: "https://commons.wikimedia.org/wiki/File:Children_decorate_a_paper_tiaras_during_the_Military_Child_Education_Coalition%27s,_Tell_Me_a_Story_event,_in_the_Warrior_Hope_and_Care_Center_at_Camp_Pendleton_Calif.,_April_30,_2013_130430-M-LD192-121.jpg",
  },
  {
    what: "Extra-curricular collage: craft",
    title: "A girl and the paper parrot (7217684794).jpg",
    creator: "U.S. Fish and Wildlife Service Southeast Region",
    license: "Public domain",
    page: "https://commons.wikimedia.org/wiki/File:A_girl_and_the_paper_parrot_(7217684794).jpg",
  },
  {
    what: "Sports: pickleball",
    title: "Harry B. Anderson Tennis Center - Pickleball Courts 1-3.jpg",
    creator: "GA Kevin",
    license: "CC0",
    page: "https://commons.wikimedia.org/wiki/File:Harry_B._Anderson_Tennis_Center_-_Pickleball_Courts_1-3.jpg",
  },
  {
    what: "Sports: kabaddi",
    title: "Kabaddi Tournament, Ramakrishna Mission, Coimbatore (2)",
    creator: "Belur Math, Howrah",
    license: "pdm",
    page: "https://www.flickr.com/photos/112254964@N05/24581506517",
  },
  {
    what: "Sports: cricket",
    title:
      "U S service members play cricket and softball with local nationals (9077131",
    creator: "U.S. Air Force photo by Staff Sgt. Nash Truitt",
    license: "Public domain",
    page: "https://commons.wikimedia.org/wiki/File:U_S_service_members_play_cricket_and_softball_with_local_nationals_(9077131).jpg",
  },
  {
    what: "Sports: athletics",
    title: "USMC-111011-M-WO380-076.jpg",
    creator: "Cpl. Kristin E. Moreno",
    license: "Public domain",
    page: "https://commons.wikimedia.org/wiki/File:USMC-111011-M-WO380-076.jpg",
  },
  {
    what: "Sports: archery",
    title: "Project 366 #239: 260812 Stay On Target!",
    creator: "comedy_nose",
    license: "pdm",
    page: "https://www.flickr.com/photos/23408922@N07/7865159650",
  },
  {
    what: "Sports: skating",
    title: "Pair of Roller skates.jpg",
    creator: "Eimanam",
    license: "CC0",
    page: "https://commons.wikimedia.org/wiki/File:Pair_of_Roller_skates.jpg",
  },
  {
    what: "Indoor games: ludo",
    title: "Bodleian Libraries, Ludo & royal ludo.jpg",
    creator: "Unknown",
    license: "Public domain",
    page: "https://commons.wikimedia.org/wiki/File:Bodleian_Libraries,_Ludo_%26_royal_ludo.jpg",
  },
  {
    what: "Indoor games: scrabble",
    title: "Scrabble Finnish game.jpg",
    creator: "Apinanaivot",
    license: "CC0",
    page: "https://commons.wikimedia.org/wiki/File:Scrabble_Finnish_game.jpg",
  },
  {
    what: "Indoor games: board games",
    title: "Memory (game).JPG",
    creator: "Photo by KF, July 2005.",
    license: "Public domain",
    page: "https://commons.wikimedia.org/wiki/File:Memory_(game).JPG",
  },
  {
    what: "About values: Mata",
    title: "Yashoda with Krishna, Raja Ravi Varma.jpg",
    creator: "Raja Ravi Varma",
    license: "Public domain",
    page: "https://commons.wikimedia.org/wiki/File:Yashoda_with_Krishna,_Raja_Ravi_Varma.jpg",
  },
  {
    what: "About values: Pita",
    title:
      "Unknown artist, India - Vasudeva carries the Infant Krishna across the Yamu",
    creator: "anonymous",
    license: "Public domain",
    page: "https://commons.wikimedia.org/wiki/File:Unknown_artist,_India_-_Vasudeva_carries_the_Infant_Krishna_across_the_Yamuna_River_-_93.3_-_Minneapolis_Institute_of_Art.jpg",
  },
  {
    what: "About values: Guru",
    title:
      "Krishna and Balarama Studying with the Brahman Sandipani (1525-1550 CE).jpg",
    creator: "Michigan University",
    license: "Public domain",
    page: "https://commons.wikimedia.org/wiki/File:Krishna_and_Balarama_Studying_with_the_Brahman_Sandipani_(1525-1550_CE).jpg",
  },
  {
    what: "About values: Deivam",
    title: "Raja Ravi Varma, Goddess Saraswati.jpg",
    creator: "Raja Ravi Varma",
    license: "Public domain",
    page: "https://commons.wikimedia.org/wiki/File:Raja_Ravi_Varma,_Goddess_Saraswati.jpg",
  },
  {
    what: "Background: coloured pencils",
    title: "Coloring pencils background",
    creator: "rawpixel",
    license: "CC0",
    page: "https://www.rawpixel.com/image/5908058/image-background-public-domain-art",
  },
  {
    what: "Background: school desk (white)",
    title: "Office supplies background",
    creator: "rawpixel",
    license: "CC0",
    page: "https://www.rawpixel.com/image/5967300/office-supplies-background",
  },
  {
    what: "Background: school desk (yellow)",
    title: "Office supplies background",
    creator: "rawpixel",
    license: "CC0",
    page: "https://www.rawpixel.com/image/5966927/office-supplies-background",
  },
  {
    what: "Background: blue craft supplies",
    title: "Blue arts and crafts supplies flat lay",
    creator: "rawpixel",
    license: "CC0",
    page: "https://www.rawpixel.com/image/11515821/blue-arts-and-crafts-supplies-flat-lay",
  },
  {
    what: "Background: pencils in a row",
    title: "Free colorful pencils image",
    creator: "rawpixel",
    license: "CC0",
    page: "https://www.rawpixel.com/image/5911710/image-background-white-public-domain",
  },
  {
    what: "Lunch",
    title: "South Indian Thali Plate (table widened at the sides)",
    creator: "Rohit Motwani",
    license: "CC0",
    page: "https://wordpress.org/photos/photo/66865bead0/",
  },
  {
    what: "Robotics Lab",
    title: "WRO India Robot football match",
    creator: "Unmesh Das",
    license: "Public domain",
    page: "https://www.flickr.com/photos/135769834@N07/30055560404",
  },
  {
    what: "Science lab",
    title: "Free chemistry science test tubes",
    creator: "rawpixel",
    license: "CC0",
    page: "https://www.rawpixel.com/image/5914454/image-public-domain-medicine-free",
  },
  {
    what: "Smart classroom",
    title: "Smart classroom",
    creator: "rawpixel",
    license: "CC0",
    page: "https://www.rawpixel.com/image/5940407/free-public-domain-cc0-photo",
  },
  {
    what: "Computer room",
    title: "Computer classroom",
    creator: "rawpixel",
    license: "CC0",
    page: "https://www.rawpixel.com/image/6026535/computer-classroom-free-public-domain-cc0-image",
  },
  {
    what: "Arts",
    title: "2022 Community Youth Arts Festival",
    creator: "rawpixel",
    license: "CC0",
    page: "https://www.rawpixel.com/image/9658104/image-face-art-person",
  },
  {
    what: "Kids play zone",
    title:
      "A colorful children’s play area features a ball pit filled with pla…",
    creator: "Faisal Ahammad",
    license: "CC0",
    page: "https://wordpress.org/photos/photo/8768b87a24/",
  },
  {
    what: "Indoor play area",
    title: "藤岡市中栗須、西上州やまびこ街道",
    creator: "takanori00",
    license: "CC0",
    page: "https://www.flickr.com/photos/121004196@N06/14469674363",
  },
  {
    what: "Auditorium",
    title: "Auditorium",
    creator: "cogdogblog",
    license: "CC0",
    page: "https://www.flickr.com/photos/37996646802@N01/532845393",
  },
  {
    what: "CCTV",
    title: "CCTV camera protection",
    creator: "rawpixel",
    license: "CC0",
    page: "https://www.rawpixel.com/image/6040515/photo-image-public-domain-camera-wall",
  },
  {
    what: "Outdoor play area",
    title:
      "A playground filled with colorful structures invites play and fun, …",
    creator: "Camila Rayza Mendoza Vargas",
    license: "CC0",
    page: "https://wordpress.org/photos/photo/32469fa45d/",
  },
  {
    what: "Football",
    title: "Free closeup soccer ball grass",
    creator: "rawpixel",
    license: "CC0",
    page: "https://www.rawpixel.com/image/5916861/image-public-domain-green-free",
  },
  {
    what: "Volleyball",
    title: "Faculty vs Students Volleyball",
    creator: "Maine School of Science and Mathematics",
    license: "Public domain",
    page: "https://www.flickr.com/photos/78729420@N07/54116940211",
  },
  {
    what: "Basketball",
    title: "Outdoor basketball hoop against a blue sky",
    creator: "mdburnette",
    license: "CC0",
    page: "https://wordpress.org/photos/photo/2426205890/",
  },
  {
    what: "Indoor & Outdoor Sports Areas",
    title: "Playground of Police Lines School and College, Rangpur",
    creator: "Cerium4B",
    license: "CC0",
    page: "https://commons.wikimedia.org/w/index.php?curid=152341223",
  },
  {
    what: "Table Tennis",
    title: "Table Tennis",
    creator: "keramotul.islam",
    license: "CC0",
    page: "https://www.flickr.com/photos/185731357@N07/51411701957",
  },
  {
    what: "Carrom",
    title: "Carrom table game",
    creator: "rawpixel",
    license: "CC0",
    page: "https://www.rawpixel.com/image/6039891/carrom-table-game-free-public-domain-cc0-photo",
  },
  {
    what: "Chess",
    title: "Chess pieces board",
    creator: "rawpixel",
    license: "CC0",
    page: "https://www.rawpixel.com/image/6026767/photo-image-public-domain-black-white",
  },
  {
    what: "Early years (Montessori play)",
    title: "Kid playing educational toy",
    creator: "Markus Spiske / rawpixel",
    license: "CC0",
    page: "https://www.rawpixel.com/image/432469/kid-playing-with-wooden-toy",
  },
  {
    what: "Robotics",
    title: "AIM/AROW 2010",
    creator: "US Coast Guard Academy",
    license: "Public domain",
    page: "https://www.flickr.com/photos/43228104@N07/4821699708",
  },
];
