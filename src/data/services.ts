import type { ProcessStep, Service } from '../types/content'

export const processSteps: ProcessStep[] = [
  {
    title: 'Request',
    description: 'Tell us what you need, how many, and by when. A sketch, a photo, or a DXF are all fine places to start.',
  },
  {
    title: 'Design',
    description: 'We check the geometry, draw what needs drawing, and send a quote before anything is cut.',
  },
  {
    title: 'Production',
    description: 'The job goes to the router, the lasers, or the printers. Often it needs more than one of them.',
  },
  {
    title: 'Delivery',
    description: 'You collect finished parts, plus the files if you need them for the next run.',
  },
]

export const services: Service[] = [
  {
    id: 'cnc-routing',
    slug: 'cnc-routing',
    name: 'CNC Routing',
    title: 'CNC Routing',
    lines: ['CNC', 'Routing'],
    shortDescription: 'Sheet goods and hardwood cut, pocketed, and carved on a large-format bed.',
    fullDescription:
      'Our router takes sheet material and solid wood: cabinet doors, furniture panels, raised-letter signs, enclosures, templates. We work from CAD, DXF, or vector artwork, and we can draw the file for you if you only have an idea of the shape.',
    steps: [
      { title: 'Nest', description: 'Parts are laid out on the sheet to waste as little of it as possible.' },
      { title: 'Cut', description: 'Pockets first, then contours. Small tabs hold each part still until the last pass.' },
      { title: 'Clean up', description: 'Tabs come off, edges are sanded, and parts are prepared for paint or assembly.' },
    ],
    useCases: ['Cabinet doors and furniture panels', 'Raised-letter signs', 'Retail fixtures', 'Architectural panels', 'Custom enclosures', 'Templates and jigs'],
    materials: ['Hardwood', 'Plywood', 'HDPE', 'Acrylic', 'Foam board', 'Aluminum composite panel'],
    capabilities: ['3-axis routing', 'Tabbed nesting', 'Pocketing and contour cutting', 'Finishing prep'],
    hero: { src: '/services/cnc-routing/cnc-router-cutting-panel.webp', alt: 'CNC router cutting a recessed panel into sheet material' },
    gallery: [
      { src: '/services/cnc-routing/cnc-routed-cabinet-door-furniture-panels.webp', alt: 'CNC-routed cabinet door and furniture panels on a workbench' },
      { src: '/products/furniture/panelled-cabinet-detail.webp', alt: 'Light panelled cabinet door in a dark frame on the workshop bench' },
      { src: '/products/signs/hungry-herbie-canteen-sign.webp', alt: 'Round layered sign with raised lettering on the workshop table' },
    ],
  },
  {
    id: 'laser-engraving',
    slug: 'laser-engraving',
    name: 'Laser Engraving',
    title: 'Laser Cutting & Engraving',
    lines: ['Laser', 'Cutting &', 'Engraving'],
    shortDescription: 'Clean edges in acrylic and fine marks in wood, leather, and coated metal.',
    fullDescription:
      'The lasers do the fine work: badges and pins cut to the outline of a crest, names burned into hardwood, serial numbers on metal tags. Because every piece runs from the same file, a batch comes out matched.',
    steps: [
      { title: 'Prepare', description: 'Artwork is cleaned up and split into what gets engraved and what gets cut through.' },
      { title: 'Tune', description: 'Power and speed are tuned for the material.' },
      { title: 'Run', description: 'Pieces are held in alignment fixtures, so every one in a batch lines up.' },
    ],
    useCases: ['Pins, badges, and keyrings', 'Awards and plaques', 'Branded merchandise', 'Serial tags and labels', 'Personalised gifts'],
    materials: ['Acrylic', 'Wood', 'Leather', 'Anodized aluminum', 'Coated metals'],
    capabilities: ['Raster engraving', 'Vector cutting and marking', 'Batch serialisation', 'Masking and alignment fixtures'],
    hero: { src: '/services/laser-engraving/laser-cut-acrylic-sheet.webp', alt: 'Laser cutter head above an acrylic sheet with rows of circular cutouts', focus: '52% 60%' },
    gallery: [
      { src: '/services/laser-engraving/personalised-engraved-wooden-boards.webp', alt: 'Wooden boards engraved with family names and Jamaica artwork' },
      { src: '/products/pins/prefect-badges.webp', alt: 'Rows of finished prefect badges' },
      { src: '/products/pins/lantern-pins.webp', alt: 'Round wooden lantern pins with engraved lettering' },
    ],
  },
  {
    id: '3d-printing',
    slug: '3d-printing',
    name: '3D Printing',
    title: '3D Printing',
    lines: ['3D', 'Printing'],
    shortDescription: 'Prototypes, replacement parts, and working mechanisms, built up layer by layer.',
    fullDescription:
      'We print parts that have to do something: robot chassis, speaker pods, carry cases, a miniature lathe with a carriage that moves. Bring a model, a sketch, or the broken original. We can print one, check the fit, adjust the file, and print it again.',
    steps: [
      { title: 'Orient', description: 'The part is turned so its layers run the right way for the load it will carry.' },
      { title: 'Print', description: 'Supports go only where the shape needs them, and come off afterwards.' },
      { title: 'Fit', description: 'Multi-part builds are assembled and checked before they leave the bench.' },
    ],
    useCases: ['Product prototypes', 'Brackets and replacement parts', 'Robotics chassis', 'Assembly fixtures', 'Teaching models'],
    materials: ['PLA', 'PETG', 'ABS', 'TPU (selected applications)'],
    capabilities: ['FDM printing', 'Strength-led slicing', 'Multi-part assemblies', 'Surface finishing options'],
    hero: { src: '/services/3d-printing/fdm-printer-in-action.webp', alt: 'FDM 3D printer building a part with tree supports', focus: '50% 40%' },
    gallery: [
      { src: '/services/3d-printing/3d-printed-rc-truck.webp', alt: '3D-printed RC truck body mounted on an off-road chassis' },
      { src: '/products/3d-prints/robotics-chassis.webp', alt: 'Multi-level robotics chassis with printed plates and housings' },
      { src: '/products/3d-prints/working-miniature-lathe.webp', alt: 'Working miniature lathe built from printed parts' },
    ],
  },
  {
    id: '3d-modeling',
    slug: '3d-modeling',
    name: '3D Modeling',
    title: 'CAD & 3D Modelling',
    lines: ['CAD & 3D', 'Modelling'],
    shortDescription: 'Sketches, broken parts, and old drawings turned into files a machine can run.',
    fullDescription:
      'Everything we make starts as a model. Send a sketch, a set of measurements, or the part you need to replace, and we draw it as clean geometry ready for the router, the printer, or a presentation. The building below is our own workshop, modelled in 3D.',
    steps: [
      { title: 'Measure', description: 'We work from your sketch, your drawing, or the physical part itself.' },
      { title: 'Model', description: 'Dimensions stay editable, so a change later does not mean starting again.' },
      { title: 'Export', description: 'You get STL, STEP, or DXF files that suit the machine they are going to.' },
    ],
    useCases: ['Sketch to CAD', 'Replacement parts', 'Packaging and mounts', 'Prototype revisions', 'Spaces and walk-throughs'],
    materials: ['STL', 'STEP', 'DXF'],
    capabilities: ['Parametric CAD', 'Tolerance-aware design', 'Exploded assembly visuals', 'STL, STEP, and DXF export'],
    hero: { src: '/media/workshop/floor.webp', alt: '3D model of the GENR8-3D workshop seen from the roller door' },
    gallery: [
      { src: '/media/workshop/overlook.webp', alt: '3D model of the workshop seen from the mezzanine walkway' },
      { src: '/media/workshop/cnc-router.webp', alt: '3D model of the CNC router under the mezzanine' },
      { src: '/products/3d-prints/working-engine-model.webp', alt: 'Scale engine modelled and printed in the workshop' },
    ],
  },
  {
    id: 'custom-fabrication',
    slug: 'custom-fabrication',
    name: 'Custom Fabrication',
    title: 'Custom Fabrication',
    lines: ['Custom', 'Fabrication'],
    shortDescription: 'Furniture, cabinets, signs, and school seating, built from frame to finish.',
    fullDescription:
      'Some jobs need every machine we have. A bed frame is joinery, routing, and engraving. A school order is metal frames, shaped seats, and a delivery date. We take the whole piece on and hand it over finished.',
    steps: [
      { title: 'Agree', description: 'Size, timber, wording, and finish are settled with you before we start.' },
      { title: 'Build', description: 'Frames, panels, and tops are cut and assembled in the workshop.' },
      { title: 'Finish', description: 'Engraving, hardware, and the final coat go on last.' },
    ],
    useCases: ['Beds and cabinets', 'Benches', 'School desks, chairs, and stools', 'Business and reception signs', 'Drawer and storage units'],
    materials: ['Jamaican cedar', 'Hardwood', 'Plywood', 'Metal frames'],
    capabilities: ['Made to your dimensions', 'Engraved wording and crests', 'Single pieces', 'Classroom quantities'],
    hero: { src: '/products/other/cabinet-angle.webp', alt: 'Twelve-drawer engraved cabinet standing on the green workshop floor', focus: '50% 40%' },
    gallery: [
      { src: '/products/furniture/cedar-bed-angle.webp', alt: 'Carved Jamaican cedar bed frame' },
      { src: '/products/furniture/engraved-bench.webp', alt: 'Narrow bench with an engraved end panel' },
      { src: '/products/school-furniture/classroom-chair-writing-desk.webp', alt: 'Classroom chairs with attached writing desks' },
    ],
  },
]

/** The order used wherever the full capability list is shown. */
export const capabilityIndex = [
  ...services.map((service) => ({
    to: `/services/${service.slug}`,
    title: service.title,
    text: service.shortDescription,
    image: service.hero,
  })),
  {
    to: '/digital-solutions',
    title: 'Digital Solutions',
    text: 'School management, operations software, and websites, built by the same company.',
    image: { src: '/media/software/pipeline-dashboard-light.webp', alt: 'GENR8 Pipeline operations dashboard', focus: '0% 0%' },
  },
]

export function getService(slug: string | undefined): Service | undefined {
  return services.find((service) => service.slug === slug)
}
