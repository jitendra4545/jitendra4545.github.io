import React from 'react';
import AboutMe from './About';
import Skill from './Skills';
import Project from './Projects';
import Education from './Education';
import ContactMe from './Contact';
import { HeroBackground, ResumeLink } from './PortfolioUI';

function HomePage() {
  return (
    <>
      <section id="home" className="hero shell">
        <HeroBackground />
        <div className="hero-copy">
          <p className="hero-greeting">Hey, I’m</p>
          <h1>Jitendra Kumar<br /><span>Ghadei.</span></h1>
          <p className="hero-lead">Backend &amp; Full Stack Developer.</p>
          <div className="hero-actions"><ResumeLink /></div>
        </div>
      </section>
      <AboutMe />
      <Skill />
      <Project />
      <Education />
      <ContactMe />
    </>
  );
}

export default HomePage;
