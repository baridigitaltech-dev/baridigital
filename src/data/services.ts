export type Service = {
  slug: string
  title: string
  shortDescription: string
  description: string
  icon: string
  offerings: string[]
  technologies: string[]
  benefits: string[]
  process: string[]
  faqs: { q: string; a: string }[]
}

export const services: Service[] = [
  {
    slug: 'website-development',
    title: 'Website Development',
    shortDescription: 'Fast, conversion-focused websites that represent your brand with clarity and polish.',
    description:
      'We design and develop business websites, landing pages, and portfolio sites that load quickly, rank well, and convert visitors into clients.',
    icon: 'Globe',
    offerings: ['Business Websites', 'Landing Pages', 'Portfolio Websites', 'Corporate Sites'],
    technologies: ['React', 'Vite', 'WordPress', 'Tailwind CSS', 'Node.js'],
    benefits: ['Mobile-first responsive design', 'SEO-ready structure', 'Fast performance', 'Easy content updates'],
    process: ['Discovery', 'Wireframes & Design', 'Development', 'QA & Launch'],
    faqs: [
      { q: 'How long does a business website take?', a: 'Typical business websites take 2–6 weeks depending on scope, content readiness, and integrations.' },
      { q: 'Do you provide hosting support?', a: 'Yes. We can recommend and configure hosting, domains, SSL, and deployment pipelines.' },
    ],
  },
  {
    slug: 'web-application-development',
    title: 'Web Application Development',
    shortDescription: 'Scalable full-stack applications built with React, Node.js, and modern APIs.',
    description:
      'From dashboards to custom SaaS platforms, we build secure, maintainable web applications tailored to your workflows.',
    icon: 'Code2',
    offerings: ['React.js Apps', 'Node.js Backends', 'Express.js APIs', 'Full-Stack Applications'],
    technologies: ['React.js', 'Node.js', 'Express.js', 'PostgreSQL', 'JWT'],
    benefits: ['Custom workflows', 'Secure authentication', 'API-first architecture', 'Cloud-ready deployment'],
    process: ['Requirements', 'Architecture', 'Agile Development', 'Testing & Handover'],
    faqs: [
      { q: 'Can you migrate an existing app?', a: 'Yes. We audit the current stack and plan a phased migration with minimal downtime.' },
      { q: 'Do you build admin panels?', a: 'Absolutely — role-based dashboards and content management are a core offering.' },
    ],
  },
  {
    slug: 'mobile-app-development',
    title: 'Mobile Application Development',
    shortDescription: 'Android and cross-platform apps with polished UI/UX and reliable performance.',
    description:
      'We craft mobile experiences that feel native, intuitive, and ready for real-world usage across devices.',
    icon: 'Smartphone',
    offerings: ['Android Applications', 'Cross-Platform Applications', 'App UI/UX'],
    technologies: ['React Native', 'Flutter', 'Firebase', 'REST APIs'],
    benefits: ['Cross-platform reach', 'Consistent branding', 'Push notifications', 'App store readiness'],
    process: ['Product scoping', 'UI/UX design', 'Development', 'Store submission support'],
    faqs: [
      { q: 'Native or cross-platform?', a: 'We recommend based on budget, timeline, and feature complexity — often React Native or Flutter for speed.' },
    ],
  },
  {
    slug: 'ui-ux-design',
    title: 'UI/UX Design',
    shortDescription: 'Brand systems, interfaces, and creatives that look premium and communicate clearly.',
    description:
      'From product interfaces to logos and branding kits — we shape visual identity with purpose and usability.',
    icon: 'Palette',
    offerings: ['Website Design', 'Product UI', 'Logo Design', 'Design Systems'],
    technologies: ['Figma', 'Adobe Illustrator', 'Photoshop', 'Prototyping'],
    benefits: ['Strong brand presence', 'User-centered flows', 'Reusable design systems', 'Marketing-ready assets'],
    process: ['Brand discovery', 'Moodboards', 'Design iterations', 'Handoff'],
    faqs: [
      { q: 'Do you deliver source files?', a: 'Yes — editable source files and export-ready assets are included.' },
    ],
  },
  {
    slug: 'ecommerce-development',
    title: 'E-commerce Development',
    shortDescription: 'Online stores built for discovery, conversion, and operational clarity.',
    description:
      'We build e-commerce experiences with clean catalog browsing, cart/checkout flows, and admin-ready order management.',
    icon: 'ShoppingBag',
    offerings: ['Storefronts', 'Catalog Systems', 'Checkout Flows', 'Order Dashboards'],
    technologies: ['React', 'Node.js', 'Payment Integrations', 'Tailwind CSS'],
    benefits: ['Conversion-focused UX', 'Mobile shopping experience', 'Inventory-ready structure', 'Secure checkout foundations'],
    process: ['Catalog planning', 'UX design', 'Store development', 'Launch & training'],
    faqs: [
      { q: 'Can you integrate payments?', a: 'Yes — we can integrate common payment providers based on your market and compliance needs.' },
    ],
  },
  {
    slug: 'digital-marketing',
    title: 'Digital Marketing',
    shortDescription: 'Campaigns and content systems that attract and convert qualified leads.',
    description:
      'Grow visibility and pipeline with social marketing, paid campaigns, and content that compounds over time.',
    icon: 'Megaphone',
    offerings: ['Social Media Marketing', 'Google Ads', 'Content Marketing', 'Landing Optimization'],
    technologies: ['Google Analytics', 'Meta Ads', 'Google Ads', 'Search Console'],
    benefits: ['Qualified traffic', 'Measurable reporting', 'Brand awareness', 'Lead generation'],
    process: ['Audit', 'Strategy', 'Execution', 'Reporting & Optimization'],
    faqs: [
      { q: 'Do you manage ads continuously?', a: 'Yes, ongoing campaign management can be arranged based on your goals and budget.' },
    ],
  },
  {
    slug: 'seo-optimization',
    title: 'SEO Optimization',
    shortDescription: 'Technical and on-page SEO foundations that help the right audience find you.',
    description:
      'We improve discoverability through technical SEO, content structure, keyword alignment, and measurable reporting.',
    icon: 'Search',
    offerings: ['Technical SEO', 'On-page Optimization', 'Keyword Research', 'Performance Reporting'],
    technologies: ['Search Console', 'Analytics', 'Schema Markup', 'Core Web Vitals'],
    benefits: ['Better organic visibility', 'Stronger page structure', 'Sustainable traffic growth', 'Clear reporting'],
    process: ['Audit', 'Prioritized roadmap', 'Implementation', 'Monitor & iterate'],
    faqs: [
      { q: 'When will I see SEO results?', a: 'SEO is cumulative. Many projects see meaningful movement within 3–6 months depending on competition.' },
    ],
  },
  {
    slug: 'software-development',
    title: 'Software Development',
    shortDescription: 'Custom software, CRMs, and business systems designed around real workflows.',
    description:
      'Replace spreadsheets and fragmented tools with secure custom software that streamlines operations and reporting.',
    icon: 'Cpu',
    offerings: ['Custom Software', 'CRM Development', 'Internal Tools', 'Business Systems'],
    technologies: ['Node.js', 'PostgreSQL', 'React', 'Cloud Infrastructure'],
    benefits: ['Process automation', 'Centralized data', 'Role-based access', 'Custom reporting'],
    process: ['Process mapping', 'Solution design', 'Build & integrate', 'Train & support'],
    faqs: [
      { q: 'Can you integrate with existing tools?', a: 'Yes — APIs, webhooks, and third-party integrations are part of most custom builds.' },
    ],
  },
  {
    slug: 'business-automation',
    title: 'Business Automation',
    shortDescription: 'Practical automation that reduces manual work and improves response times.',
    description:
      'We help teams automate repetitive workflows — from enquiry routing and notifications to operational dashboards and AI-assisted processes.',
    icon: 'Bot',
    offerings: ['Workflow Automation', 'Chatbots', 'Lead Routing', 'AI-assisted Processes'],
    technologies: ['Node.js', 'APIs', 'Automation workflows', 'OpenAI APIs'],
    benefits: ['Less manual effort', 'Faster operations', 'Consistent processes', 'Scalable support'],
    process: ['Use-case discovery', 'Prototype', 'Integration', 'Monitor & improve'],
    faqs: [
      { q: 'Where should automation start?', a: 'We usually begin with high-volume repetitive tasks that create clear time or revenue impact.' },
    ],
  },
]
