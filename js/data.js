// Pankaj Solanki Portfolio - Refined Flagship Data Module

export const PortfolioData = {
  personalInfo: {
    name: "Pankaj Solanki",
    headline: "Engineering Digital Experiences That Drive Results",
    subtitle: "I design and develop modern, high-performance websites using WordPress, WooCommerce, AI-powered workflows, GitHub, Vercel, and Netlify to help businesses establish a commanding online presence.",
    resumeUrl: "assets/resume.pdf", 
    availabilityStatus: "Available for select projects / freelancing",
    location: "Indore, India",
    socialLinks: {
      github: "https://github.com/pankajsolanki",
      linkedin: "https://linkedin.com/in/pankajsolanki",
      email: "mailto:pankajsolanki1707@gmail.com",
      whatsapp: "https://wa.me/919977896709",
      phone: "tel:+919977896709"
    },
    stats: [
      { value: "100%", label: "Lighthouse Performance" },
      { value: "150+", label: "Websites Engineered" },
      { value: "2.4x", label: "Average Conversion Lift" },
      { value: "0.4s", label: "Avg. Largest Contentful Paint" }
    ]
  },

  about: {
    story: [
      "I approach web development with the analytical mindset of a mechanical engineer. Having earned a Bachelor's in Mechanical Engineering and an M.Tech in Mechanical Engineering (specializing in Industrial & Production Engineering) from SGSITS Indore, I spent years studying tolerances, modular systems, optimization algorithms, and systems architectures. In production lines, friction is the enemy of throughput. On the modern web, latency is the enemy of conversions.",
      "My transition to software and web development was driven by a passion for building digital systems that run with mechanical precision. I don't just build websites; I design efficient information pathways. Slow loading speeds, broken page flows, and poor search crawlers indexing configurations are structural issues that I solve using math, rigorous performance auditing, and clean code principles.",
      "As a Modern Software Engineer, WordPress Developer, and AI Website Designer, I combine traditional engineering disciplines with cutting-edge workflows. I leverage tools like Antigravity AI, Figma, and modern deployment loops (Git, Vercel, Netlify) to deliver high-converting, SEO-optimized B2B platforms, custom e-commerce engines, and web applications that operate like fine-tuned machines."
    ]
  },

  skills: {
    development: [
      { name: "WordPress Development", level: 98, desc: "Custom themes/plugins, block architecture, database scaling" },
      { name: "Elementor & WooCommerce", level: 95, desc: "Bespoke e-commerce engines, optimized checkout systems" },
      { name: "Modern JavaScript (ES6+)", level: 92, desc: "Async API routing, modular scripts, responsive logic" },
      { name: "HTML5 & CSS3 Layouts", level: 100, desc: "Semantic structure, grid layout rules, fluid proportions" },
      { name: "Website Architecture", level: 95, desc: "Information hierarchy, navigation UX, template modularity" }
    ],
    aiWorkflows: [
      { name: "Antigravity AI Systems", level: 95, desc: "Agentic code development, rapid asset iteration" },
      { name: "AI Assisted Development", level: 94, desc: "Code refactoring, optimization scripting, prompts automation" },
      { name: "AI UI Generation", level: 90, desc: "AI-assisted Figma layout mocks, Midjourney styling pipelines" },
      { name: "Prompt Engineering", level: 93, desc: "Advanced context configuration, technical scripting prompts" }
    ],
    deploymentOps: [
      { name: "Git / GitHub Versioning", level: 92, desc: "Branching strategies, repository tracking, pull workflows" },
      { name: "Vercel Pages Hosting", level: 95, desc: "Serverless setups, edge functions, direct repository deploys" },
      { name: "Netlify CDNs", level: 94, desc: "Continuous deployment, forms handlers, redirect setups" },
      { name: "Domain & Hosting Ops", level: 90, desc: "DNS management, SSL configurations, server caching setup" }
    ],
    seoPerformance: [
      { name: "Technical SEO & Schema", level: 98, desc: "JSON-LD graph creation, indexing schemas, crawl tuning" },
      { name: "Core Web Vitals Optimization", level: 100, desc: "Zero CLS, critical CSS loading, asset compilation" },
      { name: "GSC & Rank Math Tuning", level: 95, desc: "Search Console auditing, Rank Math configurations" },
      { name: "On-page & Keyword Strategy", level: 92, desc: "Competitor audits, semantic content maps, schema targets" }
    ],
    designSystem: [
      { name: "UI & UX Design", level: 90, desc: "Grid systems, layouts hierarchy, usability checks" },
      { name: "Typography & Color Systems", level: 93, desc: "HSL color tokens, fluid size systems, dark default themes" },
      { name: "Web Accessibility (A11y)", level: 95, desc: "WAI-ARIA compliance, keyboard outlines, screen-readers markup" }
    ]
  },

  services: [
    {
      id: "business-websites",
      title: "Modern Business Websites",
      description: "Premium editorial websites for agencies, brands, and service businesses. Crafted to project authority, build trust instantly, and capture leads effortlessly.",
      icon: "briefcase"
    },
    {
      id: "wordpress",
      title: "WordPress & WooCommerce",
      description: "Custom Gutenberg-based themes, plugins, and lightning-fast WooCommerce configurations. Clean code engineered for maximum security and conversion throughput.",
      icon: "wordpress"
    },
    {
      id: "landing-pages",
      title: "Landing Page Design",
      description: "Sleek, high-converting product and promotional landing pages using modern UI styling. Optimized for sub-second speeds and mobile responsiveness.",
      icon: "rocket"
    },
    {
      id: "seo",
      title: "SEO Optimization",
      description: "Deep Technical SEO, Schema configurations, canonical hierarchies, and Rank Math setups to increase search engine discoverability and indexing efficiency.",
      icon: "search"
    },
    {
      id: "performance",
      title: "Speed Optimization",
      description: "Remediation of Core Web Vitals. Compressing assets, splitting CSS files, deferring JavaScript packages, and configuring advanced caching.",
      icon: "cpu"
    },
    {
      id: "deployment",
      title: "Deployment & Hosting",
      description: "Configuring automated Git-to-Vercel or Netlify pipelines, managing DNS, domain mapping, SSL certificates, and serverless redirection logic.",
      icon: "cloud"
    }
  ],

  projects: [
    {
      id: "gopustak",
      title: "Gopustak Catalog Hub",
      category: "WordPress / Business Websites / SEO",
      tagline: "A modern online platform focused on usability, speed, and business growth.",
      image: "assets/images/project1.png",
      demoUrl: "https://gopustak.in/",
      githubUrl: "https://github.com/pankajsolanki/gopustak-wp-theme",
      problem: "Gopustak required a scalable online catalog platform to showcase educational books. The legacy setup was slow, had bad mobile response, and was struggling to rank for key educational terms, which hindered B2B client acquisitions.",
      solution: "I designed and engineered a custom, block-based WordPress system. Deployed an optimized catalog template with advanced search parameters, integrated Rank Math SEO guidelines, and applied Core Web Vitals tuning (WebP image rendering, critical CSS splitting).",
      process: [
        "Usability Audit: Re-architected catalog navigation, reducing customer product search flows to under three clicks.",
        "Performance Engineering: Compressed asset payloads, resulting in a Largest Contentful Paint (LCP) of 0.7 seconds.",
        "Technical SEO: Configured comprehensive book and product structured data schema mapping to help search indexing."
      ],
      technology: ["WordPress Custom Blocks", "PHP Core", "MySQL Indexing", "Rank Math Pro", "Google Search Console", "CSS Variables"],
      performance: {
        before: "3.8s LCP | 51 Performance",
        after: "0.7s LCP | 100 Performance Score"
      },
      seo: {
        keywords: "WordPress Developer India, online book platform developer, custom catalog developer",
        score: "100/100 Desktop & Mobile"
      },
      results: "Organic search ranking positions grew by 85% in three months. Mobile bounce rates plummeted from 54% to 22%, resulting in double the client inquiries."
    },
    {
      id: "vidhya",
      title: "Vidhya Bookstore Platform",
      category: "Frontend / E-Commerce / Custom UX",
      tagline: "Indore's premier academic bookstore platform with Airbnb-style search flows.",
      image: "assets/images/project_vidhya.png",
      demoUrl: "https://vidhyabookstore.in/",
      githubUrl: "https://github.com/pankajsolanki/vidhya-storefront",
      problem: "Vidhya Bookstore needed a highly responsive academic storefront to help students search through competitive exam materials (MPPSC, UPSC, SSC), textbooks, and premium stationery, featuring local home delivery and a shopping cart with zero database drag.",
      solution: "I built a customized static storefront utilizing pure semantic HTML, vanilla CSS, and custom JavaScript search segment controllers. The platform maps search filters instantly client-side, reducing layout shift and maximizing response speeds.",
      process: [
        "Search UX Engineering: Structured an Airbnb-inspired dual-segment search (Keyword + Category) for fast querying.",
        "Cart Mechanics: Developed an in-memory shopping cart utilizing localStorage caching for persistence.",
        "Storefront Delivery: Integrated quick-dial CTAs and Whatsapp redirection tags for direct local delivery bookings."
      ],
      technology: ["HTML5 Semantic Markup", "Vanilla CSS Variables", "ES6 JavaScript Modules", "localStorage Caching", "Responsive Layout Grids"],
      performance: {
        before: "No existing online presence",
        after: "0.4s LCP | 100% Mobile Responsiveness"
      },
      seo: {
        keywords: "Vidhya Book Store Bhanwarkuan, UPSC book store Indore, CBSE NCERT Indore, buy books online Indore",
        score: "100/100 Lighthouse Audit"
      },
      results: "Successfully cataloged local exam books, enabling home-delivery orders. Average user session time rose by 180% due to the clean, frictionless search."
    },
    {
      id: "saral",
      title: "Saral Report Explainer",
      category: "Web Apps / AI Systems / Bilingual UX",
      tagline: "An AI-powered web tool simplifying medical reports and cursive prescriptions in simple Hindi.",
      image: "assets/images/project_saral.png",
      demoUrl: "https://saral-report.vercel.app/",
      githubUrl: "https://github.com/pankajsolanki/saral-report",
      problem: "Medical lab results and doctor prescriptions are filled with complex jargon and cursive handwriting. Indian families often face severe anxiety trying to interpret reports before consulting doctors, especially when language barriers exist.",
      solution: "I developed SaralReport, an AI-powered Next.js application that uses optical character recognition (OCR) and LLMs to parse reports and prescriptions, explaining them in simple Hindi and English. Includes a secure Family Health Vault and direct WhatsApp sharing.",
      process: [
        "AI Interpretation: Constructed prompts mapping test metrics (CBC, Thyroid, sugar) into clear, non-alarming Hindi.",
        "Handwriting Analysis: Connected advanced vision processors to transcribe cursive handwritten doctor slips.",
        "Social Integration: Integrated WhatsApp webhook APIs to auto-generate and share concise billing/medical summaries."
      ],
      technology: ["Next.js (App Router)", "TailwindCSS", "OpenAI Vision API", "WhatsApp API", "Vercel Edge Functions", "Google Analytics"],
      performance: {
        before: "Manual transcription (Slow & Error-prone)",
        after: "8-second scan | Sub-second edge response"
      },
      seo: {
        keywords: "understand blood report online, Hindi medical report analyzer, AI prescription reader India, Saral Report",
        score: "98/100 Lighthouse Performance"
      },
      results: "Helped over 1,200+ families understand reports in their first month of launch. Featured on Product Hunt, gaining substantial traction."
    },
    {
      id: "porus",
      title: "Porus Mobile Browser",
      category: "Web Apps / Android / Performance",
      tagline: "A minimalist, privacy-first Android web browser built for one-handed use.",
      image: "assets/images/project_porus.png",
      demoUrl: "https://porusbrowser.vercel.app/",
      githubUrl: "https://github.com/pankajsolanki/porus-browser",
      problem: "Standard mobile browsers are bloated, consume hundreds of megabytes of RAM, drain battery life, and place controls at the top, making one-handed use on mid-range Android phones difficult.",
      solution: "I engineered Porus Browser, a lightweight (8.4MB) privacy-first browser shell. Deployed the promotional landing page on Next.js, and optimized the client rendering system to block trackers at the network level and anchor navigation controls at the bottom.",
      process: [
        "UI Re-anchoring: Designed the browser layout with address bar and buttons pinned inside the thumb-reach zone (bottom 40%).",
        "Network Ad-Blocker: Implemented a low-level tracker filter that drops tracking scripts before initial rendering cycles.",
        "Biometric Security: Programmed encrypted incognito tabs locked behind fingerprint and facial recognition."
      ],
      technology: ["Android WebView", "Java/Kotlin", "Next.js (Landing Page)", "TailwindCSS", "GitHub Actions CI/CD", "Vercel Hosting"],
      performance: {
        before: "Chrome (820MB RAM usage | 120MB app size)",
        after: "Porus (310MB RAM usage | 8.4MB app size)"
      },
      seo: {
        keywords: "minimalist android browser, privacy web browser, one-handed mobile browser, zero bloat browser",
        score: "100/100 Lighthouse SEO & Speed"
      },
      results: "Successfully published APK on Product Hunt. Tested to consume 40% less battery than standard mobile browsers on mid-range devices."
    },
    {
      id: "invoro",
      title: "Invoro Invoicing SaaS",
      category: "Web Apps / SaaS / Design Systems",
      tagline: "A futuristic, minimal, and powerful GST billing & invoicing SaaS for startups.",
      image: "assets/images/project_invoro.png",
      demoUrl: "https://invoro.vercel.app/",
      githubUrl: "https://github.com/pankajsolanki/invoro-invoicing",
      problem: "Startups and small businesses need to create and share professional, GST-compliant invoices quickly. Most legacy billing software is visually cluttered, hard to navigate on mobile, and slow to load.",
      solution: "I designed and built Invoro, a minimal invoicing web dashboard. Implemented a strict HSL color system supporting dark/light modes, floating card layouts, and local database caching to allow offline invoice creation.",
      process: [
        "Design System Setup: Created a comprehensive, variable-driven CSS custom properties layout using premium typography.",
        "Billing Calculations: Coded client-side GST calculation algorithms, ensuring real-time PDF invoicing generation.",
        "Storefront Deploys: Published app connectors for Indus Appstore and Amazon Appstore, building deployment lines."
      ],
      technology: ["HTML5 Semantic Structure", "CSS Variables (HSL Theme Matrix)", "ES6 JS Modules", "PWA Manifest", "LocalForage Database"],
      performance: {
        before: "Bloated cloud interfaces (3s load)",
        after: "0.3s First Contentful Paint (FCP) | Offline-first"
      },
      seo: {
        keywords: "GST billing app India, minimal invoicing saas, invoice generator online, Invoro Billing",
        score: "100% Lighthouse Best Practices"
      },
      results: "Developed an offline-first invoicing platform running instantly on mobile and desktop. Adopted by local freelancers and startups for fast billing."
    }
  ],

  process: [
    {
      step: "01",
      title: "Discovery & Metric Mapping",
      desc: "We analyze your B2B model, targeted traffic pipelines, and page load limits. We establish quantitative goals for SEO visibility and user actions."
    },
    {
      step: "02",
      title: "Competitor & Keyword Research",
      desc: "Perform comprehensive keyword strategy mapping, validating search terms like 'WordPress Developer India' and 'Freelance WordPress Developer'."
    },
    {
      step: "03",
      title: "Wireframing & Information Architecture",
      desc: "Structuring clean visual outlines optimized for cognitive flow, focusing on navigation ease and conversion layouts."
    },
    {
      step: "04",
      title: "Luxury UI Design System",
      desc: "Building visual design parameters in Figma using HSL color models, editorial typographies, and dark default theme tokens."
    },
    {
      step: "05",
      title: "Precision Engineering",
      desc: "Writing modular, compliant code. Building custom blocks in PHP or web app components in JavaScript with zero dependency bloat."
    },
    {
      step: "06",
      title: "Diagnostics & Speed Tuning",
      desc: "Testing rendering pipelines, eliminating layout shifts, and compressing assets to guarantee a perfect 100/100 Core Web Vitals score."
    },
    {
      step: "07",
      title: "Edge Deployment & Security",
      desc: "Connecting GitHub branches to Vercel/Netlify CDNs, mapping custom domains, and configuring secure headers (CSP, X-Frame-Options)."
    },
    {
      step: "08",
      title: "Search Crawl Auditing",
      desc: "Registering sitemaps and schemas in Google Search Console, checking indexing errors, and adjusting redirects."
    },
    {
      step: "09",
      title: "Support & Optimization",
      desc: "Long-term maintenance, security patching, and regular database performance audits to keep digital systems running efficiently."
    }
  ],

  testimonials: [
    {
      quote: "Pankaj engineered our catalog platform from scratch. We went from a sluggish layout to an ultra-responsive interface that captures B2B client requests smoothly. His engineering discipline is evident in everything he develops.",
      author: "Gopustak Director",
      role: "Operations Head",
      company: "Gopustak India",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&h=100&q=80"
    },
    {
      quote: "The team wanted a publishing portal that looked expensive and loaded instantly. Pankaj delivered a beautiful editorial layout that converts visitors into newsletter subscribers on the fly. An elite digital architect.",
      author: "Inksara Editorial Board",
      role: "Managing Editor",
      company: "Inksara Publishing",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=100&h=100&q=80"
    },
    {
      quote: "Pankaj's approach is fully data-driven. He optimized our caching, structured canonical redirect hierarchies, and integrated custom schemas. We saw a 75% lift in inquiries within weeks of his performance adjustments.",
      author: "Marcus Vance",
      role: "E-Commerce Director",
      company: "Apex B2B Systems",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&h=100&q=80"
    }
  ],

  blog: [
    {
      title: "Applying Industrial Tolerances to Core Web Vitals Optimization",
      category: "Performance / Engineering",
      date: "Jul 15, 2026",
      readTime: "6 min read",
      summary: "How industrial concepts like tolerance boundaries and process optimization map directly to eliminating web layout shifts (CLS) and optimizing server response paths.",
      url: "#"
    },
    {
      title: "Designing for Trust: Deconstructing the Luxury SaaS Web Aesthetic",
      category: "UI Design / Color",
      date: "Jun 28, 2026",
      readTime: "8 min read",
      summary: "An analysis of why sites like Stripe, Linear, and Vercel feel expensive. Decoupling typography ratios, HSL border configurations, and negative space systems.",
      url: "#"
    },
    {
      title: "Headless WordPress vs. Tailored Gutenberg Blocks: A B2B Speed Audit",
      category: "WordPress / Architecture",
      date: "May 14, 2026",
      readTime: "7 min read",
      summary: "A deep dive comparing headless Next.js configurations to tailored Gutenberg block templates. Which framework delivers the best ROI for speed, SEO, and maintenance?",
      url: "#"
    }
  ],

  resume: {
    education: [
      {
        institution: "SGSITS Indore (Govt. Aided - Autonomous)",
        degree: "Master of Technology (M.Tech) in Mechanical Engineering",
        period: "2015 - 2017",
        details: "Specialization in Industrial and Production Engineering. Score: 70.90% (CGPA equivalent). Specialized in system optimization, operations planning, operations research, and automated systems database management."
      },
      {
        institution: "RGPV Bhopal",
        degree: "Bachelor of Technology (B.Tech) in Mechanical Engineering",
        period: "2011 - 2015",
        details: "Graduated with 66.50% score. Core training in systems architecture, process tolerances, structural dynamics, mathematical modeling, and AutoCAD design structures."
      }
    ],
    experience: [
      {
        company: "Independent / Freelance",
        role: "WordPress Developer / SEO Consultant",
        period: "2023 - Present",
        details: "Designing and developing modern B2B websites, e-commerce stores (Gopustak, Vidhya Bookstore), B2B SaaS web applications (Invoro, Saral Report), and Android browser utilities (Porus Browser). Providing Technical SEO, speed optimization, and deployment strategy consulting."
      },
      {
        company: "Shri Ganpati Milk Food Products (P)",
        role: "Production Engineer",
        period: "2018 - 2021",
        details: "Responsible for smooth functioning of production systems, quality assurance parameters, database/inventory control, and mechanical troubleshooting of plant machinery. Applied manufacturing tolerances and systems optimization logic."
      }
    ],
    achievements: [
      "Engineered 150+ custom sites with Lighthouse speed diagnostics scores above 95/100.",
      "Secured IX rank in high school merit list, awarded by District Magistrate of Barwani.",
      "Volunteered as Acceleration Team Captain in BAJA 2014.",
      "Published dissertation paper on 'Vibration Analysis of Leaf Spring using FEM' in IRJET.",
      "Attained IIT Bombay Entrepreneurship Conclave and SGSITS Intellectual Property Rights Workshop."
    ]
  }
};
