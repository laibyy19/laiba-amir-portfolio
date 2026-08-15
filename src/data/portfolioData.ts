import { ServiceItem, SkillCategory, ProjectData, ProcessStep, Benefit } from '../types';

export const PERSONAL_INFO = {
  name: "Laiba Amir",
  title: "AI-Assisted Web Developer",
  email: "laibaamir1825@gmail.com",
  status: "Available for international freelance projects",
  bioHeadline: "Modern Websites, Built for Growing Businesses.",
  bioSupporting: "I build responsive, conversion-focused websites with AI-assisted development, combining modern design, reliable functionality, and efficient development.",
  aboutText: [
    "I am a passionate web developer specializing in creating modern, responsive, and conversion-focused websites for businesses, entrepreneurs, and service providers worldwide.",
    "By incorporating AI-assisted development into my workflow, I bridge the gap between rapid development speed and high-standard code quality. This approach allows me to prototype faster, eliminate boilerplate delays, and focus deeply on what matters most: pristine UI layout, mobile responsiveness, and client business requirements.",
    "Whether you need a brand-new website built from the ground up or maintenance on an existing setup, I deliver reliable, accessible, and polished digital experiences that help your business grow online."
  ]
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    category: "Frontend Development",
    description: "Creating responsive, fast, and interactive user interfaces.",
    skills: [
      { name: "HTML", level: "Core", description: "Semantic markup, accessibility, SEO best practices" },
      { name: "CSS", level: "Core", description: "Flexbox, Grid, animations, responsive design" },
      { name: "JavaScript", level: "Core", description: "ES6+, DOM manipulation, asynchronous logic" },
      { name: "React", level: "Modern", description: "Component architecture, hooks, state management" }
    ]
  },
  {
    category: "Backend & Database",
    description: "Handling server-side functionality, APIs, and data storage.",
    skills: [
      { name: "PHP", level: "Core", description: "Server-side scripting, form handling, dynamic templates" },
      { name: "MySQL", level: "Core", description: "Relational database design, queries, data structure" }
    ]
  },
  {
    category: "CMS & E-Commerce",
    description: "Empowering businesses with manageable, scalable platforms.",
    skills: [
      { name: "WordPress", level: "CMS", description: "Custom theme customization, page builders, plugins" },
      { name: "WooCommerce", level: "E-Commerce", description: "Online store setup, catalog layout, checkout flow" }
    ]
  },
  {
    category: "Workflow & Tools",
    description: "Accelerating project delivery with modern developer tooling.",
    skills: [
      { name: "Git & GitHub", level: "Version Control", description: "Branching, source code collaboration, deployments" },
      { name: "AI-Assisted Development", level: "Core Methodology", description: "Accelerated scaffolding, intelligent debugging, rapid prototyping" }
    ]
  }
];

export const SERVICES: ServiceItem[] = [
  {
    id: "business-websites",
    title: "Business Websites",
    shortDesc: "Modern responsive websites for small businesses and service providers.",
    fullDesc: "Tailored multi-page or landing page websites designed to showcase your services, build brand credibility, and convert visitors into active leads.",
    iconName: "Briefcase",
    deliverables: [
      "Custom responsive layout for all devices",
      "Clear call-to-actions & lead generation forms",
      "Fast loading speeds & clean semantics",
      "Essential on-page SEO structure"
    ],
    bestFor: "Consultants, local businesses, agencies, and professional service providers."
  },
  {
    id: "restaurant-websites",
    title: "Restaurant Websites",
    shortDesc: "Modern restaurant websites with menus, galleries, reservations and contact features.",
    fullDesc: "Visually captivating web experiences crafted to showcase culinary offerings, highlight dining atmosphere, and streamline table bookings.",
    iconName: "UtensilsCrossed",
    deliverables: [
      "Interactive digital menus with categorization",
      "High-resolution photo & gallery layouts",
      "Frontend reservation booking flow",
      "Location, opening hours & quick contact integration"
    ],
    bestFor: "Fine-dining restaurants, cafes, bakeries, and food establishments."
  },
  {
    id: "ecommerce-websites",
    title: "E-commerce Websites",
    shortDesc: "Online stores with product catalogs, shopping carts, checkout flows and business-focused UX.",
    fullDesc: "Engaging digital storefronts built to present products cleanly, streamline navigation, and guide customers smoothly through the purchasing journey.",
    iconName: "ShoppingBag",
    deliverables: [
      "Product catalog with filtering and search",
      "Interactive cart & optimized checkout layout",
      "Mobile-optimized product showcases",
      "Trust elements, reviews & clear payment sections"
    ],
    bestFor: "Boutique retailers, digital product creators, and direct-to-consumer brands."
  },
  {
    id: "wordpress-websites",
    title: "WordPress Websites",
    shortDesc: "Professional WordPress websites for businesses, portfolios and online stores.",
    fullDesc: "Flexible, client-manageable WordPress solutions that allow you to update content, publish blog posts, and manage products without touching code.",
    iconName: "Globe",
    deliverables: [
      "Custom theme styling aligned with your brand",
      "WooCommerce store configuration if required",
      "Essential security and performance plugins",
      "Easy-to-use admin dashboard handover"
    ],
    bestFor: "Businesses requiring frequent content updates and simple self-management."
  },
  {
    id: "website-maintenance",
    title: "Website Maintenance",
    shortDesc: "Ongoing updates, content changes, bug fixes and improvements.",
    fullDesc: "Reliable technical support ensuring your website stays secure, fast, and up-to-date with your evolving business changes.",
    iconName: "Wrench",
    deliverables: [
      "Routine content and asset updates",
      "Cross-browser and mobile bug troubleshooting",
      "Performance and loading speed optimizations",
      "Technical audits & layout refinements"
    ],
    bestFor: "Business owners seeking peace of mind without hiring in-house technical staff."
  }
];

