// =====================================================================
//  SEMUA KONTEN WEBSITE ADA DI FILE INI.
//  Gambar ada di folder /public/images (path ditulis tanpa "public").
// =====================================================================

const img = (name: string) => `/images/work/${name}`;
const me = (name: string) => `/images/me/${name}`;

export const site = {
  /** Wordmark / logo teks (dipakai di header, hero, footer). */
  name: "indra.",
  fullName: "Indra Maulana",
  firstName: "Indra",
  description:
    "Indra Maulana — graphic designer, UI/UX designer and front end developer from East Kalimantan, Indonesia.",
  roles: ["Graphic Designer", "UI/UX Designer", "Front End Developer"],
  location: "Kutai Kartanegara, East Kalimantan",
  email: "indramaulana030909@gmail.com",
  phone: "+62 859-5991-9604",
  cv: "/images/CV_Indra_Maulana.pdf",
  year: 2026,

  /** Judul section perkenalan di homepage & about ("the designer."). */
  kicker: "the",
  title: "designer.",

  intro:
    "I'm a graphic designer from East Kalimantan, Indonesia. I design logos, visual identities, promotional materials and social media content for companies, campuses and organisations — and I build the interfaces that bring them to the web.",

  about: {
    headline: "Your friendly neighbourhood designer.",
    paragraphs: [
      "Hi! I'm Indra — a graphic designer with a passion for work that is creative, functional and good to look at. I'm currently at PT Duta Meta Graha, where I design the logos for digital products like KARSA, Fay AI, Titecash, MUARA and SURVLUS, and design and build the front end for nine websites in the DUMEG ecosystem.",
      "I study Information Systems at Universitas Mulawarman (GPA 3.87), which helps me turn business needs into design that communicates clearly, stays consistent and actually works. I also look after the official social media of STMIK Samarinda, from planning all the way to publishing.",
      "My everyday tools are Figma, Adobe Photoshop and Canva, backed by HTML, CSS and JavaScript when it's time to build — plus a little Python and SQL when data gets involved.",
    ],
    caption: "East Kalimantan, 2026",
    experienceTitle: "Where I've worked.",
    educationTitle: "Still learning.",
  },

  socials: [
    { label: "Instagram", href: "https://www.instagram.com/dralanain/" },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/indra-maulana-692635289/",
    },
    { label: "WhatsApp", href: "https://wa.me/6285959919604" },
  ],

  /** Jam dunia yang berjalan di header. Kota pertama disorot. */
  timezones: [
    { city: "Samarinda", tz: "Asia/Makassar", abbr: "WITA" },
    { city: "Jakarta", tz: "Asia/Jakarta", abbr: "WIB" },
    { city: "Singapore", tz: "Asia/Singapore", abbr: "SGT" },
    { city: "Tokyo", tz: "Asia/Tokyo", abbr: "JST" },
    { city: "London", tz: "Europe/London", abbr: "GMT" },
    { city: "New York", tz: "America/New_York", abbr: "EST" },
    { city: "Los Angeles", tz: "America/Los_Angeles", abbr: "PST" },
  ],

  /** Foto: /images/me = foto diri, /images/work = karya. */
  images: {
    heroMedia: img("billboard.jpg"),
    heroPortrait: me("me-blue.jpg"),
    developerSide: me("me-smile-wide.jpg"),
    developerWide: img("futuristic.jpg"),
    sliderSide: me("me-sitting.jpg"),
    chat: me("me-coffee.jpg"),
    footer: img("a24-screens.jpg"),
    aboutHero: me("me-square.jpg"),
    aboutMe: me("me-park.jpg"),
    aboutExperience: me("me-white-1.jpg"),
    aboutEducation: img("certificate.jpg"),
    aboutChat: me("me-night.jpg"),
    worksHero: img("poster-3.jpg"),
    worksChat: me("me-mirror.jpg"),
    contactHero: me("me-white-2.jpg"),
  },
};

export const services = [
  {
    title: "graphic design",
    items: [
      "logo design",
      "brand identity",
      "promotional materials",
      "layout & typography",
    ],
    image: img("poster-1.jpg"),
  },
  {
    title: "ui/ux design",
    items: ["design thinking", "wireframing", "prototyping", "user flow"],
    image: img("a24-login.jpg"),
  },
  {
    title: "social media",
    items: [
      "content design",
      "content planning",
      "account management",
      "visual strategy",
    ],
    image: img("kkn-posts.jpg"),
  },
  {
    title: "front end development",
    items: ["html & css", "javascript", "responsive websites", "system analysis"],
    image: img("site-dumeg.jpg"),
  },
];

