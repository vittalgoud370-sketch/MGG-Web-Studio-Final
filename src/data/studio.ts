export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconName:
    | "Globe"
    | "Box"
    | "ShoppingBag"
    | "AppWindow"
    | "Smartphone"
    | "Gamepad2"
    | "Search"
    | "Sparkles"
    | "Film"
    | "PenTool"
    | "Layers";
  highlights: string[];
}

export interface PortfolioProject {
  id: string;
  indexLabel: string;
  title: string;
  category: string;
  url: string;
  featured: boolean;
  screenshot: string | null;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface WhyChooseItem {
  title: string;
  detail: string;
}

export const BRAND_INFO = {
  company: "MGG Web Studio",
  founder: "P. Charan Tej Goud",
  founderRole: "Founder — MGG Web Studio",
  email: "mggwebstudio@gmail.com",
  phoneDisplay: "+91 7981614690",
  whatsappNumber: "917981614690",
  whatsappBaseUrl: "https://wa.me/917981614690",
  whatsappDefaultMessage:
    "Hello MGG Web Studio! I'm interested in your services. I'd like to discuss a project.",
  tagline: "Where Ideas Become Digital Experiences.",
  copyright: "© 2026 MGG Web Studio. All Rights Reserved.",
  instagramProfiles: [
    {
      name: "MGG Charan",
      handle: "@mggcharan",
      url: "https://www.instagram.com/mggcharan/",
    },
    {
      name: "MGG Web Studio",
      handle: "@mggwebstudio",
      url: "https://www.instagram.com/mggwebstudio/",
    },
  ],
} as const;

export function buildWhatsAppUrl(customMessage?: string): string {
  const message = customMessage ?? BRAND_INFO.whatsappDefaultMessage;
  return `${BRAND_INFO.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Contact", href: "#contact" },
] as const;

export const HERO_CONTENT = {
  headline: "Building Digital Experiences That Move Businesses Forward.",
  description:
    "From professional websites and immersive 3D experiences to applications, creative design and digital growth solutions, we turn your ideas into powerful digital experiences.",
  primaryCta: "Explore Our Work",
  secondaryCta: "Contact Us",
} as const;

export const ABOUT_CONTENT = {
  heading: "More Than Just a Web Development Studio.",
  body: "MGG Web Studio is a creative digital agency focused on building professional websites, applications and digital experiences. We combine modern technology, thoughtful design and creative development to help businesses establish and strengthen their online presence.",
} as const;

export const SERVICES: ServiceItem[] = [
  {
    id: "website-development",
    title: "Website Development",
    description: "Professional websites for businesses and brands.",
    iconName: "Globe",
    highlights: [
      "Responsive layout architecture across desktop, tablet, and mobile",
      "Clean, maintainable front-end and full-stack engineering",
      "Fast-loading pages structured around business goals",
    ],
  },
  {
    id: "3d-website-development",
    title: "3D Website Development",
    description: "Immersive, interactive 3D web experiences.",
    iconName: "Box",
    highlights: [
      "Interactive 3D product showcases and spatial web scenes for client brands",
      "Smooth camera choreography and visual storytelling",
      "Optimized asset pipelines built for modern browsers",
    ],
  },
  {
    id: "ecommerce-development",
    title: "E-commerce Development",
    description: "Online shopping and product-selling websites.",
    iconName: "ShoppingBag",
    highlights: [
      "Structured product catalogs, category filtering, and variant flows",
      "Intuitive cart, checkout, and order enquiry experiences",
      "Mobile-first storefronts designed for confident browsing",
    ],
  },
  {
    id: "web-applications",
    title: "Web Applications",
    description: "Custom web-based business applications.",
    iconName: "AppWindow",
    highlights: [
      "Tailored portals, dashboards, and internal workflow tools",
      "Role-aware interfaces with clean data validation",
      "Scalable architecture built to support daily operations",
    ],
  },
  {
    id: "mobile-applications",
    title: "Mobile Applications",
    description: "Modern mobile application development.",
    iconName: "Smartphone",
    highlights: [
      "Clean mobile interfaces tailored for iOS and Android users",
      "Fluid navigation, touch ergonomics, and offline-resilient flows",
      "Seamless connection with web backends and APIs",
    ],
  },
  {
    id: "game-development",
    title: "Game Development",
    description: "Interactive games and gaming experiences.",
    iconName: "Gamepad2",
    highlights: [
      "Engaging browser and interactive game mechanics",
      "Responsive input handling, physics loops, and polished UI",
      "Custom visual direction for interactive campaigns and platforms",
    ],
  },
  {
    id: "seo-optimization",
    title: "SEO Optimization",
    description: "Google search visibility and website optimization.",
    iconName: "Search",
    highlights: [
      "Semantic HTML hierarchy, metadata, sitemaps, and crawl clarity",
      "Core Web Vitals tuning and structured schema markup",
      "Clean technical foundations for organic search discovery",
    ],
  },
  {
    id: "geo-optimization",
    title: "GEO Optimization",
    description: "Business visibility across AI-powered search platforms.",
    iconName: "Sparkles",
    highlights: [
      "Clear entity structure and machine-readable business schema",
      "Well-organized factual copy for generative search engines",
      "Consistent brand, service, and contact signals across web pages",
    ],
  },
  {
    id: "video-editing",
    title: "Video Editing",
    description: "Professional promotional and creative video editing.",
    iconName: "Film",
    highlights: [
      "Crisp promotional edits, brand reels, and product showcase cuts",
      "Cohesive pacing, typography overlays, and color treatment",
      "Delivery formatted for web hero banners and social platforms",
    ],
  },
  {
    id: "logo-design",
    title: "Logo Design",
    description: "Unique logos and brand identity designs.",
    iconName: "PenTool",
    highlights: [
      "Custom brand marks, monograms, and refined wordmarks",
      "Cohesive color systems and typography direction",
      "Scalable visual assets ready for digital and print use",
    ],
  },
  {
    id: "graphic-design",
    title: "Graphic Design",
    description: "Posters, promotional graphics and digital creatives.",
    iconName: "Layers",
    highlights: [
      "Campaign posters, digital banners, and brand collateral",
      "Consistent layout discipline aligned with your identity",
      "Print-ready and web-optimized creative deliverables",
    ],
  },
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: "sports-life-fitness-club",
    indexLabel: "Featured Project 01",
    title: "Sports Life Fitness Club",
    category: "Fitness & Gym Website",
    url: "https://sportlifefitnessclub.in/",
    featured: true,
    screenshot: "/images/portfolio/sports-life-fitness-club.png",
  },
  {
    id: "sri-mallanna-tools",
    indexLabel: "Featured Project 02",
    title: "Sri Mallanna Tools",
    category: "Industrial Tools & Business Website",
    url: "https://srimallannatools.com/",
    featured: true,
    screenshot: "/images/portfolio/sri-mallanna-tools.png",
  },
  {
    id: "nexgen-gaming-cafe",
    indexLabel: "03",
    title: "NexGen Gaming Cafe",
    category: "Gaming & Entertainment",
    url: "https://nexgengamingcafe.lovable.app",
    featured: false,
    screenshot: "/images/portfolio/nexgen-gaming-cafe.png",
  },
  {
    id: "saptagiri-furniture",
    indexLabel: "04",
    title: "Saptagiri Furniture",
    category: "Furniture & Retail",
    url: "https://saptagirifurniture.lovable.app/",
    featured: false,
    screenshot: "/images/portfolio/saptagiri-furniture.png",
  },
  {
    id: "suman-car-decors",
    indexLabel: "05",
    title: "Suman Car Decors",
    category: "Automotive & Car Accessories",
    url: "https://sumancardecors.lovable.app/",
    featured: false,
    screenshot: "/images/portfolio/suman-car-decors.png",
  },
  {
    id: "akshaya-shades-and-engineers",
    indexLabel: "06",
    title: "Akshaya Shades and Engineers",
    category: "Shades, Interiors & Engineering",
    url: "https://akshayashadesandengineers.vercel.app",
    featured: false,
    screenshot: "/images/portfolio/akshaya-shades-and-engineers.png",
  },
  {
    id: "heavenly-muscle-gym",
    indexLabel: "07",
    title: "Heavenly Muscle Gym",
    category: "Fitness & Gym",
    url: "https://heavenlymuscle-gym.lovable.app",
    featured: false,
    screenshot: "/images/portfolio/heavenly-muscle-gym.png",
  },
];

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    title: "Modern website development",
    detail:
      "Built on clean, current web engineering standards for fast, reliable performance.",
  },
  {
    title: "Creative design approach",
    detail:
      "Purposeful typography, balanced spacing, and refined visual systems tailored to each brand.",
  },
  {
    title: "Custom digital solutions",
    detail:
      "Every website, application, and brand creative is crafted around real business requirements.",
  },
  {
    title: "Responsive development",
    detail:
      "Carefully tested across desktop, tablet, and mobile viewports for consistent usability.",
  },
  {
    title: "Multiple services in one studio",
    detail:
      "Websites, 3D experiences, applications, SEO, GEO, video, and brand design under one roof.",
  },
  {
    title: "Business-focused digital experiences",
    detail:
      "Clear user journeys structured to represent your brand credibly and encourage enquiries.",
  },
];

export interface ExpertiseArea {
  title: string;
  description: string;
  capabilities: string[];
}

export interface IndustryItem {
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: "01",
    title: "Discovery",
    description:
      "Understand your business goals, target audience, and functional requirements.",
  },
  {
    step: "02",
    title: "Planning",
    description:
      "Structure the site architecture, user journeys, and technical roadmap.",
  },
  {
    step: "03",
    title: "Design",
    description:
      "Craft the visual identity, typography, and responsive interface layouts.",
  },
  {
    step: "04",
    title: "Development",
    description:
      "Engineer the website, interactive experiences, or custom application cleanly.",
  },
  {
    step: "05",
    title: "Testing",
    description:
      "Verify responsiveness, speed, forms, accessibility, and cross-browser polish.",
  },
  {
    step: "06",
    title: "Launch",
    description:
      "Deploy to production with SEO, GEO foundations, and ongoing support readiness.",
  },
];

export const EXPERTISE_AREAS: ExpertiseArea[] = [
  {
    title: "Web Engineering & Architecture",
    description:
      "Fast, maintainable business websites and custom web applications built with modern frameworks and clean code.",
    capabilities: [
      "Next.js, React & TypeScript",
      "Responsive UI & Tailwind CSS",
      "Custom APIs & Form Workflows",
    ],
  },
  {
    title: "Interactive 3D & E-Commerce",
    description:
      "Immersive 3D product experiences for client brands alongside structured online storefronts built for browsing.",
    capabilities: [
      "Client 3D Web Experiences",
      "Product Catalogs & Storefronts",
      "Smooth Motion Choreography",
    ],
  },
  {
    title: "Mobile & Interactive Games",
    description:
      "Cross-platform mobile applications and interactive browser gaming experiences tailored to user engagement.",
    capabilities: [
      "Mobile App Interfaces",
      "Interactive Game Mechanics",
      "Connected Web Backends",
    ],
  },
  {
    title: "SEO, GEO & Brand Creative",
    description:
      "Technical visibility for Google and AI-powered search platforms paired with cohesive brand design and video.",
    capabilities: [
      "Technical SEO & Schema Markup",
      "AI-Search (GEO) Clarity",
      "Logos, Posters & Video Editing",
    ],
  },
];

export const INDUSTRIES_SERVED: IndustryItem[] = [
  {
    title: "Gyms & Fitness Clubs",
    description:
      "High-energy websites for fitness centers, personal training studios, and bodybuilding gyms.",
  },
  {
    title: "Retail & Furniture Stores",
    description:
      "Product-focused showcases and e-commerce storefronts for showrooms and retail brands.",
  },
  {
    title: "Restaurants & Cafes",
    description:
      "Appetizing digital menus, location visibility, and enquiry-ready hospitality websites.",
  },
  {
    title: "Automotive & Car Accessories",
    description:
      "Service catalogs and brand-forward websites for car decor, detailing, and automotive dealers.",
  },
  {
    title: "Industrial & Engineering",
    description:
      "Credible B2B catalogs and specification-ready sites for tools, fabrication, and engineering firms.",
  },
  {
    title: "Startups & Local Businesses",
    description:
      "Custom websites, web applications, and brand identities built to help growing businesses stand out.",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "What types of websites and applications does MGG Web Studio build?",
    answer:
      "We build custom business websites, interactive 3D websites for clients, e-commerce storefronts, custom web applications, mobile applications, and interactive gaming experiences—alongside SEO, GEO, video editing, logo design, and graphic design.",
  },
  {
    question: "Can you update or redesign an existing business website?",
    answer:
      "Yes. Whether you need a complete modern redesign, faster performance, mobile responsiveness, or ongoing content and feature updates, we can refine or rebuild your digital presence cleanly.",
  },
  {
    question: "How do SEO and GEO Optimization help my business?",
    answer:
      "SEO Optimization improves your website's technical structure, metadata, speed, and clarity for Google search, while GEO Optimization structures your brand, services, and factual information so AI-powered search platforms can accurately discover and reference your business.",
  },
  {
    question: "Do I also get logo design, graphics, or promotional video editing?",
    answer:
      "Yes. MGG Web Studio handles both development and creative media in one place—including logo design, brand identity, posters, digital creatives, and promotional video editing.",
  },
  {
    question: "How do we start a project and review progress?",
    answer:
      "You can reach out through our contact form or chat directly on WhatsApp (+91 7981614690). We begin with Discovery and Planning to align on your requirements, then move through Design, Development, Testing, and Launch with clear milestones.",
  },
];
