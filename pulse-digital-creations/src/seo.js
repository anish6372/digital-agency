// Per-page SEO. Used at build time (scripts/prerender.js) to write each page's <head>,
// and in the browser (App.jsx) to update the tab title/description on navigation.
export const SITE_URL = 'https://www.pulsedigitalcreations.com'
export const SITE_NAME = 'Pulse Digital Creations'
export const OG_IMAGE = `${SITE_URL}/core-team.jpg`

export const pages = {
  '/': {
    title: 'Pulse Digital Creations | Digital Marketing & Creative Agency in Bengaluru',
    description:
      'Bengaluru digital agency for reels production, branding & logo design, motion graphics, digital marketing, product photography and web design.',
  },
  '/about': {
    title: 'About Us | Pulse Digital Creations, Bengaluru',
    description:
      'Meet Pulse Digital Creations: a Bengaluru creative agency crafting reels, brand identities and motion graphics that drive real business results.',
  },
  '/services': {
    title: 'Services: Reels, Branding, Motion Graphics & Web Design | Pulse Digital Creations',
    description:
      'Reels production, branding & logo design, motion graphics, digital marketing, product photography and web design for brands in Bengaluru and beyond.',
  },
  '/work': {
    title: 'Our Work & Case Studies | Pulse Digital Creations',
    description:
      'See our portfolio: brand reels, logo design, motion graphics, ad creatives, product photography and websites made for real clients.',
  },
  '/contact': {
    title: 'Contact Us | Start a Project with Pulse Digital Creations',
    description:
      'Start a project with Pulse Digital Creations. Call 9606030213 or visit us at HAL Old Airport Road, Bengaluru.',
  },
}

// One page per service, at /services/<slug>.
const serviceSeo = {
  'reels-production': ['Reels Production Agency in Bengaluru | Instagram Reels & Shorts | Pulse Digital Creations', 'Scroll-stopping Instagram Reels and YouTube Shorts for cafes, restaurants and brands in Bengaluru. Concept, shoot and edit, ready to post.'],
  'branding-logo-design': ['Branding & Logo Design Agency in Bengaluru | Pulse Digital Creations', 'Logo design, brand identity, colour and typography systems and brand guidelines for businesses in Bengaluru and across India.'],
  'motion-graphics': ['Motion Graphics & Animation Studio in Bengaluru | Pulse Digital Creations', 'Logo animations, animated promos, social media motion graphics and title sequences that bring your brand to life.'],
  'digital-marketing': ['Digital Marketing & Social Media Agency in Bengaluru | Pulse Digital Creations', 'Social media strategy, content planning, ad creatives and campaign management that grow reach and turn followers into customers.'],
  'product-photography': ['Product Photography in Bengaluru | E-commerce & Food Shoots | Pulse Digital Creations', 'Professional product, lifestyle, food and catalogue photography with e-commerce ready edits for Amazon, websites and social media.'],
  'web-design': ['Web Design & Development Company in Bengaluru | Pulse Digital Creations', 'Fast, responsive websites, landing pages and e-commerce stores designed to convert, with SEO basics built in.'],
  'ooh-advertising': ['OOH Advertising Agency in Bengaluru | Billboards & Hoardings | Pulse Digital Creations', 'Billboard, hoarding, transit and mall advertising creatives and campaign planning for brands in Bengaluru.'],
  'podcast-production': ['Podcast Production in Bengaluru | Video & Audio Podcasts | Pulse Digital Creations', 'End-to-end podcast production: format planning, multi-camera recording, editing, social clips and publishing.'],
  'performance-marketing': ['Performance Marketing Agency in Bengaluru | Meta & Google Ads | Pulse Digital Creations', 'Paid ad campaigns on Meta, Google and YouTube optimised for leads, sales and return on ad spend.'],
  'influencer-marketing': ['Influencer Marketing Agency in Bengaluru | Pulse Digital Creations', 'Creator sourcing, campaign management, UGC content and performance tracking for influencer campaigns.'],
  'brand-film-making': ['Brand Film Production in Bengaluru | Corporate & Ad Films | Pulse Digital Creations', 'Brand films, corporate videos and ad films with full production from script and shoot to edit and sound.'],
  'personal-branding': ['Personal Branding Agency in Bengaluru | Pulse Digital Creations', 'Personal branding for founders and professionals: positioning, reels, LinkedIn and Instagram growth.'],
  'application-development': ['Mobile & Web App Development Company in Bengaluru | Pulse Digital Creations', 'Custom Android, iOS and web applications with UI/UX design, development, launch and support.'],
  'erp-tools': ['Custom ERP Software Development in Bengaluru | Pulse Digital Creations', 'Custom ERP tools for inventory, billing, HR, payroll and reporting, built around your business processes.'],
}
for (const [slug, [title, description]] of Object.entries(serviceSeo)) {
  pages[`/services/${slug}`] = { title, description }
}

export const getPageSeo = (path) => pages[path] || pages['/']