export const toolkit = [
  {
    title: "design",
    items: [
      "figma",
      "photoshop",
      "canva",
      "logo & identity",
      "layout & typography",
      "social media content",
    ],
  },
  {
    title: "ux",
    items: ["design thinking", "wireframing", "prototyping", "user flow"],
  },
  {
    title: "build",
    items: [
      "html",
      "css",
      "javascript",
      "python",
      "sql",
      "requirement analysis",
      "system documentation",
    ],
  },
  {
    title: "people",
    items: ["communication", "teamwork", "team leadership"],
  },
];

export type TimelineItem = {
  period: string;
  role: string;
  company: string;
  href?: string;
  meta?: string[];
};

export const experience: TimelineItem[] = [
  {
    period: "Oct 2025 — Present",
    role: "Graphic Designer, UI/UX Designer, Front End Developer & System Analyst",
    company: "PT Duta Meta Graha",
    href: "https://dumeg.id/",
  },
  {
    period: "Jan 2025 — Present",
    role: "Graphic Designer & Social Media Specialist",
    company: "STMIK Samarinda",
    href: "https://stmiksamarinda.ac.id/",
    meta: ["Samarinda"],
  },
  {
    period: "2024",
    role: "Content Designer & Social Media Manager",
    company: "KKN 50 Universitas Mulawarman",
    href: "https://www.instagram.com/kkn50_jembayantengah/",
    meta: ["Jembayan Tengah", "Community Service"],
  },
  {
    period: "Jan 2022 — Dec 2022",
    role: "Internal Affairs Staff",
    company: "INFORSA — Information Systems Student Association",
    meta: ["Organisation"],
  },
];

export const education: TimelineItem[] = [
  {
    period: "Aug 2021 — Present",
    role: "Bachelor of Information Systems · GPA 3.87",
    company: "Universitas Mulawarman",
    href: "https://www.unmul.ac.id/",
    meta: ["Samarinda"],
  },
  {
    period: "Aug 2023 — Dec 2023",
    role: "UI/UX Design Track — Design Thinking & Figma",
    company: "Startup Campus by Achmad Zaky Foundation",
    meta: ["Bootcamp"],
  },
  {
    period: "2018 — 2021",
    role: "Science Major (MIPA)",
    company: "SMA Negeri 1 Loa Janan",
  },
];

export const certifications = [
  "UI/UX for Beginners — Startup Campus",
  "Database Programming with SQL — Oracle",
  "Database Design — Oracle",
  "Fundamental UNIX Command Line — Progate",
];

export type Work = {
  slug: string;
  title: string;
  type: string;
  tags: string[];
  year?: number;
  role?: string;
  /** Gambar sampul. Kosong = kartu tipografi. */
  image?: string;
  /** Titik fokus gambar sampul (CSS object-position), mis. "left top". */
  imagePosition?: string;
  /** Gambar tambahan di halaman detail. */
  gallery?: string[];
  /**
   * Folder di /public/images yang isinya otomatis jadi galeri
   * (dan sampul, kalau `image` kosong). Contoh: "stmik".
   */
  galleryDir?: string;
  summary: string;
  body: string[];
  links?: { label: string; href: string }[];
};

