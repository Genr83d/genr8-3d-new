import { getCategoryLabel, getProduct } from './products'
import { getProject } from './projects'
import { getService } from './services'

export const SITE_URL = 'https://www.genr83d.com'

export type PageMeta = { title: string; description: string; image?: string }

const pages: Record<string, PageMeta> = {
  '/': {
    title: 'GENR8-3D | Fabrication, Design & Digital Solutions',
    description:
      'GENR8-3D provides CNC routing, 3D printing, laser engraving, 3D modeling, web development, hosting, and NEXT-GEN Academy training.',
    image: '/services/laser-engraving/laser-cut-acrylic-sheet.webp',
  },
  '/services': {
    title: 'Services: CNC, Laser, 3D Printing & CAD | GENR8-3D',
    description: 'CNC routing, laser cutting and engraving, 3D printing, CAD modelling, and custom fabrication from one workshop in Montego Bay, Jamaica.',
  },
  '/products': {
    title: 'Custom Products Made in Montego Bay | GENR8-3D',
    description: 'Personalised clocks, pins, badges, keyrings, signs, plaques, 3D prints, and furniture, made in our own workshop in Montego Bay, Jamaica.',
    image: '/products/clocks/one-love-jamaica-clock.webp',
  },
  '/our-work': {
    title: 'Our Work | GENR8-3D',
    description: 'Finished pieces from the GENR8-3D workshop: cabinets, carved beds, signs, school badges, printed mechanisms, and software.',
    image: '/products/other/cabinet-angle.webp',
  },
  '/gallery': {
    title: 'Photo Gallery | GENR8-3D',
    description: 'Photos of clocks, badges, keyrings, signs, 3D prints, and furniture made by GENR8-3D in Montego Bay, Jamaica.',
  },
  '/digital-solutions': {
    title: 'Digital Solutions: Software & Automation | GENR8-3D',
    description: 'Custom software, business automation, school management systems, and websites built by GENR8-3D in Montego Bay, Jamaica.',
    image: '/media/software/pipeline-dashboard-light.webp',
  },
  '/about': {
    title: 'About the Workshop | GENR8-3D',
    description: 'GENR8-3D is an engineering, fabrication, and software company working from its own production floor in Montego Bay, Jamaica.',
  },
  '/factory-tour': {
    title: '360° Factory Tour | GENR8-3D',
    description: 'Look around the GENR8-3D workshop in 360°: the CNC router, lathe, laser cutters, 3D printing room, and mezzanine.',
    image: '/factory-tour/preview.webp',
  },
  '/contact': {
    title: 'Request a Quote | GENR8-3D',
    description: 'Send GENR8-3D your project details for a quote, message us on WhatsApp, or arrange a visit to the workshop in Montego Bay.',
  },
  '/search': { title: 'Search | GENR8-3D', description: 'Search GENR8-3D services, products, and finished work.' },
}

const notFound: PageMeta = { title: 'Page not found | GENR8-3D', description: 'This page does not exist on the GENR8-3D website.' }

export function metaFor(pathname: string): PageMeta & { found: boolean } {
  const path = pathname.replace(/\/+$/, '') || '/'
  if (pages[path]) return { ...pages[path], found: true }
  const [, section, slug] = path.split('/')
  if (section === 'services') {
    const service = getService(slug)
    if (service) return { title: `${service.title} in Montego Bay, Jamaica | GENR8-3D`, description: service.fullDescription, image: service.hero.src, found: true }
  }
  if (section === 'products') {
    const product = getProduct(slug)
    if (product) return { title: `${product.name} | ${getCategoryLabel(product.category)} | GENR8-3D`, description: product.description, image: product.image, found: true }
  }
  if (section === 'our-work') {
    const project = getProject(slug)
    if (project) return { title: `${project.title} | Our Work | GENR8-3D`, description: project.description, image: project.images[0].src, found: true }
  }
  return { ...notFound, found: false }
}
