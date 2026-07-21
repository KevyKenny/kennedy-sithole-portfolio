export const person = {
  firstName: "Kennedy",
  lastName: "Sithole",
  get name() {
    return `${this.firstName} ${this.lastName}`;
  },
  role: "Software Engineer",
  avatar: "/images/avatar.jpg",
  location: "Harare, Zimbabwe",
  timezone: "Africa/Harare",
  languages: ["English", "Shona", "Ndebele Beginner"],
  email: "kevykenny29@gmail.com",
  phone: "+263 782 186 683",
  address: "40 Twickenham Dr, Harare, Zimbabwe",
  hours: "Mon–Fri · 08:00–17:00 CAT",
  cv: "/assets/Kennedy%20Sithole%20-%20Resume.pdf",
};

export const social = [
  {
    name: "GitHub",
    href: "https://github.com/KevyKenny",
    label: "GH",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/kennedysithole15/",
    label: "IN",
  },
  {
    name: "Email",
    href: `mailto:${person.email}`,
    label: "@",
  },
  {
    name: "CV",
    href: person.cv,
    label: "CV",
  },
] as const;

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/experience", label: "Experience" },
  { href: "/projects", label: "Work" },
  { href: "/skills", label: "Skills" },
] as const;

export const home = {
  badge: "Open to full-time opportunities",
  role: "Software Engineer",
  subline:
    "I ship production-ready web and mobile products — clean interfaces, solid APIs, and AI-assisted features teams can scale.",
  stats: [
    { value: "3+", label: "Years Experience" },
    { value: "3", label: "Products Shipped" },
    { value: "10+", label: "Technologies" },
    { value: "2", label: "Platforms" },
  ],
  marquee: [
    "React",
    "Next.js",
    "TypeScript",
    "Node.js",
    "Fastify",
    "MongoDB",
    "Supabase",
    "Ionic",
    "AWS S3",
    "Stripe",
  ],
};

export const about = {
  intro: [
    "I'm Kennedy Sithole, a Software Developer and AI enthusiast who graduated with a First-Class BSc in Computer Science from the University of Zimbabwe. I enjoy turning ideas into reliable, scalable products and uncovering insights from data.",
    "My work spans full-stack web development, cross-platform applications, and AI-assisted solutions. I focus on creating clean user experiences, building high-performance systems, and delivering products that make a measurable impact.",
  ],
  facts: [
    {
      label: "Education",
      value: "University of Zimbabwe",
      sub: "First-Class BSc Computer Science",
    },
    {
      label: "Focus",
      value: "Full-stack & AI products",
      sub: "Web, mobile, and backend systems",
    },
    {
      label: "Current role",
      value: "Software Engineer I",
      sub: "Home Snappers LLC",
    },
    {
      label: "Based in",
      value: "Harare, Zimbabwe",
      sub: "Open to remote worldwide",
    },
  ],
  values: [
    {
      title: "Ship with care",
      description: "Clean UX, solid architecture, and measurable impact over flashy demos.",
    },
    {
      title: "Full-stack ownership",
      description: "Comfortable from React UIs to Node APIs, databases, and cloud integrations.",
    },
    {
      title: "Learn in public",
      description: "Curious about AI-assisted products and always refining how I build.",
    },
  ],
};

export const experience = [
  {
    company: "Zimotely LLC",
    logo: "/images/zimotely_logo.jpg",
    logoBg: "bg-[#1f4a38]",
    role: "Software Engineer I",
    timeframe: "June 2025 – Present",
    location: "Hybrid",
    current: true,
    tech: ["React", "Next.js", "TypeScript", "Shadcn UI", "Tailwind", "Node.js", "Fastify", "MongoDB"],
    achievements: [
      "Develop and maintain full-stack features across a Turborepo monorepo, building admin and client-facing applications with React, Next.js, TypeScript, Shadcn UI, and Tailwind CSS.",
      "Design and implement REST APIs with Node.js and Fastify, including data models, controllers, route guards, and role-based access for admin and marketing workflows.",
      "Integrate MongoDB with Mongoose for schema design, migrations, and backend data persistence across core platform features.",
      "Implement secure AWS S3 file uploads and third-party integrations including Stripe for payments.",
      "Interact with AI APIs to enhance user experience and automate tasks.",
      "Collaborate with cross-functional teams using Jira in an agile environment, delivering scalable features while maintaining code quality through reviews, testing (Jest, Playwright), and consistent UI patterns.",
    ],
  },
  {
    company: "Home Snappers LLC",
    logo: "/images/homesnappers_logo.jpg",
    logoBg: "bg-white",
    role: "Part-Time Developer",
    timeframe: "September 2024 – June 2025",
    location: "Remote",
    current: false,
    tech: ["React", "Next.js", "Ionic", "Node.js", "Express", "Supabase", "MongoDB", "Tailwind"],
    achievements: [
      "Developed full-stack applications using React, Next.js, Ionic, Node.js, and Express for robust back-end services.",
      "Integrated databases using Supabase with PostgreSQL and MongoDB for efficient data management and storage.",
      "Implemented responsive UI components and styling using Tailwind CSS for modern, user-friendly interfaces.",
    ],
  },
  {
    company: "Home Snappers LLC",
    logo: "/images/homesnappers_logo.jpg",
    logoBg: "bg-white",
    role: "Software Developer",
    timeframe: "September 2023 – June 2024",
    location: "Remote",
    current: false,
    tech: ["JavaScript", "Next.js", "Ionic", "Supabase", "PostgreSQL"],
    achievements: [
      "Actively participated in application development using JavaScript and modern frameworks.",
      "Developed front-end solutions using Next.js and Ionic for cross-platform mobile applications.",
      "Implemented back-end data management with Supabase and PostgreSQL database integration.",
    ],
  },
];