export const works: Work[] = [
  {
    slug: "mindcare",
    title: "MindCare",
    type: "Mobile App",
    tags: ["UI/UX Design", "Mobile App"],
    year: 2023,
    role: "Team Lead, UX & UI Designer",
    image: img("mindcare-screens.jpg"),
    gallery: [img("mindcare-hero.jpg"), img("mindcare-screens.jpg")],
    summary:
      "A mobile app that educates teenagers about mental health — a holistic, supportive space to understand and look after their wellbeing.",
    body: [
      "MindCare is an education app focused on mental health for teenagers. By combining learning content with supportive features, it aims to be a holistic solution that encourages positive mental-health development during adolescence.",
      "The app uses technology to tackle the mental-health challenges young people face, while creating an environment that feels safe, supportive and informative. I led the team and handled the UX research, flows and UI design as part of the Startup Campus UI/UX track.",
    ],
    links: [
      { label: "Behance", href: "https://www.behance.net/gallery/186514995" },
    ],
  },
  {
    slug: "dumeg-ecosystem",
    title: "DUMEG Ecosystem",
    type: "Websites & Dashboard",
    tags: ["UI/UX Design", "Web Development"],
    year: 2025,
    role: "UI/UX Designer & Front End Developer",
    image: img("site-dumeg.jpg"),
    imagePosition: "left top",
    summary:
      "The UI/UX and front end for nine websites in the PT Duta Meta Graha ecosystem — from the central dashboard to association and company sites.",
    body: [
      "At PT Duta Meta Graha I design the interface in Figma and build the front end with HTML, CSS and JavaScript. dumeg.id is the ecosystem dashboard: every DUMEG app and website on one page, searchable and one click away.",
      "Alongside it I designed and built websites for an Indonesian exporters' association, a logistics users' council, a loading-and-unloading association, a certification body and a vet clinic — and for MUARA and SURVLUS, where I also designed the logo.",
    ],
    links: [
      { label: "dumeg.id", href: "https://dumeg.id" },
      { label: "GPEI", href: "https://gpei.id" },
      { label: "DEPALINDO", href: "https://depalindo.com" },
      { label: "APBMI Kaltim", href: "https://apbmikaltim.com" },
      { label: "ATTI", href: "https://tukstersus.com" },
      { label: "LSP Tami", href: "https://lsptami.id" },
      { label: "VET", href: "https://vet.co.id" },
      { label: "MUARA", href: "https://muara.id" },
      { label: "SURVLUS", href: "https://survlus.com" },
    ],
  },
  {
    slug: "stmik-samarinda",
    title: "STMIK Samarinda",
    type: "Campus Social Media",
    tags: ["Social Media", "Graphic Design"],
    year: 2026,
    role: "Graphic Designer & Social Media Specialist",
    galleryDir: "stmik",
    summary:
      "Promotional visuals and the official Instagram for STMIK Samarinda — new-student admissions, scholarship campaigns and campus competitions.",
    body: [
      "I design the campus's promotional materials in Figma, Photoshop and Canva, and manage the official @stmik_samarinda account from content planning to publishing.",
      "Highlights include the 2026/2027 new-student admissions campaign (posters, stories and carousels around the GRATISPOL scholarship) and UPSHIFT 2026, a digital creativity and esports competition. The goal: a stronger digital image for the campus through consistent, integrated visual communication.",
    ],
    links: [
      {
        label: "Instagram",
        href: "https://www.instagram.com/stmik_samarinda/",
      },
    ],
  },
  {
    slug: "a24-app-concept",
    title: "A24 Mobile App Concept",
    type: "App Concept",
    tags: ["UI/UX Design", "Mobile App"],
    image: img("a24-screens.jpg"),
    gallery: [img("a24-login.jpg"), img("a24-screens.jpg")],
    summary:
      "A streaming-app concept for A24, the film studio I admire most — adapting its website into a responsive mobile experience.",
    body: [
      "A24 is known for films that match my taste perfectly, and their work has been a huge source of creative inspiration. Their unique approach to storytelling and visuals changed how I look at design.",
      "This concept adapts the A24 website into a mobile app: onboarding, sign-in, a film library sorted by newest or A–Z, film detail pages with trailers, plus their podcast and shop — aiming for something that is not only good-looking but meaningful.",
    ],
    links: [
      { label: "Dribbble", href: "https://dribbble.com/shots/20762694" },
    ],
  },
  {
    slug: "se7en-cake",
    title: "SE7EN CAKE",
    type: "Mobile App",
    tags: ["UI/UX Design", "Mobile App"],
    role: "Team Lead, UX & UI Designer, Copywriter",
    image: img("se7en-screens.jpg"),
    gallery: [img("se7en-hero.jpg"), img("se7en-screens.jpg")],
    summary:
      "An online cake-shop app that makes it easy to order cakes and have them delivered straight home.",
    body: [
      "SE7EN CAKE was a team project at Universitas Mulawarman. The prototype covers searching for cakes, product information, adding to cart and choosing a payment method.",
      "I led the team, handled the UX and UI design, and wrote the copy throughout the app.",
    ],
    links: [
      { label: "Behance", href: "https://www.behance.net/gallery/171471817" },
    ],
  },
  {
    slug: "refugia-poster",
    title: "1st Place Infographic Poster",
    type: "Poster Competition",
    tags: ["Graphic Design", "Award"],
    year: 2024,
    image: img("poster-refugia.jpg"),
    gallery: [img("poster-refugia.jpg"), img("certificate.jpg")],
    summary:
      "“Growing Refugia Plants to Promote Agrotourism in Jembayan Tengah” — winner of the best KKN infographic poster across Kutai Kartanegara.",
    body: [
      "This poster won first place in the regency-level infographic poster competition at Universitas Mulawarman's 50th KKN (community service programme).",
      "It presents an idea that combines growing refugia plants with developing agrotourism in Jembayan Tengah village — explaining how refugia boosts biodiversity and natural pest control, and how the initiative can attract visitors and support the local economy.",
    ],
  },
  {
    slug: "futuristic-si",
    title: "FUTURISTIC.SI",
    type: "Social Media",
    tags: ["Social Media", "Graphic Design"],
    year: 2023,
    role: "Content Designer",
    image: img("futuristic.jpg"),
    summary:
      "Posts and content for @futuristic.si, a community-service programme run by Information Systems students at Universitas Mulawarman.",
    body: [
      "FUTURISTIC brought future-ready technology to high schools for innovation and change. I designed the feed, highlights and campaign posts using Figma, Photoshop and Canva.",
    ],
    links: [
      { label: "Instagram", href: "https://www.instagram.com/futuristic.si/" },
    ],
  },
  {
    slug: "kkn-50",
    title: "KKN 50 Kukar 72",
    type: "Social Media",
    tags: ["Social Media", "Graphic Design"],
    year: 2024,
    role: "Content Designer & Social Media Manager",
    image: img("kkn-posts.jpg"),
    gallery: [img("kkn-laptop.jpg"), img("kkn-posts.jpg")],
    summary:
      "The Instagram account for our KKN team in Jembayan Tengah — daily posts, team introductions and the full social media strategy.",
    body: [
      "Designing for @kkn50_jembayantengah was a fun and challenging project. I used Figma, Photoshop and Canva to create visuals that were engaging and informative.",
      "As Social Media Manager I didn't only create the content — I was responsible for the account's whole social media strategy.",
    ],
    links: [
      {
        label: "Instagram",
        href: "https://www.instagram.com/kkn50_jembayantengah/",
      },
    ],
  },
  {
    slug: "poster-series",
    title: "Music Poster Series",
    type: "Personal Project",
    tags: ["Graphic Design", "Poster"],
    image: img("poster-3.jpg"),
    gallery: [
      img("poster-1.jpg"),
      img("poster-2.jpg"),
      img("poster-3.jpg"),
      img("poster-4.jpg"),
      img("poster-5.jpg"),
      img("poster-6.jpg"),
      img("billboard.jpg"),
    ],
    summary:
      "A personal series of posters inspired by songs I love — made between deadlines to keep up with how design keeps changing.",
    body: [
      "Making posters in the middle of a busy schedule is a challenge I enjoy. I keep up with changing design styles by drawing on social media and design platforms, and bring modern, experimental elements into my work.",
      "I believe effective design isn't only about technical skill, but about understanding the audience and the wider context — so each poster aims to be visually striking and relevant at the same time.",
    ],
  },
  {
    slug: "dumeg-logos",
    title: "DUMEG Product Logos",
    type: "Logo & Brand Identity",
    tags: ["Logo Design", "Branding"],
    year: 2025,
    role: "Logo Designer",
    summary:
      "Logos and visual identities for five digital products at PT Duta Meta Graha.",
    body: [
      "KARSA — attendance, leave & payroll app. Fay AI — a smart AI assistant. Titecash — bookkeeping & business finance. MUARA — a news portal for export and economic data. SURVLUS — a field data & survey platform.",
      "Each identity had to work as a small app icon and a full wordmark, while still feeling like part of the same family.",
    ],
    links: [
      { label: "KARSA", href: "https://karsa.dumeg.com" },
      { label: "Titecash", href: "https://titecash.com" },
      { label: "MUARA", href: "https://muara.id" },
      { label: "SURVLUS", href: "https://survlus.com" },
    ],
  },
];

/** Project yang tampil di slider "selected works." di homepage. */
export const selectedWorkSlugs = [
  "dumeg-ecosystem",
  "stmik-samarinda",
  "mindcare",
  "a24-app-concept",
  "se7en-cake",
];

/** Project besar di bagian "featured." halaman works. */
export const featuredWorkSlug = "mindcare";

export const workCategories = Array.from(
  new Set(works.flatMap((w) => w.tags)),
).sort();
