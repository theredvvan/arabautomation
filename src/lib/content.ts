import type {
  WorkProject,
  ProcessStep,
  Testimonial,
  FaqItem,
  NavLink,
  ContactMethod,
} from "@/types";

export const brand = {
  name: "M. Aarab",
  fullName: "Mohamed Aarab",
};

export const navLinks: NavLink[] = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
];

export const contactMethods: ContactMethod[] = [
  {
    label: "Email",
    value: "m.aarab.automation@zohomail.com",
    href: "mailto:m.aarab.automation@zohomail.com",
  },
  { label: "WhatsApp", value: "+212 760 450 996", href: "https://wa.me/212760450996" },
  {
    label: "LinkedIn",
    value: "in/mohamed-aarab",
    href: "https://www.linkedin.com/in/mohamed-aarab-real-estate-automation",
  },
];

export const socials: NavLink[] = [
  { label: "WhatsApp", href: "https://wa.me/212760450996" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/mohamed-aarab-real-estate-automation" },
  { label: "Email", href: "mailto:m.aarab.automation@zohomail.com" },
];

export const hero = {
  eyebrow: "Real Estate Automation Specialist",
  title: "I turn manual agency work into systems that run 24/7",
  subtitle:
    "I'm Mohamed Aarab. I build n8n workflows, WhatsApp & Telegram bots, and CRM pipelines that capture leads, answer clients, and book viewings — without anyone lifting a finger.",
  primaryCta: "Book a discovery call",
  secondaryCta: "See the work",
};

export const approach = {
  heading: "I don't automate tasks.\nI automate growth.",
  paragraphs: [
    "Real estate runs on speed and follow-up — yet most agencies still lose deals to slow replies, scattered spreadsheets, and leads that go cold overnight. I build the connective tissue that fixes that: workflows that qualify every inquiry, answer property questions instantly, and keep your pipeline moving while you sleep.",
    "I'm self-taught and freelance by choice. I went all-in on n8n and workflow automation in 2024, started serving local businesses in 2025, and now ship scalable automation packages to real estate agencies across Morocco and worldwide. No bloated retainers — just clean systems that pay for themselves.",
  ],
  author: {
    name: "Mohamed Aarab",
    role: "Automation Engineer · Marrakesh",
    avatar: "/images/avatar-mohamed.jpg",
  },
  image: "/images/about-portrait.jpg",
};

export const techStack: string[] = [
  "n8n",
  "PostgreSQL",
  "Supabase",
  "WhatsApp API",
  "Telegram Bot API",
  "Gemini AI",
  "OpenAI",
  "Gmail API",
  "Google Sheets",
];

export const workProjects: WorkProject[] = [
  {
    year: "2026",
    category: "WhatsApp Bot",
    title: "Property Search WhatsApp Bot",
    description:
      "An intelligent WhatsApp bot that lets property seekers search listings in plain language. Wired to a PostgreSQL database for real-time results, image sharing, and instant hand-off to a human agent.",
    result: "24/7 automated property search · 0 manual queries",
    tools: ["n8n", "PostgreSQL", "WhatsApp API", "Gemini AI"],
    link: { label: "View on GitHub", href: "https://github.com/" },
    image: "/images/work-whatsapp-bot.jpg",
  },
  {
    year: "2026",
    category: "Lead Pipeline",
    title: "Real Estate Lead Follow-up System",
    description:
      "A fully automated lead pipeline that captures inquiries from web forms, qualifies them with AI, and fires personalized multi-step follow-up sequences across email and WhatsApp.",
    result: "70% reduction in response time",
    tools: ["n8n", "Gmail API", "Google Sheets", "PostgreSQL"],
    link: { label: "View on GitHub", href: "https://github.com/" },
    image: "/images/work-lead-pipeline.jpg",
  },
  {
    year: "2025",
    category: "Telegram Bot",
    title: "Telegram Property Database Bot",
    description:
      "A Telegram bot with advanced filtering, user state management, property image galleries, and one-tap agent contact — connected to a live Supabase database.",
    result: "Serving 3 agencies in Morocco",
    tools: ["n8n", "Supabase", "Telegram Bot API"],
    link: { label: "View on GitHub", href: "https://github.com/" },
    image: "/images/work-telegram-bot.jpg",
  },
  {
    year: "2026",
    category: "CRM Sync",
    title: "Automated Listing & CRM Sync",
    description:
      "A background workflow that keeps listings, portals, and the CRM in perfect sync — new properties publish everywhere at once, and every status change updates the record automatically.",
    result: "Eliminated ~12 hours of weekly data entry",
    tools: ["n8n", "PostgreSQL", "Google Sheets", "OpenAI"],
    image: "/images/work-listing-sync.jpg",
  },
];

export const statement =
  "Manual work doesn't scale — systems do. I take the repetitive parts of your agency, search, qualifying, follow-up, scheduling, and turn them into workflows that simply run themselves, around the clock.";

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Discover & Map",
    description:
      "We start with a free discovery call. I map the manual tasks eating your team's time — lead intake, replies, follow-up, scheduling — and pinpoint exactly where automation returns the most hours.",
    tags: ["Discovery call", "Workflow audit", "Roadmap"],
    image: "/images/process-discover.jpg",
  },
  {
    number: "02",
    title: "Build & Integrate",
    description:
      "I build your workflows in n8n and connect the tools you already use — WhatsApp, Telegram, your CRM, databases, and email. Each system is tested with real scenarios before it ever touches a client.",
    tags: ["n8n workflows", "Bot development", "Integrations"],
    image: "/images/process-build.jpg",
  },
  {
    number: "03",
    title: "Automate & Scale",
    description:
      "Your systems go live and run 24/7. I monitor, refine, and add new automations as you grow — from a single bot to a full self-running pipeline and SaaS-grade tooling.",
    tags: ["Go live", "Monitoring", "Scaling"],
    image: "/images/process-automate.jpg",
  },
];