export const FEATURED_PROJECT: ProjectData = {
  id: "velora-restaurant",
  title: "Velora Restaurant",
  subtitle: "Fine Dining & Culinary Experience Website",
  description: "A premium fine-dining restaurant website designed with a sophisticated visual identity, responsive layouts, interactive menu sections, gallery experience, and a frontend reservation flow.",
  liveUrl: "https://velora-rest.netlify.app/",
  category: "Restaurant & Hospitality",
  tags: [
    "React",
    "TypeScript",
    "Responsive Design",
    "Modern UI",
    "Local Storage"
  ],
  features: [
    "Sophisticated luxury dining aesthetic tailored for hospitality",
    "Interactive categorized menu system with dynamic filtering",
    "Frontend table reservation flow with local storage persistence",
    "Rich visual gallery showcasing dining atmosphere and signature dishes",
    "100% fluid mobile responsiveness across all viewport sizes"
  ]
};

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Understand",
    description: "Understand the business, audience and website requirements.",
    deliverables: "Discovery notes, project scope alignment, functional requirements, and milestone timeline."
  },
  {
    number: "02",
    title: "Design",
    description: "Plan the structure, visual direction and user experience.",
    deliverables: "Wireframes, responsive visual layout, typographic hierarchy, and user journey flow."
  },
  {
    number: "03",
    title: "Build",
    description: "Develop and test the website using modern tools and AI-assisted development.",
    deliverables: "Clean semantic code, interactive components, responsive testing across mobile/tablet/desktop."
  },
  {
    number: "04",
    title: "Launch",
    description: "Deploy the website and provide the client with a ready-to-use solution.",
    deliverables: "Live deployment, cross-browser quality checks, final handover, and initial guidance."
  }
];

export const BENEFITS: Benefit[] = [
  {
    id: "responsive",
    title: "Modern Responsive Design",
    description: "Every page is designed to look crisp, clear, and perfectly proportioned on phones, tablets, laptops, and ultra-wide screens.",
    iconName: "Smartphone"
  },
  {
    id: "fast-dev",
    title: "Fast Development",
    description: "Leveraging AI-assisted development tools to speed up prototyping and scaffolding without cutting corners on code quality.",
    iconName: "Zap"
  },
  {
    id: "business-focused",
    title: "Business-Focused Solutions",
    description: "Built with conversions, customer clarity, and specific business objectives at the forefront of every design decision.",
    iconName: "Target"
  },
  {
    id: "clear-comm",
    title: "Clear Communication",
    description: "Regular updates, transparent progress reporting, and prompt responses so you always know where your project stands.",
    iconName: "MessageSquare"
  },
  {
    id: "mobile-first",
    title: "Mobile-First Thinking",
    description: "Ensuring your mobile visitors get an effortless, intuitive touch experience, since most web traffic starts on smartphones.",
    iconName: "CheckCircle2"
  },
  {
    id: "support",
    title: "Post-Launch Support",
    description: "Reliable assistance after go-live to handle questions, minor tweaks, and ensure smooth operational handover.",
    iconName: "LifeBuoy"
  }
];
