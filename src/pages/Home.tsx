import { About } from '../components/home/About.tsx'
import { Contact } from '../components/home/Contact.tsx'
import { Hero } from '../components/home/Hero.tsx'
import { Marquee } from '../components/home/Marquee.tsx'
import { Principles } from '../components/home/Principles.tsx'
import { Work } from '../components/home/Work.tsx'
import { Footer } from '../components/layout/Footer.tsx'
import { Nav } from '../components/layout/Nav.tsx'
import { pages } from '../content/site.ts'
import { usePageMeta } from '../hooks/usePageMeta.ts'

/** The homepage. Sections are in reading order; each owns its `id` anchor. */
export default function Home() {
  usePageMeta(pages.home)

  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <Marquee />
        <Work />
        <Principles />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