export const projects = [
  {
    title: "Sell Cattle",
    type: "web" as const,
    timeframe: "August 2024",
    description:
      "AI-Powered digital platform for direct meat sales and farm optimization. Connects Zimbabwean cattle ranchers with consumers, offering competitive recommendations and eliminating intermediaries.",
    technologies: ["Next.js", "React", "Supabase", "TypeScript", "Google Maps API"],
    features: [
      "AI-powered pricing recommendations",
      "Direct farmer-to-buyer marketplace",
      "Real-time inventory management",
    ],
    link: "https://ai-direct-cattle-sales-q387090y3-kevykennys-projects.vercel.app",
    images: [
      "/images/projects/project-01/cover.jpg",
      "/images/projects/project-01/lists.jpg",
      "/images/projects/project-01/listing.jpg",
    ],
  },
  
  {
    title: "TillMate",
    type: "mobile" as const,
    timeframe: "May – July 2026",
    description:
      "Offline-first mobile point-of-sale for small shops and side hustles. Record sales, track stock and capital, and see real profit without spreadsheets — built for unreliable connectivity.",
    technologies: [
      "Expo",
      "React Native",
      "Supabase",
      "SQLite",
      "TypeScript",
    ],
    features: [
      "Tap-to-sell POS with cash checkout",
      "Inventory and capital-aware stock management",
      "Finance ledger with profit and sales reports",
    ],
    link: "", // add Play Store or APK demo URL when ready
    images: [
      "/images/projects/project-04/01.jpg",
      "/images/projects/project-04/02.jpg",
      "/images/projects/project-04/03.jpg",
      "/images/projects/project-04/04.jpg",
    ],
  },
  {
    title: "Drums",
    type: "web" as const,
    timeframe: "2022",
    description:
      "A modern interactive virtual drum kit. Play with keyboard or mouse and enjoy responsive visual feedback on every hit.",
    technologies: ["HTML", "CSS", "JavaScript"],
    features: [
      "Keyboard and mouse playable",
      "Responsive animated UI feedback",
      "No dependencies — pure JS",
    ],
    link: "https://drums-amber.vercel.app",
    images: ["/images/projects/project-03/cover.jpg"],
  },
  {
    title: "Real Time Messages",
    type: "mobile" as const,
    timeframe: "2024",
    description:
      "Cross-platform real-time messaging with Ionic React and Supabase. Send messages, create groups, and communicate across channels.",
    technologies: ["Ionic", "React", "TypeScript", "Supabase", "Capacitor"],
    features: [
      "Real-time messaging",
      "Group channels",
      "Cross-platform: iOS, Android, web",
    ],
    link: "https://real-time-messages-2n81c43pw-kevykennys-projects.vercel.app",
    images: [
      "/images/projects/project-02/cover.jpg",
      "/images/projects/project-02/home.jpg",
      "/images/projects/project-02/chats.jpg",
      "/images/projects/project-02/messages.jpg",
    ],
  },
];

export const skills = {
  languages: [
    { name: "JavaScript (ES6+)", tier: "Expert", level: 95 },
    { name: "TypeScript", tier: "Expert", level: 92 },
    { name: "HTML5 / CSS / Sass", tier: "Advanced", level: 80 },
    { name: "Python", tier: "Familiar", level: 45 },
    { name: "Dart", tier: "Familiar", level: 40 },
  ],
  frameworks: [
    { name: "React", tier: "Expert", level: 95 },
    { name: "Next.js", tier: "Expert", level: 90 },
    { name: "Node.js / Fastify", tier: "Advanced", level: 82 },
    { name: "Ionic React", tier: "Proficient", level: 68 },
    { name: "Flutter", tier: "Familiar", level: 38 },
  ],
  ai: [
    { name: "LLM API integration", tier: "advanced" as const },
    { name: "Prompt engineering", tier: "advanced" as const },
    { name: "AI-assisted product features", tier: "advanced" as const },
    { name: "OpenAI / chat completions", tier: "proficient" as const },
    { name: "AI tooling (Cursor, Copilot)", tier: "proficient" as const },
    { name: "RAG concepts", tier: "familiar" as const },
  ],
  databases: [
    { name: "PostgreSQL", tier: "advanced" as const },
    { name: "Supabase", tier: "advanced" as const },
    { name: "MongoDB", tier: "advanced" as const },
    { name: "MySQL", tier: "proficient" as const },
    { name: "AWS S3", tier: "proficient" as const },
  ],
  tooling: [
    { name: "GitHub", tier: "expert" as const },
    { name: "Jira", tier: "proficient" as const },
    { name: "CI/CD", tier: "proficient" as const },
    { name: "Vite", tier: "proficient" as const },
    { name: "Vercel", tier: "advanced" as const },
    { name: "Jest", tier: "proficient" as const },
    { name: "Playwright", tier: "familiar" as const },
    { name: "Stripe", tier: "familiar" as const },
  ],
};

export const siteConfig = {
  name: "Kennedy Sithole",
  title: "Kennedy Sithole — Software Engineer",
  description:
    "Portfolio of Kennedy Sithole — Software Engineer building full-stack web and mobile products.",
  url: "https://kennedy-sithole.dev",
};