export const testimonials: Testimonial[] = [
  {
    quote: "Leads used to sit unanswered overnight. Now every inquiry gets a reply in seconds and books itself.",
    name: "Yassine El Amrani",
    role: "Founder, Atlas Immobilier",
  },
  {
    quote: "The WhatsApp bot does the work of a full-time assistant. Clients think they're chatting with our team.",
    name: "Salma Bennani",
    role: "Agency Director, Marrakech Homes",
  },
  {
    quote: "Mohamed understood our pipeline better than we did. The follow-up system alone paid for itself in a month.",
    name: "Karim Tazi",
    role: "Sales Lead, Casa Prime Realty",
  },
  {
    quote: "No fluff, no endless retainer. He shipped a working system fast and it just keeps running.",
    name: "Imane Fassi",
    role: "Broker, Agadir Estates",
  },
  {
    quote: "Our data entry used to swallow a whole afternoon every week. That's completely gone now.",
    name: "Driss Ouali",
    role: "Operations, Tanger Property Group",
  },
  {
    quote: "Clear communication, clean automations, real results. Exactly what a small agency needs.",
    name: "Nadia Cherkaoui",
    role: "Co-founder, Oasis Realty",
  },
];

export const faqItems: FaqItem[] = [
  {
    question: "Who do you typically work with?",
    answer:
      "Mostly real estate agencies, brokers, and small businesses that are drowning in manual follow-up and data entry. If your team is copying messages between apps and chasing leads by hand, that's exactly what I automate.",
  },
  {
    question: "Do I need technical knowledge or to host anything myself?",
    answer:
      "No. I handle the build, the integrations, and the setup end to end. You get systems that run quietly in the background — I'll walk you through anything you need to touch, which is usually very little.",
  },
  {
    question: "What can actually be automated?",
    answer:
      "Lead capture and qualification, WhatsApp and Telegram bots, property search, multi-step email and WhatsApp follow-up, appointment booking, CRM updates, listing sync, and reporting. If it's repetitive and rule-based, it can probably run itself.",
  },
  {
    question: "How long does a project take?",
    answer:
      "A focused single bot or workflow is usually live within 1–2 weeks. Larger pipelines that touch several tools take 3–6 weeks. We set clear milestones on the discovery call so you always know where things stand.",
  },
  {
    question: "How much does it cost?",
    answer:
      "Every project is scoped to what you actually need — most start as a fixed-price package rather than an open-ended retainer. After the discovery call you get a clear, itemized quote with no surprises.",
  },
  {
    question: "How do we get started?",
    answer:
      "Book a free discovery call or send a message on WhatsApp. Tell me where your team loses the most time, and I'll come back with a concrete plan for what to automate first.",
  },
];

export const cta = {
  heading: "Let's automate your agency.",
  subtitle:
    "Ready to turn manual tasks into 24/7 automated systems? Book a free discovery call or send a message — I'll map your first automation, no commitment.",
  button: "Book a discovery call",
  buttonHref: "https://wa.me/212760450996",
};

export const footer = {
  left: "© 2026 Mohamed Aarab. All rights reserved.",
  right: "Marrakesh, Morocco · Serving worldwide",
};
