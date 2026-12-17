import React from 'react';
import { projects } from '../content';
import { SectionHeading, ProjectCard } from './PortfolioUI';

function Project() {
  return (
    <section id="project" className="section shell"><SectionHeading number="04" title="Projects"/><div className="projects-grid">{projects.map((project, index) => <ProjectCard key={project.name} project={project} index={index}/>)}</div></section>
  );
}

export default Project;
