export const siteConfig = {
  name: 'Bari Digital Private Limited',
  shortName: 'Bari Digital',
  tagline: 'Turning Ideas Into Digital Reality.',
  motto: 'Innovate. Develop. Grow.',
  trustLine: 'Your Vision. Our Technology. Shared Success.',
  headline: "Building Tomorrow's Digital Experiences, Today.",
  heroDescription:
    'We transform ambitious ideas into innovative digital solutions through technology, creativity and intelligent design.',
  description:
    'Bari Digital Private Limited builds premium websites, web applications, mobile experiences, and digital growth systems for clients across India, Ireland, the UK, Canada, and global markets.',
  email: import.meta.env.VITE_BUSINESS_EMAIL || 'bari.digitaltech@gmail.com',
  phone: import.meta.env.VITE_BUSINESS_PHONE || '+91 81004 52294',
  whatsapp: import.meta.env.VITE_WHATSAPP_NUMBER || '918100452294',
  address:
    import.meta.env.VITE_OFFICE_ADDRESS ||
    '1865, Rajdanga Main Road, Kolkata – 700 107, West Bengal',
  mapsEmbed:
    import.meta.env.VITE_MAPS_EMBED_URL ||
    'https://maps.google.com/maps?q=1865+Rajdanga+Main+Road+Kolkata+700107&t=&z=15&ie=UTF8&iwloc=&output=embed',
  social: {
    linkedin: import.meta.env.VITE_SOCIAL_LINKEDIN || '',
    twitter: import.meta.env.VITE_SOCIAL_TWITTER || '',
    instagram: import.meta.env.VITE_SOCIAL_INSTAGRAM || '',
    facebook: import.meta.env.VITE_SOCIAL_FACEBOOK || '',
    github: import.meta.env.VITE_SOCIAL_GITHUB || '',
  },
  copyrightYear: new Date().getFullYear(),
  showSampleTestimonials: import.meta.env.DEV === true,
  /** Official Calendly 30-minute consultation event */
  calendlyUrl:
    import.meta.env.VITE_CALENDLY_URL || 'https://calendly.com/bari-digitaltech/30min',
}

export const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Portfolio', href: '/work' },
  { label: 'Contact', href: '/contact' },
] as const

export const footerLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Portfolio', href: '/work' },
  { label: 'Contact', href: '/contact' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Careers', href: '/careers' },
] as const

export const processSteps = [
  {
    step: 1,
    title: 'Discovery',
    description: "Understand the client's goals and requirements.",
  },
  {
    step: 2,
    title: 'Planning',
    description: 'Prepare the strategy, technical architecture and project roadmap.',
  },
  {
    step: 3,
    title: 'Design & Development',
    description: 'Create and develop the solution with quality testing.',
  },
  {
    step: 4,
    title: 'Launch & Support',
    description: 'Deploy the product and provide agreed post-launch assistance.',
  },
]

export const whyChooseUs = [
  {
    title: 'Client-Focused Approach',
    description: 'Every solution is shaped around your business goals and users.',
  },
  {
    title: 'Modern Technology',
    description: 'Contemporary stacks, clean architecture, and future-ready delivery.',
  },
  {
    title: 'Creative Solutions',
    description: 'Design and engineering that feel distinctive, not template-driven.',
  },
  {
    title: 'Transparent Communication',
    description: 'Clear milestones, honest timelines, and open collaboration.',
  },
  {
    title: 'Quality-Driven Development',
    description: 'Performance, accessibility, and maintainability built into every release.',
  },
  {
    title: 'Long-Term Relationships',
    description: 'A partner who supports growth beyond the first launch.',
  },
]

export const coreValues = [
  { title: 'Innovation', description: 'We explore modern tools and thoughtful design to solve real problems.' },
  { title: 'Quality', description: 'Every deliverable is crafted with care, clarity, and craftsmanship.' },
  { title: 'Transparency', description: 'Honest timelines, clear communication, and no hidden surprises.' },
  { title: 'Client Satisfaction', description: 'Success is measured by outcomes that move your business forward.' },
  { title: 'Long-Term Partnerships', description: 'We build relationships that extend beyond a single project.' },
]

export const techStack = [
  { name: 'React', category: 'Frontend' },
  { name: 'Next.js', category: 'Frontend' },
  { name: 'Vite', category: 'Frontend' },
  { name: 'Tailwind CSS', category: 'Frontend' },
  { name: 'JavaScript', category: 'Language' },
  { name: 'TypeScript', category: 'Language' },
  { name: 'Python', category: 'Language' },
  { name: 'Node.js', category: 'Backend' },
  { name: 'Express.js', category: 'Backend' },
  { name: 'MongoDB', category: 'Database' },
  { name: 'PostgreSQL', category: 'Database' },
  { name: 'Firebase', category: 'Backend' },
  { name: 'React Native', category: 'Mobile' },
  { name: 'Flutter', category: 'Mobile' },
  { name: 'WordPress', category: 'CMS' },
  { name: 'AWS', category: 'Cloud' },
  { name: 'Docker', category: 'DevOps' },
  { name: 'Git', category: 'Workflow' },
  { name: 'Figma', category: 'UI/UX' },
  { name: 'OpenAI', category: 'AI' },
  { name: 'SEO', category: 'Growth' },
  { name: 'Analytics', category: 'Growth' },
]
