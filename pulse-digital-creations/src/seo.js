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

export const getPageSeo = (path) => pages[path] || pages['/']
