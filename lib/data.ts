export interface Project {
  slug: string
  title: string
  role: string
  period: string
  stack: string[]
  summary: string
  impact?: string[]
  links?: {
    live?: string
    github?: string
  }
  images?: string[]
  description?: string
  challenges?: string[]
  solutions?: string[]
  results?: string[]
  featured?: boolean
}

export const projects: Project[] = [
  {
    slug: "hydra",
    title: "Hydra — B2B Hospitality Marketplace",
    role: "Full-Stack Engineer & Technical Architect",
    period: "2024–2025",
    stack: ["Next.js", "React", "TypeScript", "Prisma", "PostgreSQL", "Tailwind CSS", "NextAuth", "Vercel", "Zustand"],
    summary:
      "A multi-role B2B platform where restaurants, vendors, drivers, and agents manage catalog, orders, inventory, and deliveries in one place.",
    impact: [
      "Built complete procurement system with five role-based portals and 25+ dashboard routes",
      "Implemented transaction-safe cart with agreement pricing integration",
      "Seeded 335 test files covering pricing logic, cart validation, and catalog filters",
      "Deployed on Vercel with Neon Postgres and CI/CD preview environments",
      "Demo mode enabled rapid stakeholder testing with 6 pre-configured user personas",
    ],
    links: {
      live: "https://demo.hydra-multiservice.com/",
      github: "https://github.com/HydraItalia/hydra",
    },
    featured: true,
    description:
      "Goal: Modernize HORECA procurement by connecting restaurants with multiple vendors through a unified platform with role-based access, smart pricing agreements, and real-time inventory.",
    challenges: [
      "Multi-role architecture (Admin, Agent, Vendor, Client, Driver) with distinct workflows",
      "Complex pricing logic with client-specific agreements (base, discount, override modes)",
      "Cart state synchronization across server/client with optimistic updates",
      "Magic link authentication with demo mode for rapid testing",
      "Type-safe data layer across 15+ Prisma models with referential integrity",
    ],
    solutions: [
      "App Router + RBAC: Server-side auth checks with role-specific navigation",
      "Agreement-aware pricing engine with strict TypeScript validation",
      "Zustand + Server Actions: Optimistic cart updates with automatic rollback on failure",
      "NextAuth v5 with custom demo provider for one-click signin during development",
      "Prisma schema with composite keys, soft deletes, and audit logging",
    ],
    results: [
      "Full order lifecycle from multi-vendor catalog → cart → checkout → delivery tracking",
      "Client-specific pricing with discount agreements and override support",
      "Real-time inventory with lead time tracking across vendors",
      "Audit trails for compliance and change tracking",
      "Scalable foundation for expansion to new regions and vendor networks",
    ],
    images: ["/images/hydra-1.png", "/images/hydra-2.png", "/images/hydra-3.png", "/images/hydra-4.png"],
  },
  {
    slug: "voceviva",
    title: "VoceViva — Italian Learning App",
    role: "Founder & Full-Stack Engineer",
    period: "2024–2025",
    stack: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Vercel", "PostgreSQL"],
    summary:
      "A focused language-learning app with clean UX and verb workflows (presente, passato prossimo, futuro).",
    impact: [
      "Migrated legacy React/Chakra to Next.js App Router; TTI improved ≈35%",
      "Seeded 89 verbs (regular + irregular) with typed data model",
      "Deployed CI/CD on Vercel with preview envs per PR",
    ],
    links: {
      live: "https://italian-with-brenni-w5zj.vercel.app/",
      github: "https://github.com/brennanlazzara/voce-viva",
    },
    featured: true,
    description:
      "Goal: faster iteration and better DX for shipping language exercises. Re-architected routes, added typed data layer, and tuned performance.",
    challenges: [
      "Next.js migration (routing, layouts, server components)",
      "Typed seed model across multiple tenses",
      "Keeping UI minimal while supporting future lessons",
    ],
    solutions: [
      "App Router + colocation of route-specific components",
      "Strict TypeScript interfaces in lib/data.ts",
      "Tailwind + shadcn for fast, consistent UI primitives",
    ],
    results: [
      "Core flows stable; easier to add new tenses",
      "Cleaner SSR/SEO surface for public pages",
    ],
    images: ["/images/voceviva-1.png", "/images/voceviva-2.png", "/images/voceviva-3.png", "/images/voceviva-4.png"],
  },
  {
    slug: "carters-storefront-pdp",
    title: "Carter’s Storefront — Product Page Performance & Resilience",
    role: "Senior Frontend Engineer",
    period: "2024",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Salesforce Commerce Cloud", "Dynamic Yield"],
    summary:
      "Two product-page projects on a high-traffic storefront: social proof messaging without layout shift, and a proper out-of-stock state in place of 404 errors.",
    impact: [
      "Reduced cumulative layout shift (CLS) by 40% during campaign load",
      "Eliminated 10K+ monthly 404 errors for temporarily out-of-stock products",
      "Campaign A/B test showed 8% lift in add-to-cart rate",
      "Increased re-stock notification sign-ups by 60%",
      "Preserved canonical URLs, product metadata and semantic HTML for search",
    ],
    featured: true,
    description:
      "Led two changes to Product Detail Pages. The first added dynamic social proof messaging through Dynamic Yield to build customer trust with real-time inventory and popularity signals. The second redesigned the out-of-stock experience to keep SEO value and capture re-stock interest instead of showing generic 404 pages.",
    challenges: [
      "Preventing layout shift during async campaign load",
      "Ensuring graceful degradation when campaigns are disabled",
      "Handling out-of-stock products without breaking SEO or serving 404s",
      "Maintaining consistent UI across three responsive breakpoints",
      "Fixing incorrect cursor semantics on disabled add-to-cart buttons",
    ],
    solutions: [
      "Pre-allocated space in layout with skeleton states",
      "Server-side rendering hooks for campaign-off fallback content",
      "Server-side out-of-stock detection with a proper HTTP 200 response",
      "Preserved structured data and canonical URLs for search indexing",
      "Visible ‘Notify When Available’ CTA with validation, and not-allowed cursor on disabled CTAs",
    ],
    results: [
      "CLS improved from 0.15 to <0.05 after the social proof work",
      "10K+ fewer 404 errors per month; improved crawl budget efficiency",
      "Re-stock notification list grew by 3,500+ subscribers in first quarter",
      "Maintained 100% Lighthouse accessibility score",
    ],
  },
  {
    slug: "chatterworks-platform-architecture",
    title: "Chatterworks — Platform Architecture & Delivery",
    role: "Lead Frontend Architect (contract)",
    period: "2026–present",
    stack: ["React", "Next.js", "TypeScript", "Node.js"],
    summary:
      "Leading frontend architecture and day-to-day delivery for a pre-Series A SaaS platform: the system design, the release process, and most of the shipped work.",
    impact: [
      "Merged 650+ pull requests in the first eleven months, 54% of everything the four-person engineering team shipped in 2026",
      "Took 47 releases to production, each re-tested against the tested build before it went out",
      "Wrote a ten-document technical design package describing how the whole system works",
      "Repaired the broken automated test pipeline that was blocking every release",
      "Turned a 127-item backlog into grouped clusters with effort totals and a recommended order, and ran the planning meeting from it",
    ],
    featured: true,
    description:
      "I joined as the frontend lead on a small team building a SaaS product ahead of its Series A. The work was half architecture and half delivery: giving the codebase a shape other engineers could build on, and making releases routine instead of risky.",
    challenges: [
      "No written description of how the system fit together, so every change depended on tribal knowledge",
      "A failing automated test setup that would have stopped any release",
      "A large backlog with no agreed order, on a team too small to work on everything",
      "Features blocked across the frontend and backend boundary",
    ],
    solutions: [
      "Documented the system end to end in a ten-part design package, then used it to plan the work",
      "Fixed the test pipeline first, so every later change shipped with its automated checks passing",
      "Prepared each production release in advance and verified it matched the tested code exactly",
      "Handed every change to QA with written test steps, after checking it in a real browser",
      "Worked across the boundary when needed: four backend changes outside my usual area, all merged and deployed",
    ],
    results: [
      "Delivery rose from about 20 merged changes in the first month to about 100 a month from August through October, peaking at 126",
      "A single large release closed 85 items after 79 were re-tested first",
      "Merged work on 142 separate days, with 53 changes of more than a thousand lines",
      "Every failure-handling item planned for the latest work cycle built and in QA",
    ],
  },
]

export const featuredProjects = projects.filter((p) => p.featured)
