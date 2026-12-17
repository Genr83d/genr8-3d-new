/** Business facts used across the site. Change them here, once. */
export const business = {
  name: 'GENR8-3D',
  email: 'contact@genr83d.com',
  phone: '(876) 801-8972',
  phoneHref: 'tel:+18768018972',
  whatsapp: `https://wa.me/18768018972?text=${encodeURIComponent("Hi GENR8-3D, I found you on your website and I'd like to talk about a project.")}`,
  hours: 'Mon-Fri, 9:00 AM - 5:00 PM',
  closed: 'Closed on weekends',
  address: ['Pembrooke Commercial Complex', 'Lots 19 & 20 Fairfield', 'Montego Bay, St. James', 'Jamaica'],
} as const

export const links = {
  academy: 'https://next-gen-academy.genr83d.com/',
  showcase: 'https://showcase.genr83d.com/',
  solutions: 'https://solutions.genr83d.com/',
} as const

/** The workshop's Instagram account. */
export const instagram = { handle: '@genr8_3d', href: 'https://www.instagram.com/genr8_3d/' } as const

export const socials = [
  { label: 'WhatsApp', href: business.whatsapp },
  { label: 'Instagram', href: instagram.href },
  { label: 'Facebook', href: 'https://www.facebook.com/Genr8-3d-111518620711772' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/genr8-3d/' },
] as const

/** Opens WhatsApp with the subject already typed. */
export function whatsappAbout(subject: string): string {
  return `https://wa.me/18768018972?text=${encodeURIComponent(`Hi GENR8-3D, I'd like to ask about: ${subject}`)}`
}

/** Email with a subject line already filled in. */
export const emailHref = `mailto:${business.email}?subject=${encodeURIComponent('Project enquiry from genr83d.com')}`

/** Contact page link with the enquiry already started. */
export function quoteLink({ service, about }: { service?: string; about?: string } = {}): string {
  const params = new URLSearchParams()
  if (service) params.set('service', service)
  if (about) params.set('about', about)
  const query = params.toString()
  return query ? `/contact?${query}` : '/contact'
}
