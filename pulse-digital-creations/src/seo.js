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
}
for (const [slug, [title, description]] of Object.entries(serviceSeo)) {
  pages[`/services/${slug}`] = { title, description }
}

export const getPageSeo = (path) => pages[path] || pages['/']
