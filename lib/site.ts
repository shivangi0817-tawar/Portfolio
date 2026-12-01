/* ==========================================================================
   CONTENT LAYER - Shivangi Tawar portfolio
   Every string below is drawn from the resume / resume-extract.txt.
   Nothing here is invented.
   ========================================================================== */

export const SITE = {
  monogram: "ST",
  fullName: "Shivangi Tawar",
  email: "shivangitawar@gmail.com",
  phone: "+91-6280487968",
  location: "Punjab, India",
  linkedin: "https://www.linkedin.com/in/shivangi-tawar/",
  github: "https://github.com/shivangi0817-tawar",
  resume: "/SHIVANGI_Resume.pdf",
} as const;

export const NAV = [
  { label: "Projects", href: "#work" },
  { label: "Research", href: "#research" },
  { label: "Journey", href: "#journey" },
  { label: "Contact", href: "#contact" },
] as const;

/* ---------------- HERO ---------------- */
export const HERO = {
  line1: "Shivangi Tawar",
  line2: { before: "a ", em: "security-first", after: " engineer." },
  paragraph:
    "B.E. Cybersecurity student at Chitkara University. Published an Indian patent, authored three research papers, and built security-first systems across network security, machine learning and IoT.",
  /* Slowly typed out under the name, one phrase after another. */
  rotating: [
    "Cybersecurity engineer.",
    "AI / ML researcher.",
    "IoT systems builder.",
    "Patent-published innovator.",
  ],
  cta: { label: "View my projects", href: "#work" },
  ctaSecondary: { label: "Read the research", href: "#research" },
  marquee: [
    "Network Security",
    "Cryptography",
    "Wireshark",
    "Kali Linux",
    "VeraCrypt",
    "Steganography",
    "Nikto",
    "Python",
    "Java",
    "C++",
    "TypeScript",
    "React.js",
    "scikit-learn",
    "ESP32",
    "MySQL",
    "Figma",
    "Git",
  ],
  chapters: [
    {
      id: "threat",
      title1: "It starts with",
      title2: "the threat.",
      body: "I map the attack surface first: what needs protecting, how it can fail, and what an attacker would realistically do.",
    },
    {
      id: "defence",
      title1: "A defensible",
      title2: "position.",
      body: "I choose the controls that matter and can explain every trade-off, from packet capture to model thresholds.",
    },
    {
      id: "build",
      title1: "Built to",
      title2: "actually ship.",
      body: "Sensors, dashboards and models that run in real time: ESP32 hardware, React.js interfaces, Python pipelines.",
    },
    {
      id: "proof",
      title1: "Research into",
      title2: "results.",
      body: "A published Indian patent, three accepted papers, and two competition wins before graduation.",
    },
  ],
} as const;



/* ---------------- PROJECTS ---------------- */
export type Project = {
  slug: string;
  name: string;
  year: string;
  tags: string[];
  summary: string;
  bullets: string[];
  visual: { from: string; to: string; accent: string };
  /** Optional real cover image (path under /public). Falls back to the
   *  generated gradient visual when omitted. */
  cover?: string;
  /** One or more outbound links. The first is the primary action (used by the
   *  cover image); the rest render alongside it on the card. */
  links: { label: string; href: string }[];
};

export const PROJECTS: Project[] = [
  {
    slug: "deceiveai",
    name: "DeceiveAI",
    year: "2026",
    tags: ["Cybersecurity", "AI / ML", "LLM"],
    summary: "Adaptive AI cyber-deception platform that moves beyond scripted honeypots.",
    bullets: [
      "Demonstrates viability of LLM-powered adaptive deception beyond traditional scripted honeypots.",
      "Produces analyst-ready threat intelligence from live attacker sessions for enterprise SIEM platforms.",
    ],
    visual: { from: "#0c477f", to: "#17c1fe", accent: "#17c1fe" },
    links: [{ label: "GitHub", href: SITE.github }],
  },
  {
    slug: "ulcersense",
    name: "UlcerSense",
    year: "2026",
    tags: ["IoT", "Machine Learning", "React.js"],
    summary: "AI/IoT smart mattress for predictive healthcare monitoring. Patent published.",
    bullets: [
      "IoT prototype using FSR pressure sensors, MAX30102 pulse oximeter and DS18B20 temperature sensor, integrated via ESP32 for real-time multi-parameter monitoring.",
      "Random Forest model (Python, scikit-learn) for pressure-ulcer risk prediction: 92-95% accuracy, sub-2-second response.",
      "Real-time React.js dashboard for live sensor visualisation and AI-generated risk scoring.",
    ],
    visual: { from: "#12362f", to: "#22c55e", accent: "#22c55e" },
    cover: "/projects/ulcersense-hero.jpg",
    links: [
      { label: "Open app", href: "https://6a03f804efabc778565fdf12--polite-zabaione-5e1253.netlify.app/" },
      { label: "GitHub", href: "https://github.com/shivangi0817-tawar/InfoWebsite-UlcerSense" },
    ],
  },
  {
    slug: "sustainasphere",
    name: "SustainaSphere",
    year: "2025",
    tags: ["Full Stack", "Gamification", "MySQL"],
    summary: "Gamified sustainable living platform. 3rd place at ICAN 2025.",
    bullets: [
      "Full-stack platform with a Carbon Footprint Calculator, gamified Eco-Pharmacy Challenge, quiz system and rule-based chatbot.",
      "Weighted carbon emission calculator (~95% accuracy) and a real-time sustainability scoring engine.",
      "Secure user authentication and a MySQL backend persisting scores, progress and feedback.",
    ],
    visual: { from: "#3a2a12", to: "#f59e0b", accent: "#f59e0b" },
    cover: "/projects/sustainasphere-hero.jpg",
    links: [
      { label: "Live site", href: "https://sustaina-sphere.vercel.app/" },
      { label: "GitHub", href: "https://github.com/shivangi0817-tawar/SustainaSphere" },
    ],
  },
  {
    slug: "sustainable-centre",
    name: "Sustainable Centre",
    year: "2024",
    tags: ["Web Dev", "SDGs"],
    summary: "Award-winning SDG awareness website. 1st place at the Next-Gen Web Competition.",
    bullets: [
      "Front-end build in HTML and CSS promoting the United Nations Sustainable Development Goals.",
      "Won 1st Place at the Next-Gen Web Competition, Chitkara University.",
    ],
    visual: { from: "#2a1240", to: "#a855f7", accent: "#a855f7" },
    cover: "/projects/sustainable-centre-hero.jpg",
    links: [
      { label: "Live site", href: "https://sustainable-centre.vercel.app/" },
      { label: "GitHub", href: "https://github.com/shivangi0817-tawar/Sustainable-Centre" },
    ],
  },
];

