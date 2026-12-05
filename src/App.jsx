import { LazyMotion, domAnimation } from 'motion/react'
import Footer from './components/layout/Footer'
import Navbar from './components/layout/Navbar'
import { useSmoothScroll } from './hooks/useSmoothScroll'
import About from './sections/About'
import Contact from './sections/Contact'
import Education from './sections/Education'
import Experience from './sections/Experience'
import Hero from './sections/Hero'
import Projects from './sections/Projects'
import Skills from './sections/Skills'

// Phase 4: 3D hero backdrop is lazy-loaded inside Hero; the rest of the page
// stays a static bundle so text paints before the three.js chunk arrives.
// Phase 5: LazyMotion supplies the DOM animation features that the `m`
// components in Skills/Contact need for their hover springs.
function App() {
  useSmoothScroll()

  return (
    <LazyMotion features={domAnimation}>
      <div className="min-h-screen overflow-x-clip bg-bg font-sans text-text">
        <a href="#main-content" data-skip-link className="skip-link">
          Skip to content
        </a>
        <Navbar />
        <main id="main-content" tabIndex={-1} className="focus:outline-none">
          <Hero />
          <About />
          <Skills />
          <Experience />
          <Projects />
          <Education />
          <Contact />
        </main>
        <Footer />
      </div>
    </LazyMotion>
  )
}

export default App
