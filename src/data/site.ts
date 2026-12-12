// All website content lives here. Edit this file to update the site.
// Any link left as an empty string ("") is hidden automatically.

export const site = {
  name: "Mayeen Uddin",
  initials: "MU",
  role: "Full-Stack Web Developer",
  location: "Bangladesh",
  intro:
    "I build web apps that help students find tutors, shoppers compare prices, gym-goers log their training and developers plan their tech stack. I work across the stack with React, Next.js, TypeScript and Node.js.",

  // Empty strings are hidden on the site.
  links: {
    email: "mayeendu@gmail.com",
    github: "https://github.com/mayeendu",
    linkedin: "https://www.linkedin.com/in/mayeendu/",
    resume: "/Mayeen_Uddin_CV.pdf",
  },
  // Path to your portrait in /public. Empty hides it.
  portrait: "/portrait.webp",
  greeting: "Hello! I’m",
  availability: "Open to full-stack roles",
  // Tech badges that orbit the portrait in the hero.
  heroBadges: ["Next.js", "TypeScript", "Node.js", "MongoDB"],
  stats: [
    { value: "4", label: "Projects shipped" },
    { value: "20+", label: "Tools and technologies" },
    { value: "9+ yrs", label: "Teaching experience" },
  ],

  seo: {
    title: "Mayeen Uddin | Full-Stack Web Developer",
    description:
      "Explore Mayeen Uddin’s full-stack projects, from a tutor marketplace to a Bangla price tracker, built with Next.js, TypeScript and Node.js.",
  },

  copyrightYear: 2026,
};

export type ProjectLink = { label: string; href: string };

export type Project = {
  name: string;
  tagline: string;
  status?: string;
  paragraphs: string[];
  stack: string[];
  links: ProjectLink[];
  // Optional screenshot in /public (16:9, e.g. 1440x810)
  image?: string;
};

export const projects: Project[] = [
  {
    name: "TutorLagbe",
    image: "/projects/tutorlagbe.webp",
    tagline: "Tutor marketplace",
    paragraphs: [
      "Finding a tutor starts with a search, but what happens after a student applies? I built separate dashboards so students can find and apply for tuition, tutors can review applications, and administrators can approve listings.",
      "The engineering challenge was deciding who could do what. I used role-based access to connect each dashboard to the actions available to that user.",
    ],
    stack: ["Next.js", "TypeScript", "Express.js", "MongoDB", "Better Auth"],
    links: [
      { label: "Live demo", href: "https://tutorlagbe-client.vercel.app/" },
      { label: "Frontend code", href: "https://github.com/mayeendu/tutorlagbe-client" },
      { label: "Backend code", href: "https://github.com/mayeendu/tutorlagbe-server" },
    ],
  },
  {
    name: "BazarDor",
    image: "/projects/bazardor.webp",
    tagline: "Market prices in Bangla",
    paragraphs: [
      "A single price tells shoppers very little about the market. I built BazarDor so people can browse essentials by category, see whether prices are rising or falling, and compare the lowest, highest and average prices across markets.",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "MongoDB", "Better Auth"],
    links: [
      { label: "Live demo", href: "https://bazar-dor-khaki-tau.vercel.app/" },
      { label: "Source code", href: "https://github.com/mayeendu/b14-a7-bazardor" },
    ],
  },
  {
    name: "FitLog",
    image: "/projects/fitlog.webp",
    tagline: "Workout library and tracker",
    paragraphs: [
      "Train with intent. Log every set. FitLog is a dark, no-nonsense gym companion: pick a lift from the workout library, lock it into today’s plan and watch the week’s work add up.",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "DaisyUI"],
    links: [
      { label: "Live demo", href: "https://myfitlogapp-psi.vercel.app/" },
      { label: "Source code", href: "https://github.com/mayeendu/B14-A6-FitLog" },
    ],
  },
  {
    name: "DevStack",
    image: "/projects/devstack.webp",
    tagline: "Development stack builder",
    paragraphs: [
      "Every new project starts with the same question: which tools should I use? DevStack lets developers explore frontend, backend, database and tooling options, compare them and put together the stack that fits their next project.",
    ],
    stack: ["React", "Vite", "TypeScript", "Tailwind CSS", "DaisyUI"],
    links: [
      { label: "Live demo", href: "https://stunning-nasturtium-3c9b67.netlify.app/" },
      { label: "Source code", href: "https://github.com/mayeendu/B14-A05-DevStack" },
    ],
  },
];

export const about = [
  "I’m Mayeen Uddin, a full-stack web developer and Assistant Professor of Zoology at Narsingdi Government College in Bangladesh.",
  "After nearly a decade of teaching, I’ve learned to pay attention to the moment a student gets stuck. I bring that habit to software. When someone opens a dashboard, can they tell what to do next? When they compare prices, can they spot the difference at a glance?",
  "My work in wildlife research has also shaped how I solve problems. Studying bears in Bangladesh taught me to look closely at evidence and question my assumptions. In development, that means tracing a problem from the interface through the API to the database before deciding what to change.",
  "I’m looking for a full-stack development role where I can contribute to a team, learn through code review and build products people use in their daily lives.",
];

export const skills = [
  {
    group: "Frontend",
    icon: "code",
    items: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS", "shadcn/ui", "DaisyUI"],
  },
  { group: "Backend", icon: "server", items: ["Node.js", "Express.js", "REST APIs", "Better Auth", "JWT"] },
  { group: "Data", icon: "database", items: ["MongoDB", "MongoDB Atlas", "PostgreSQL", "Prisma"] },
  { group: "Development and deployment", icon: "rocket", items: ["Git", "GitHub", "Vercel", "Netlify", "Render"] },
] as const;

export const experience = [
  {
    role: "Full-Stack Developer",
    org: "Independent projects",
    text: "I design interfaces, build APIs, model data and deploy web applications. My projects include a tutor marketplace, a Bangla price tracker, a workout tracker and a development stack builder.",
  },
  {
    role: "Assistant Professor of Zoology",
    org: "Narsingdi Government College",
    text: "I teach biology and zoology, develop learning materials and help students work through complex scientific ideas. I also share practical ways to use technology in the classroom.",
  },
];

export const education = {
  school: "University of Dhaka",
  field: "Zoology",
  degrees: [
    { degree: "MSc", result: "First Class", year: "2008" },
    { degree: "BSc", result: "First Class", year: "2007" },
  ],
};

export const contact = {
  heading: "Let’s work together",
  text: "I’m open to full-stack developer roles and project collaborations. If you’re hiring or have a web application in mind, tell me who it’s for and what you’d like to build.",
};

export const navItems = [
  { label: "Home", href: "#home" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];
