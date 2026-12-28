import { useRef } from 'react';
import Nav from './components/Nav';
import About from './sections/About';
import Achievements from './sections/Achievements';
import Contact from './sections/Contact';
import Education from './sections/Education';
import Experience from './sections/Experience';
import Hero from './sections/Hero';
import Projects from './sections/Projects';
import Skills from './sections/Skills';
import { useSlidingSheets } from './scroll';

export default function App() {
  const main = useRef<HTMLElement>(null);
  useSlidingSheets(main);

  return (
    <div className="site">
      <Nav />
      <main ref={main}>
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Education />
        <Achievements />
        <Contact />
      </main>
    </div>
  );
}
