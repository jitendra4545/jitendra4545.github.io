import React from 'react';
import { education } from '../content';
import { SectionHeading, Icon } from './PortfolioUI';

function Education() {
  return (
    <section id="education" className="section shell education-section"><SectionHeading number="05" title="Education"/><div className="education-grid">{education.map(item => <article className="education-card" key={item.title}><span className="skill-icon"><Icon name="book" size={23}/></span><div><span className="date">{item.dates}</span><h3>{item.title}</h3><p>{item.institution}</p></div></article>)}</div></section>
  );
}

export default Education;