/* ACM Student Chapter is community leadership rather than a shipped product,
   so it is told in the Journey timeline instead of the project gallery. */
export const GALLERY_PROJECTS = PROJECTS;

/* ---------------- EXPERTISE ---------------- */
export const EXPERTISE = [
  {
    number: "01",
    title: "Cyber",
    accent: "security",
    description:
      "Network security, cryptography, packet analysis in Wireshark, disk encryption with VeraCrypt, steganography and Kali Linux tooling - applied, not just studied.",
    visual: { from: "#0c477f", to: "#17c1fe" },
    image: "/expertise/cybersecurity.avif",
  },
  {
    number: "02",
    title: "Applied",
    accent: "machine learning",
    description:
      "Random Forest, predictive modelling and explainable multimodal fusion in Python and scikit-learn - trained, tuned and deployed, not just notebook experiments.",
    visual: { from: "#12362f", to: "#22c55e" },
    image: "/expertise/research.jpg",
  },
  {
    number: "03",
    title: "IoT and",
    accent: "hardware",
    description:
      "ESP32 firmware wired to FSR, MAX30102 and DS18B20 sensors, streaming multi-parameter telemetry into a live React.js dashboard.",
    visual: { from: "#3a2a12", to: "#f59e0b" },
    image: "/expertise/iot.jpg",
  },
  {
    number: "04",
    title: "Full-stack",
    accent: "development",
    description:
      "React.js front ends, Python services and MySQL schemas with secure authentication - built to run, not just to demo.",
    visual: { from: "#2a1240", to: "#a855f7" },
    image: "/expertise/fullstack.webp",
  },
];

/* ---------------- ABOUT ---------------- */
export const ABOUT = {
  eyebrow: "02 / About me",
  title1: "Cyber first,",
  title2: "always.",
  body: "I'm a third-year Computer Science (Cybersecurity) undergraduate at Chitkara University. I started with network fundamentals and packet analysis, taught myself the tooling - Wireshark, Kali Linux, VeraCrypt - and moved into secure software development. That path led to a published Indian patent, three research papers, and systems that actually run. Outside coursework I organise technical events with the ACM student chapter and volunteer at HackIndia and HackFest.",
  facts: [
    { label: "Degree", value: "B.E. CSE - Cybersecurity" },
    { label: "University", value: "Chitkara University" },
    { label: "Duration", value: "Aug 2024 - Aug 2028" },
    { label: "Current CGPA", value: "9.34 / 10.0" },
    { label: "Location", value: "Punjab, India" },
    { label: "Status", value: "Seeking internships" },
  ],
  skills: [
    {
      group: "Cybersecurity and OS",
      items: ["Network Security", "Cryptography", "Wireshark", "VeraCrypt", "Steganography", "Kali Linux", "Nikto", "Windows"],
    },
    {
      group: "Programming",
      items: ["Python", "Java (DSA)", "C++", "C", "React.js", "JavaScript", "TypeScript"],
    },
    {
      group: "Tools and Platforms",
      items: ["Figma", "Git", "GitHub", "VS Code", "Google Colab", "Jupyter Notebook"],
    },
  ],
  certifications: [
    { name: "Digital Personal Data Protection Act, 2023 (DPDPA) - Government of India" },
    { name: "Cybersecurity Fluency 101 - FutureSkills Prime (NASSCOM)" },
    { name: "Cyber Security: Info Security, Combat Cyber Threats, ChatGPT - Udemy" },
    { name: "Data Analytics Job Simulation - Deloitte (Forage)" },
    { name: "Cybersecurity Fundamentals - IBM SkillsBuild" },
    { name: "InCITe 2026 Certificate of Participation - Amity University" },
  ],
  cta: { label: "Download resume", href: SITE.resume },
} as const;

