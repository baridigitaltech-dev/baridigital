import sharp from 'sharp'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const outDir = path.join(__dirname, '../public/projects')
fs.mkdirSync(outDir, { recursive: true })

const projects = [
  { slug: 'capital-immigrant-canada-cms', title: 'Immigration CMS', subtitle: 'Content and publishing', c1: '#0B1B3A', c2: '#00BCE4', c3: '#287BFF', icon: 'cms' },
  { slug: 'restrobook-menu-management', title: 'RestroBook', subtitle: 'Orders and menus', c1: '#1A1208', c2: '#D6A64F', c3: '#FF8A3D', icon: 'food' },
  { slug: 'capital-immigration-canada-crm', title: 'Admission CRM', subtitle: 'Leads to enrollment', c1: '#071820', c2: '#1A8F9F', c3: '#22D3EE', icon: 'crm' },
  { slug: 'medilynk-hospital-portal', title: 'MediLynk', subtitle: 'Hospital operations', c1: '#071418', c2: '#14B8A6', c3: '#5EEAD4', icon: 'health' },
  { slug: 'shopnova-ecommerce', title: 'ShopNova', subtitle: 'Commerce storefront', c1: '#1A1408', c2: '#F59E0B', c3: '#FBBF24', icon: 'shop' },
  { slug: 'edusphere-learning-app', title: 'EduSphere', subtitle: 'Mobile learning', c1: '#0A1024', c2: '#3B6EF5', c3: '#818CF8', icon: 'edu' },
  { slug: 'realtyvista-property-platform', title: 'RealtyVista', subtitle: 'Property discovery', c1: '#0B1220', c2: '#64748B', c3: '#94A3B8', icon: 'home' },
  { slug: 'brandforge-ui-system', title: 'BrandForge', subtitle: 'Design system', c1: '#1A1020', c2: '#965BFF', c3: '#D6A64F', icon: 'design' },
  { slug: 'growthpulse-seo-campaign', title: 'GrowthPulse', subtitle: 'SEO and growth', c1: '#061018', c2: '#00BCE4', c3: '#34D399', icon: 'chart' },
  { slug: 'fleettrack-ops-dashboard', title: 'FleetTrack', subtitle: 'Ops dashboard', c1: '#0A1220', c2: '#287BFF', c3: '#22D3EE', icon: 'fleet' },
]

function iconSvg(type, color) {
  const common = `fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"`
  switch (type) {
    case 'cms':
      return `<rect x="8" y="6" width="24" height="28" rx="3" ${common}/><path d="M14 14h12M14 20h12M14 26h8" ${common}/>`
    case 'food':
      return `<path d="M12 8c0 8 4 12 4 20M20 8c0 8-4 12-4 20M28 10v18M10 36h20" ${common}/>`
    case 'crm':
      return `<circle cx="16" cy="14" r="5" ${common}/><path d="M8 34c0-6 4-10 8-10s8 4 8 10M28 16h8M32 12v8" ${common}/>`
    case 'health':
      return `<path d="M20 8v24M8 20h24" ${common}/><rect x="8" y="8" width="24" height="24" rx="6" ${common}/>`
    case 'shop':
      return `<path d="M8 12h24l-2 18H10L8 12z" ${common}/><path d="M14 12V10a6 6 0 0112 0v2" ${common}/>`
    case 'edu':
      return `<path d="M6 18l14-8 14 8-14 8-14-8z" ${common}/><path d="M12 21v8c4 3 12 3 16 0v-8" ${common}/>`
    case 'home':
      return `<path d="M6 20L20 8l14 12v14H6V20z" ${common}/><path d="M16 42V28h8v14" ${common}/>`
    case 'design':
      return `<circle cx="20" cy="20" r="10" ${common}/><circle cx="20" cy="20" r="3" fill="${color}"/>`
    case 'chart':
      return `<path d="M8 32V16M18 32V10M28 32V20M36 32V14" ${common}/>`
    case 'fleet':
      return `<rect x="6" y="18" width="28" height="12" rx="2" ${common}/><circle cx="14" cy="32" r="3" ${common}/><circle cx="30" cy="32" r="3" ${common}/><path d="M10 18l4-8h12l4 8" ${common}/>`
    default:
      return ''
  }
}

