import React from 'react';
import { profile, experience } from '../content';
import { SectionHeading, ArchitecturePanel, Icon, Tags } from './PortfolioUI';

function AboutMe() {
  return <>
    <section id="about" className="section shell about-section"><SectionHeading number="01" title="About me"/><div className="about-grid"><div className="about-text"><p>I’m a software developer from Cuttack, Odisha, with 3+ years of experience in backend and full stack development. Most of my work involves building APIs, managing data and taking features from requirements to deployment.</p><p>At Trifit, I work on sports performance and wellness products. I’ve built role-based workflows, wearable data integrations, background jobs and web dashboards, and handled deployments on AWS. I enjoy working on the backend and collaborating with frontend developers to deliver complete features.</p><div className="inline-location"><Icon name="pin" size={18}/>{profile.location}</div></div><ArchitecturePanel/></div></section>
    <section id="experience" className="section band"><div className="shell"><SectionHeading number="02" title="Work experience"/><div className="timeline">{experience.map(job => <article className="experience-card" key={job.title}><div className="experience-meta"><span className="timeline-dot"/><span className="date">{job.dates}</span><span className="location"><Icon name="pin" size={15}/>{job.location}</span></div><div className="experience-body"><h3>{job.title}</h3><p className="company">{job.company}</p><p>{job.summary}</p><ul className="bullets">{job.highlights.map(text => <li key={text}>{text}</li>)}</ul><Tags items={job.stack}/></div></article>)}</div></div></section>
  </>;
}

export default AboutMe;
