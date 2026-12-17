import React from 'react';
import { skillGroups } from '../content';
import { SectionHeading, Icon, Tags } from './PortfolioUI';

function Skill() {
  return (
    <section id="skill" className="section band"><div className="shell"><SectionHeading number="03" title="Skills"/><div className="skills-grid">{skillGroups.map(group => <article key={group.name} className="skill-card"><span className="skill-icon"><Icon name={group.icon} size={24}/></span><h3>{group.name}</h3><Tags items={group.skills}/></article>)}</div><div className="soft-skills"><strong>Soft skills</strong><Tags items={['Problem-solving', 'Cross-functional collaboration', 'Time management', 'Adaptability']}/></div></div></section>
  );
}

export default Skill;
