import type { Picture, ProcessStep } from '../types/content'
import { links } from './business'

export const DIGITAL_SOLUTIONS_URL = links.solutions

export const digitalOfferings = [
  { title: 'Custom Software & Web Applications', description: 'Applications built around the way your team actually works, not the other way around.' },
  { title: 'Business Process Automation', description: 'Repetitive manual steps replaced with workflows that run the same way every time.' },
  { title: 'School & Enterprise Management Systems', description: 'Role-based platforms that keep administration, staff, and records in one place.' },
  { title: 'Internal Operations & Workflow Systems', description: 'Tools for requests, approvals, and handovers, so nothing falls through the cracks.' },
  { title: 'Dashboards & Data Management', description: 'Clear, current views of your numbers, so decisions rest on facts.' },
]

/** Our own products. The screenshots are the live demos, with fictional data. */
export const platforms: {
  name: string
  text: string
  features: { title: string; text: string }[]
  image: Picture
  links: { label: string; href: string }[]
}[] = [
  {
    name: 'GENR8 Pipeline',
    text: 'Tracks the work in a business from open order to finished job, with the materials it uses and the people responsible.',
    features: [
      { title: 'Work orders', text: 'Pending, in progress, completed, and overdue, with what is due in the coming weeks.' },
      { title: 'Materials', text: 'Low-stock warnings before a job runs short.' },
      { title: 'Maintenance and safety', text: 'Flags what needs attention.' },
      { title: 'Roles', text: 'Separate views for admin, manager, and staff.' },
    ],
    image: { src: '/media/software/pipeline-dashboard-light.webp', alt: 'GENR8 Pipeline operations dashboard showing demo work orders' },
    links: [{ label: 'Try the Pipeline demo', href: 'https://pipeline-demo.solutions.genr83d.com/' }],
  },
  {
    name: 'School Management Dashboard',
    text: 'Runs a school day to day. Administrators, teachers, students, and parents each see what applies to them.',
    features: [
      { title: 'Attendance', text: 'General and subject registers, with offline capture.' },
      { title: 'Gradebook', text: 'Editable grade grids that feed printable report cards.' },
      { title: 'Classes and houses', text: 'Filterable lists, plus lesson notes.' },
      { title: 'Roles', text: 'Tailored views for each type of user.' },
    ],
    image: { src: '/media/software/sms-dashboard.webp', alt: 'School Management Dashboard showing demo attendance figures' },
    links: [
      { label: 'Try the school demo', href: 'https://sms-demo.solutions.genr83d.com/' },
      { label: 'Visit the platform', href: 'https://sms.academy.genr83d.com/' },
    ],
  },
]

/** Websites listed as our work on solutions.genr83d.com. */
export const websites = [
  { name: 'Herbert Morrison Technical High School', kind: 'School website', href: 'https://www.herbertmorrisontechnicalhighschool.edu.jm' },
  { name: 'GENR8 Studios', kind: 'Game studio', href: 'https://genr8studios.com/' },
  { name: 'Majestic Arcade', kind: 'Gaming platform', href: 'https://majestic-client.netlify.app' },
  { name: 'WAHNX', kind: 'AI receptionist', href: 'https://wahnx.com/' },
]

export const digitalProcessSteps: ProcessStep[] = [
  { title: 'Understand', description: 'We learn how your organization runs today and where time or money is being lost.' },
  { title: 'Design', description: 'We map the system around your workflow and agree the scope before anything is built.' },
  { title: 'Build', description: 'We develop and test with your team involved at each milestone.' },
  { title: 'Support', description: 'We stay after launch for training, fixes, and changes as you grow.' },
]
