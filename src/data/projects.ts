import type { Project, ProjectKind } from '../types/content'

export const projectKinds: { id: ProjectKind; label: string }[] = [
  { id: 'furniture', label: 'Furniture' },
  { id: 'signs', label: 'Signs' },
  { id: 'badges', label: 'Pins & badges' },
  { id: 'printing', label: '3D printing' },
  { id: 'gifts', label: 'Clocks & gifts' },
  { id: 'software', label: 'Software' },
]

/**
 * Finished work, photographed. Keep every field to what is known about the piece:
 * leave `material` or `madeFor` out when it has not been confirmed.
 */
export const projects: Project[] = [
  {
    slug: 'twelve-drawer-cabinet',
    title: 'Twelve-Drawer Cabinet',
    kind: 'furniture',
    summary: 'Twelve engraved drawers, one value on each.',
    description:
      'A rolling drawer unit. Every drawer front is engraved with the GENR8 mark and a single word: Peace, Integrity, Kindness, Honesty, and on through to Loyalty. The whole unit stands on casters.',
    process: 'Fabrication, engraving',
    material: 'Wood',
    images: [
      { src: '/products/other/cabinet-angle.webp', alt: 'Angled view of a wooden twelve-drawer cabinet with engraved values' },
      { src: '/products/other/cabinet-front.webp', alt: 'Front view of the cabinet showing all twelve engraved drawer fronts' },
    ],
    services: ['custom-fabrication', 'laser-engraving'],
  },
  {
    slug: 'carved-cedar-bed',
    title: 'Carved Cedar Bed',
    kind: 'furniture',
    summary: 'A four-post bed in Jamaican cedar.',
    description:
      'A four-post frame with an engraved headboard, footboard, and side panels. The tree motif repeats on each panel, and the footboard carries the line "Love conquers all".',
    process: 'Fabrication, engraving',
    material: 'Jamaican cedar',
    images: [
      { src: '/products/furniture/cedar-bed-angle.webp', alt: 'Angled view of a carved Jamaican cedar bed frame' },
      { src: '/products/furniture/cedar-bed-front.webp', alt: 'Front view of the carved cedar bed frame' },
    ],
    services: ['custom-fabrication', 'laser-engraving'],
    product: 'furniture-cedar-bed',
  },
  {
    slug: 'hungry-herbie-sign',
    title: 'Hungry Herbie',
    kind: 'signs',
    summary: 'A round canteen sign with raised lettering.',
    description:
      'A layered round sign for a school canteen. The ring, the lettering, and the character in the middle are separate pieces fixed to the face, so the lettering stands clear of the background.',
    process: 'Routing, assembly',
    material: 'Layered wood',
    madeFor: 'Hungry Herbie canteen, H.M.T.H.S.',
    images: [{ src: '/products/signs/hungry-herbie-canteen-sign.webp', alt: 'Round layered wooden Hungry Herbie canteen sign on the workshop table' }],
    services: ['cnc-routing', 'custom-fabrication'],
    product: 'sign-round-logo',
  },
  {
    slug: 'prefect-badges',
    title: 'Prefect Badges',
    kind: 'badges',
    summary: 'A full prefect body, badged in one run.',
    description:
      'Name-bar badges with the school crest at one end, made as a matched batch so the last badge out of the box looks the same as the first.',
    process: 'Printing, laser cutting',
    material: 'Acrylic',
    madeFor: 'John Rollins Success',
    images: [{ src: '/products/pins/prefect-badges.webp', alt: 'John Rollins Success prefect badges lined up in rows' }],
    services: ['laser-engraving'],
    product: 'pin-prefect-badge',
  },
  {
    slug: 'printed-rc-truck',
    title: 'Printed RC Truck',
    kind: 'printing',
    summary: 'Body, cage, bumpers, and interior, all printed.',
    description:
      'A scale truck body printed as a complete build and fitted to an off-road RC chassis. The roll cage, bumpers, and interior are printed too, ready for paint.',
    process: 'CAD, 3D printing',
    images: [
      { src: '/services/3d-printing/3d-printed-rc-truck.webp', alt: '3D-printed RC truck body mounted on an off-road chassis' },
      { src: '/products/3d-prints/rc-body-chassis.webp', alt: 'Printed RC truck body and cage seen from the front' },
    ],
    services: ['3d-printing', '3d-modeling'],
    product: 'print-rc-body-chassis',
  },
  {
    slug: 'one-love-clock',
    title: 'One Love Clock',
    kind: 'gifts',
    summary: 'A hardwood clock with the island under a resin dome.',
    description:
      'A wall clock from our GEN-TIME line. The Jamaica map sits under a glossy resin dome, and the engraved numerals are painted by hand in green and black.',
    process: 'Routing, engraving, resin doming',
    material: 'Hardwood, resin',
    images: [{ src: '/products/clocks/one-love-jamaica-clock.webp', alt: 'One Love Jamaica hardwood clock with a resin-domed centre' }],
    services: ['cnc-routing', 'laser-engraving'],
    product: 'clock-one-love',
  },
  {
    slug: 'miniature-lathe',
    title: 'Miniature Lathe',
    kind: 'printing',
    summary: 'A working lathe you can hold in two hands.',
    description:
      'A scale lathe built entirely from printed parts, with a carriage, tailstock, and tool post that move. It was made as a demonstration piece and classroom teaching aid.',
    process: 'CAD, 3D printing',
    images: [{ src: '/products/3d-prints/working-miniature-lathe.webp', alt: 'Working miniature lathe built from printed parts' }],
    services: ['3d-printing', '3d-modeling'],
    product: 'print-miniature-lathe',
  },
  {
    slug: 'engraved-family-boards',
    title: 'Engraved Family Boards',
    kind: 'gifts',
    summary: 'Thank-you gifts in solid wood.',
    description:
      'A set of wooden serving boards, each engraved with a family name, a message of thanks, and the Jamaica artwork.',
    process: 'Laser engraving',
    material: 'Wood',
    images: [{ src: '/services/laser-engraving/personalised-engraved-wooden-boards.webp', alt: 'Personalised wooden boards engraved with family names and Jamaica artwork' }],
    services: ['laser-engraving'],
  },
  {
    slug: 'fiwi-shipping-sign',
    title: 'Fiwi Shipping',
    kind: 'signs',
    summary: 'A framed welcome sign in the company colours.',
    description: 'A framed business sign with raised lettering, made to the customer\'s own wording and branding.',
    process: 'Cutting, assembly',
    madeFor: 'Fiwi Shipping',
    images: [{ src: '/products/signs/fiwi-shipping-sign.webp', alt: 'Framed Fiwi Shipping welcome sign with raised lettering' }],
    services: ['custom-fabrication', 'cnc-routing'],
    product: 'plaque-house-sign',
  },
  {
    slug: 'robotics-chassis',
    title: 'Robotics Chassis',
    kind: 'printing',
    summary: 'Plates and housings printed around a team\'s parts.',
    description:
      'A multi-level chassis with plates, standoffs, and housings printed to fit the boards, motors, and sensors the team already had.',
    process: 'CAD, 3D printing',
    images: [{ src: '/products/3d-prints/robotics-chassis.webp', alt: 'Multi-level robotics chassis with printed plates and housings' }],
    services: ['3d-printing', '3d-modeling'],
    product: 'print-robotics-chassis',
  },
  {
    slug: 'classroom-seating',
    title: 'Classroom Seating',
    kind: 'furniture',
    summary: 'Writing-desk chairs and lab stools.',
    description:
      'Seating for classrooms and labs: a chair with an attached writing desk, and a backless stool with a footrest. Both stand on metal frames.',
    process: 'Fabrication',
    material: 'Metal frame',
    images: [
      { src: '/products/school-furniture/classroom-chair-writing-desk.webp', alt: 'Two classroom chairs with attached writing desks' },
      { src: '/products/school-furniture/classroom-stool.webp', alt: 'Classroom stool on the workshop floor' },
    ],
    services: ['custom-fabrication'],
    product: 'furniture-classroom-chair-writing-desk',
  },
  {
    slug: 'technical-design-society-badges',
    title: 'Technical Design Society',
    kind: 'badges',
    summary: 'Badges cut as cogs.',
    description: 'Society badges cut to the outline of a cog, one shape for the whole club.',
    process: 'Printing, laser cutting',
    material: 'Acrylic',
    madeFor: 'M.A.H.S. Technical Design Society',
    images: [{ src: '/products/pins/technical-design-badges.webp', alt: 'Cog-shaped M.A.H.S. Technical Design Society badges' }],
    services: ['laser-engraving'],
    product: 'pin-logo-cut',
  },
  {
    slug: 'engraved-bench',
    title: 'Engraved Bench',
    kind: 'furniture',
    summary: 'A narrow bench with a branded end panel.',
    description: 'A wood-grain seat in a dark frame, with end panels engraved to carry a mark or a message.',
    process: 'Fabrication, engraving',
    material: 'Wood, dark frame',
    images: [{ src: '/products/furniture/engraved-bench.webp', alt: 'Narrow bench with an engraved wooden end panel' }],
    services: ['custom-fabrication', 'laser-engraving'],
    product: 'furniture-engraved-bench',
  },
  {
    slug: 'genr8-pipeline',
    title: 'GENR8 Pipeline',
    kind: 'software',
    summary: 'Work orders, materials, and maintenance in one place.',
    description:
      'A web platform for tracking day-to-day operations, from open orders to the materials they use and the staff responsible. Each person signs in with a role and sees the tools that apply to them.',
    process: 'Software design and development',
    images: [
      { src: '/media/software/pipeline-dashboard-light.webp', alt: 'GENR8 Pipeline dashboard in its light theme, showing demo data' },
      { src: '/media/software/pipeline-dashboard-dark.webp', alt: 'GENR8 Pipeline dashboard in its dark theme, showing demo data' },
    ],
    services: ['digital-solutions'],
    links: [{ label: 'Try the demo', href: 'https://pipeline-demo.solutions.genr83d.com/' }],
  },
  {
    slug: 'school-management-dashboard',
    title: 'School Management Dashboard',
    kind: 'software',
    summary: 'Attendance, grades, and report cards for a whole school.',
    description:
      'Our own platform for running a school day to day. Administrators, teachers, students, and parents each get a sign-in with the tools they need.',
    process: 'Software design and development',
    images: [{ src: '/media/software/sms-dashboard.webp', alt: 'School Management Dashboard attendance overview, showing demo data' }],
    services: ['digital-solutions'],
    links: [
      { label: 'Try the demo', href: 'https://sms-demo.solutions.genr83d.com/' },
      { label: 'Visit the site', href: 'https://sms.academy.genr83d.com/' },
    ],
  },
]

export function getProject(slug: string | undefined): Project | undefined {
  return projects.find((project) => project.slug === slug)
}

export function kindLabel(kind: ProjectKind): string {
  return projectKinds.find((item) => item.id === kind)?.label ?? kind
}