/* ---------------- JOURNEY ---------------- */
/* Everything here happened: degrees, research, competitions, community work
   and the Dubai mobility program. */
export const JOURNEY = [
  {
    date: "2026 - Now",
    title: "Building DeceiveAI",
    role: "Adaptive AI cyber-deception platform",
    description:
      "LLM-powered adaptive deception that goes beyond scripted honeypots, producing analyst-ready threat intelligence for enterprise SIEM platforms.",
    highlight: true,
    current: true,
  },
  {
    date: "2026",
    title: "Published an Indian patent",
    role: "Co-inventor - UlcerSense smart mattress",
    description:
      "Patent application published by the Indian Patent Office for the AI/IoT predictive healthcare monitoring mattress.",
    highlight: false,
    current: false,
  },
  {
    date: "Feb 2026",
    title: "Presented at InCITe 2026",
    role: "Depression risk prediction framework",
    description:
      "Predicting Depression Risk Among College Students Using a Composite Wellness Index and Risk Scoring Framework - accepted and presented at Amity University with Springer.",
    highlight: false,
    current: false,
  },
  {
    date: "2025",
    title: "Two competition wins",
    role: "Sustainable Centre and ICAN 2025",
    description:
      "1st Place at the Next-Gen Web Competition for Sustainable Centre, and 3rd Position at the ICAN 2025 Innovation Competition for SustainaSphere - the latter on the ACM-sponsored Student Symposium stage.",
    highlight: false,
    current: false,
  },
  {
    date: "Sep 2025",
    title: "Learning beyond borders",
    role: "Short-term mobility program - Middlesex University, Dubai",
    description:
      "A week of adventure and exposure at Middlesex University Dubai: AI and entrepreneurship sessions with global faculty, students from other universities, city explorations and endless socialising that pushed me well outside my comfort zone.",
    highlight: false,
    current: false,
  },
  {
    date: "2025",
    title: "ACM Student Chapter, Chitkara",
    role: "Core member - events and community",
    description:
      "Planned, organised and executed technical events, workshops and coding competitions with the ACM Student Chapter, and volunteered on the organising team for HackIndia 2025 (Spark 5) - a 24-hour regional hackathon.",
    highlight: false,
    current: false,
  },
  {
    date: "Nov 2024",
    title: "Presented at Explorihibit 3.0",
    role: "ACM + IIC project exhibition",
    description:
      "Presented a team project built on a real-life case study at the three-day Explorihibit exhibition run by the ACM Student Chapter and the Institution's Innovation Council.",
    highlight: false,
    current: false,
  },
  {
    date: "Aug 2024",
    title: "B.E. Cybersecurity at Chitkara",
    role: "Computer Science Engineering",
    description:
      "Started the degree that turned into a patent, three accepted papers and a research track in applied machine learning - alongside early certifications in Python, web fundamentals and the Elements of AI.",
    highlight: false,
    current: false,
  },
];

/* ---------------- RESEARCH ---------------- */
export const RESEARCH = {
  eyebrow: "07 / Research",
  title1: "Published",
  title2: "research.",
  body: "Peer-reviewed and conference-accepted work across healthcare AI, clinical machine learning and mental-health technology.",
  papers: [
    {
      id: "p1",
      venue: "SN Computer Science",
      date: "Ongoing",
      title:
        "Explainable Multimodal Stacked Late Fusion Framework for Type 2 Diabetes Mellitus Prediction Using Clinical Data and Retinal Fundus Images",
    },
    {
      id: "p2",
      venue: "AUTOCOM-2026",
      date: "22-24 Oct 2026",
      title: "Early Risk Prediction of Vitamin-D Deficiency using Data-Driven Machine Learning Approaches",
    },
    {
      id: "p3",
      venue: "InCITe-2026",
      date: "26-27 Feb 2026",
      title:
        "Predicting Depression Risk Among College Students Using a Composite Wellness Index and Risk Scoring Framework",
    },
  ],
} as const;

/* ---------------- FOOTER ---------------- */
export const FOOTER = {
  title1: "Let's build",
  title2: "something secure.",
  description:
    "Looking for a cybersecurity analyst, SOC or penetration-testing intern, or a research collaborator?",
  bottomLinks: [
    { label: "Projects", href: "#work" },
    { label: "Research", href: "#research" },
    { label: "About", href: "#about" },
    { label: "LinkedIn", href: SITE.linkedin, external: true },
    { label: "GitHub", href: SITE.github, external: true },
  ],
  legal: ["(c) 2026 Shivangi Tawar", "Chitkara University", "Punjab, India"],
} as const;