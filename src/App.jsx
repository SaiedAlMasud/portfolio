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

// Phase 3A: smooth scrolling plus Hero/About/Skills motion. No 3D yet.
function App() {
  useSmoothScroll()

  return (
    <div className="min-h-screen bg-bg font-sans text-text">
      <Navbar />
      <main>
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
  )
}

export default App
