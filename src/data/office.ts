export type OfficePhoto = {
  id: string
  src: string
  webp: string
  title: string
  caption: string
}

export const officePhotos: OfficePhoto[] = [
  {
    id: 'ceo',
    src: '/office/ceo-cabin.jpg',
    webp: '/office/ceo-cabin.webp',
    title: 'CEO Cabin',
    caption: 'A premium branded cabin for leadership reviews, mentoring, and client conversations.',
  },
  {
    id: 'pods',
    src: '/office/workstations.jpg',
    webp: '/office/workstations.webp',
    title: 'Creative Pods',
    caption: 'Clean dual-desk setups built for design, content, and focused delivery.',
  },
  {
    id: 'workspace',
    src: '/office/workspace-main.jpg',
    webp: '/office/workspace-main.webp',
    title: 'Development Floor',
    caption: 'Multi-monitor engineering stations for building modern digital products.',
  },
  {
    id: 'conference',
    src: '/office/conference.jpg',
    webp: '/office/conference.webp',
    title: 'Strategy Room',
    caption: 'Our branded meeting room for planning sessions and stakeholder discussions.',
  },
]
