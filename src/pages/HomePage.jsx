import React from 'react';
import Hero from '../components/Hero';
import About from '../components/About';
import Skills from '../components/Skills';
import Projects from '../components/Projects';
import Education from '../components/Education';
import Goals from '../components/Goals';
import Contact from '../components/Contact';

/**
 * Main Home Page Component holding all portfolio sections
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Education />
      <Goals />
      <Contact />
    </>
  );
}
