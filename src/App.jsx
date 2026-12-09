import { useRef } from 'react'
import { useReveal } from './useReveal'
import Hero from './sections/Hero'
import About from './sections/About'
import Snapshot from './sections/Snapshot'
import Fleet from './sections/Fleet'
import Services from './sections/Services'
import CTA from './sections/CTA'
import Footer from './sections/Footer'

export default function App() {
  const root = useRef(null)
  useReveal(root)

  return (
    <div ref={root} className="page">
      <Hero />
      <main>
        <About />
        <Snapshot />
        <Fleet />
        <Services />
        <CTA />
      </main>
      <Footer />
    </div>
  )
}
