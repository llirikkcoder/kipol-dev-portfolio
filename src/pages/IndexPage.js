import React from 'react'

import Hero from "../sections/Hero"
import About from "../sections/About";
import Services from "../sections/Services";
import Projects from "../sections/Projects";
import OpenSource from "../sections/OpenSource";
import Technologies from '../sections/Technologies';
import Contact from "../sections/Contact";

function Home() {
  return (
    <>
        <Hero/>    
        <About/>
        <Services/>
        <Projects />
        <OpenSource />
        <Technologies/>
        <Contact />
    </>
  )
}

export default Home