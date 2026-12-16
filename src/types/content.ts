export type ServiceSlug =
  | 'cnc-routing'
  | 'laser-engraving'
  | '3d-printing'
  | '3d-modeling'
  | 'custom-fabrication'

export interface Picture {
  src: string
  alt: string
  /** CSS object-position, for photos whose subject is off-centre. */
  focus?: string
}

export interface Service {
  id: string
  slug: ServiceSlug
  /** Value sent with a quote request. */
  name: string
  /** Name shown on the site. */
  title: string
  /** Display title broken into lines by hand. */
  lines: string[]
  shortDescription: string
  fullDescription: string
  /** How a job runs on this machine, in order. */
  steps: ProcessStep[]
  useCases: string[]
  materials: string[]
  capabilities: string[]
  hero: Picture
  gallery: Picture[]
}

export interface ProcessStep {
  title: string
  description: string
}

export interface CourseCategory {
  id: string
  title: string
  level: string
  description: string
  duration: string
  outcomes: string[]
}

export type ProjectKind = 'furniture' | 'signs' | 'badges' | 'printing' | 'gifts' | 'software'

export interface Project {
  slug: string
  title: string
  kind: ProjectKind
  /** One line for lists. */
  summary: string
  description: string
  process: string
  material?: string
  /** Only names that already appear publicly on the piece or the site. */
  madeFor?: string
  images: Picture[]
  services: (ServiceSlug | 'digital-solutions')[]
  /** Matching product line, when the piece can be ordered. */
  product?: string
  links?: { label: string; href: string }[]
}

export type ProductCategoryId =
  | 'clocks'
  | 'plaques'
  | 'signs'
  | 'pins'
  | 'keyrings'
  | '3d-prints'
  | 'school-furniture'

export interface ProductCategory {
  id: ProductCategoryId
  label: string
  description: string
}

export interface Product {
  id: string
  name: string
  category: ProductCategoryId
  description: string
  /** Public path to the product photo, e.g. "/products/clocks/mahogany-round.webp". */
  image?: string
  /** Further photos of the same product. */
  moreImages?: Picture[]
  tags: string[]
  options?: string[]
}

export interface Testimonial {
  id: string
  quote: string
  name: string
  role: string
  company: string
}
