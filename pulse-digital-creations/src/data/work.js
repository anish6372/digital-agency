import { portfolioItems } from './portfolio'

const S = '/services/'
const DARK = '#1f1d1a'

// Work page sections, in the same order as the homepage services.
// Each item has `videoSrc` or `image`; `fit: 'contain'` keeps the whole frame visible on a `bg` card.
const sections = [
  {
    title: 'Reels Production',
    items: portfolioItems.map((p) => ({ ...p, id: `reel-${p.id}`, poster: 3 })),
  },
  {
    title: 'Branding & Logo Design',
    items: [
      { id: 'hoi-logo', title: 'House of Impressions', image: S + 'logo-house-of-impressions.webp', bg: '#1a1a1a', desc: 'Wordmark for a branding and design studio.' },
      { id: 'rasagola', title: 'RasaGola Express', image: S + 'logo-rasagola-express.webp', fit: 'contain', bg: '#000', pad: '8%', desc: 'Logo design for a sweets and snacks brand.' },
      { id: 'elara', title: 'Élara & Co.', image: S + 'logo-elara.webp', fit: 'contain', bg: DARK, pad: '12%', desc: 'Logo design for an interior design studio.' },
      { id: 'white-mantra', title: 'White Mantra', image: S + 'logo-white-mantra.webp', bg: '#fff', desc: 'Logo design for a wellness destination.' },
    ],
  },
  {
    title: 'Motion Graphics',
    items: [
      { id: 'motion-pulse', title: 'Pulse Digital Creations', videoSrc: S + 'motion-pulse.mp4', poster: 11, fit: 'contain', bg: '#dd491f', desc: 'Animated logo reveal for our own brand.' },
      { id: 'motion-cosmo', title: 'The Cosmo Experience', videoSrc: S + 'motion-cosmo-experience.mp4', fit: 'contain', bg: '#ebebeb', desc: 'Logo animation for an at-home luxury beauty brand.' },
      { id: 'motion-chai', title: 'Chai Theatre: Navratri', videoSrc: S + 'ad-chai-theatre.mp4', poster: 4, fit: 'contain', bg: '#6b101c', desc: 'Animated festive menu reel.' },
      { id: 'motion-rasagola', title: 'RasaGola Express: Navratri', videoSrc: S + 'motion-rasagola-express.mp4', fit: 'contain', bg: '#000', desc: 'Animated festive reel for a sweets and snacks brand.' },
    ],
  },
  {
    title: 'Digital Marketing',
    items: [
      { id: 'ad-chai', title: 'Chai Theatre Navratri Special', videoSrc: S + 'ad-chai-theatre.mp4', poster: 8, fit: 'contain', bg: '#6b101c', desc: 'Festive offer ad creative for social media.' },
    ],
  },
  {
    title: 'Product Photography',
    items: [
      { id: 'coffee', title: 'Coffee & Cookie', image: S + 'product-coffee.webp', desc: 'Styled product shot on a bed of coffee beans.' },
    ],
  },
  {
    title: 'Web Design',
    items: [
      { id: 'hoi', title: 'House of Impressions', videoSrc: S + 'web-house-of-impressions.mp4', desc: 'Website for a branding and design studio.' },
      { id: 'erp', title: 'PDC ERP', image: S + 'web-pdc-erp.webp', desc: 'Web app for HR, hiring, payroll and attendance.' },
    ],
  },
]

export const workSections = sections.map((s) => ({
  ...s,
  items: s.items.map((it) => ({ ...it, category: s.title })),
}))