function cardSvg(p) {
  return `<svg width="960" height="540" viewBox="0 0 960 540" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${p.c1}"/>
      <stop offset="55%" stop-color="#0D1426"/>
      <stop offset="100%" stop-color="${p.c2}" stop-opacity="0.55"/>
    </linearGradient>
    <linearGradient id="glow" x1="0.2" y1="0" x2="0.9" y2="1">
      <stop offset="0%" stop-color="${p.c2}" stop-opacity="0.45"/>
      <stop offset="100%" stop-color="${p.c3}" stop-opacity="0.1"/>
    </linearGradient>
    <linearGradient id="panel" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.04"/>
    </linearGradient>
  </defs>
  <rect width="960" height="540" fill="url(#bg)"/>
  <circle cx="780" cy="90" r="180" fill="url(#glow)"/>
  <circle cx="120" cy="460" r="140" fill="${p.c3}" fill-opacity="0.12"/>
  <rect x="70" y="70" width="820" height="400" rx="22" fill="url(#panel)" stroke="rgba(255,255,255,0.16)"/>
  <circle cx="100" cy="98" r="6" fill="#FF5F57"/>
  <circle cx="122" cy="98" r="6" fill="#FEBC2E"/>
  <circle cx="144" cy="98" r="6" fill="#28C840"/>
  <rect x="180" y="88" width="280" height="18" rx="9" fill="rgba(255,255,255,0.08)"/>
  <rect x="90" y="126" width="160" height="320" rx="14" fill="rgba(7,11,24,0.45)"/>
  <rect x="108" y="150" width="124" height="14" rx="7" fill="${p.c2}" fill-opacity="0.85"/>
  <rect x="108" y="180" width="100" height="10" rx="5" fill="rgba(255,255,255,0.18)"/>
  <rect x="108" y="204" width="112" height="10" rx="5" fill="rgba(255,255,255,0.12)"/>
  <rect x="108" y="228" width="92" height="10" rx="5" fill="rgba(255,255,255,0.12)"/>
  <rect x="108" y="252" width="108" height="10" rx="5" fill="rgba(255,255,255,0.12)"/>
  <rect x="270" y="126" width="280" height="120" rx="16" fill="rgba(7,11,24,0.4)" stroke="rgba(255,255,255,0.08)"/>
  <rect x="290" y="148" width="120" height="12" rx="6" fill="rgba(255,255,255,0.22)"/>
  <rect x="290" y="176" width="200" height="8" rx="4" fill="rgba(255,255,255,0.12)"/>
  <rect x="290" y="196" width="160" height="8" rx="4" fill="rgba(255,255,255,0.1)"/>
  <rect x="290" y="216" width="90" height="16" rx="8" fill="${p.c2}" fill-opacity="0.7"/>
  <rect x="570" y="126" width="290" height="120" rx="16" fill="rgba(7,11,24,0.4)" stroke="rgba(255,255,255,0.08)"/>
  <rect x="590" y="150" width="40" height="70" rx="6" fill="${p.c2}" fill-opacity="0.35"/>
  <rect x="642" y="170" width="40" height="50" rx="6" fill="${p.c3}" fill-opacity="0.45"/>
  <rect x="694" y="140" width="40" height="80" rx="6" fill="${p.c2}" fill-opacity="0.55"/>
  <rect x="746" y="160" width="40" height="60" rx="6" fill="${p.c3}" fill-opacity="0.35"/>
  <rect x="798" y="148" width="40" height="72" rx="6" fill="${p.c2}" fill-opacity="0.4"/>
  <rect x="270" y="266" width="590" height="180" rx="16" fill="rgba(7,11,24,0.4)" stroke="rgba(255,255,255,0.08)"/>
  <rect x="290" y="290" width="180" height="12" rx="6" fill="rgba(255,255,255,0.2)"/>
  <rect x="290" y="320" width="550" height="10" rx="5" fill="rgba(255,255,255,0.08)"/>
  <rect x="290" y="344" width="520" height="10" rx="5" fill="rgba(255,255,255,0.08)"/>
  <rect x="290" y="368" width="480" height="10" rx="5" fill="rgba(255,255,255,0.08)"/>
  <rect x="290" y="392" width="400" height="10" rx="5" fill="rgba(255,255,255,0.08)"/>
  <rect x="290" y="416" width="300" height="14" rx="7" fill="${p.c3}" fill-opacity="0.35"/>
  <g transform="translate(820 360)">
    <circle cx="20" cy="20" r="28" fill="${p.c1}" stroke="${p.c2}" stroke-opacity="0.6"/>
    ${iconSvg(p.icon, p.c3)}
  </g>
  <text x="90" y="510" fill="white" font-family="Arial, Helvetica, sans-serif" font-size="28" font-weight="700">${p.title}</text>
  <text x="90" y="532" fill="${p.c3}" font-family="Arial, Helvetica, sans-serif" font-size="16">${p.subtitle}</text>
</svg>`
}

for (const p of projects) {
  const svg = Buffer.from(cardSvg(p))
  await sharp(svg).png().toFile(path.join(outDir, `${p.slug}.png`))
  await sharp(svg).resize(960, 540).webp({ quality: 82 }).toFile(path.join(outDir, `${p.slug}.webp`))
  console.log('wrote', p.slug)
}

console.log('done')
