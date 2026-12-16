import type { JSX } from 'react'
import { Capabilities } from '../components/home/Capabilities'
import { Digital } from '../components/home/Digital'
import { FeaturedWork } from '../components/home/FeaturedWork'
import { Hero } from '../components/home/Hero'
import { Intro } from '../components/home/Intro'
import { Process } from '../components/home/Process'
import { Testimonials } from '../components/home/Testimonials'
import { TourStrip } from '../components/home/TourStrip'

export default function HomePage(): JSX.Element {
  return (
    <>
      <Hero />
      <Intro />
      <Capabilities />
      <FeaturedWork />
      <Process />
      <Digital />
      <TourStrip />
      <Testimonials />
    </>
  )
}
