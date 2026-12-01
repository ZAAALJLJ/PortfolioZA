import { useState } from 'react'
import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import Ticker from './components/Ticker.jsx'
import Achievements from './components/Achievements.jsx'
import About from './components/About.jsx'
import Projects from './components/Projects.jsx'
import Experience from './components/Experience.jsx'
import Highlights from './components/Highlights.jsx'
import Skills from './components/Skills.jsx'
import Contact from './components/Contact.jsx'

export default function App() {
  // shared so the Skills spotlight can jump to a project / experience row
  const [project, setProject] = useState(0)
  const [expOpen, setExpOpen] = useState(0)

  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Ticker />
        <Achievements />
        <About />
        <Projects selected={project} onSelect={setProject} />
        <Experience open={expOpen} onOpen={setExpOpen} />
        <Highlights />
        <Skills onGoProject={setProject} onGoExp={setExpOpen} />
      </main>
      <Contact />
    </>
  )
}
