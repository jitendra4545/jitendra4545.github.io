import React from 'react';
import resumePdf from '../Resume/Jitendra-Kumar-Ghadei-Resume.pdf';

const paths = {
  arrow: <><path d="M5 12h14M12 5l7 7-7 7" /></>,
  external: <><path d="M7 17 17 7M7 7h10v10" /></>,
  download: <><path d="M12 3v12m-5-5 5 5 5-5M4 17v4h16v-4" /></>,
  sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2" /></>,
  moon: <path d="M20.5 14.2A8.6 8.6 0 0 1 9.8 3.5 9 9 0 1 0 20.5 14.2Z" />,
  menu: <path d="M4 6h16M4 12h16M4 18h16" />,
  close: <path d="m6 6 12 12M18 6 6 18" />,
  github: <><path d="M9 19c-4 1.4-4-2-6-2.5m12 5v-3.4c0-1 .1-1.5-.5-2.1 3-.3 6-1.5 6-6.7A5.3 5.3 0 0 0 19 5.6 4.9 4.9 0 0 0 18.9 2s-1.2-.4-4 1.5a13.8 13.8 0 0 0-7.8 0C4.3 1.6 3.1 2 3.1 2A4.9 4.9 0 0 0 3 5.6a5.3 5.3 0 0 0-1.5 3.7c0 5.2 3 6.4 6 6.7-.5.5-.5 1.1-.5 2.1v3.4" /></>,
  linkedin: <><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7.5 10v7m0-10v.1m4 10v-7m0 3a2.5 2.5 0 0 1 5 0v4" /></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6" /></>,
  phone: <path d="M8 3H4a1 1 0 0 0-1 1c0 9.4 7.6 17 17 17a1 1 0 0 0 1-1v-4l-5-2-2 3a13 13 0 0 1-7-7l3-2-2-5Z" />,
  pin: <><path d="M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
  activity: <path d="M2 12h5l3-8 4 16 3-8h5" />,
  heart: <path d="M20.8 5.5a5.1 5.1 0 0 0-7.2 0L12 7l-1.6-1.5a5.1 5.1 0 0 0-7.2 7.2L12 21l8.8-8.3a5.1 5.1 0 0 0 0-7.2Z" />,
  server: <><rect x="3" y="3" width="18" height="7" rx="2"/><rect x="3" y="14" width="18" height="7" rx="2"/><path d="M7 6.5h.1M7 17.5h.1M11 6.5h6M11 17.5h6"/></>,
  database: <><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 4 18 4 18 0V5M3 12c0 4 18 4 18 0"/></>,
  cloud: <path d="M7 18h12a4 4 0 0 0 0-8 7 7 0 0 0-13.3-1.8A5 5 0 0 0 7 18Z" />,
  code: <path d="m8 6-6 6 6 6m8-12 6 6-6 6m-2-15-4 18" />,
  link: <><path d="m10 13 4-4M8 16l-1 1a4 4 0 0 1-6-6l4-4a4 4 0 0 1 6 0m2 1 1-1a4 4 0 0 1 6 6l-4 4a4 4 0 0 1-6 0"/></>,
  terminal: <><rect x="3" y="4" width="18" height="16" rx="2"/><path d="m7 9 3 3-3 3m6 0h4"/></>,
  shield: <><path d="m12 2 8 4v6c0 5-8 10-8 10S4 17 4 12V6l8-4Z"/><path d="m8.5 12 2.5 2.5 4.5-5"/></>,
  copy: <><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/></>,
  check: <path d="m5 12 4 4L19 6" />,
  chevron: <path d="m6 9 6 6 6-6" />,
  school: <><path d="m3 10 9-6 9 6M5 10v10h14V10M10 20v-6h4v6"/><path d="M8 12h.01M16 12h.01"/></>,
  shopping: <><path d="M4 7h16l-1 14H5L4 7Z"/><path d="M9 8V5a3 3 0 0 1 6 0v3"/></>,
  play: <><path d="M4 3l16 9L4 21V3Zm0 0 10 12M4 21l10-12"/></>,
  book: <><path d="M12 5C9 2 5 2 2 4v15c3-2 7-2 10 1 3-3 7-3 10-1V4c-3-2-7-2-10 1Zm0 0v15"/></>,
};
export function Icon({ name, size = 20 }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>;
}
export function External({ href, children, className = '' }) {
  return <a className={className} href={href} target="_blank" rel="noopener noreferrer">{children}</a>;
}
export function ResumeLink({ className = 'button primary', onClick }) {
  function handleClick() {
    // Keep the visible link's native new-tab navigation; use a second, same-origin
    // anchor to request the PDF download from the same user gesture.
    const download = document.createElement('a');
    download.href = resumePdf;
    download.download = 'Jitendra_Kumar_Ghadei_Resume.pdf';
    download.hidden = true;
    document.body.appendChild(download);
    try { download.click(); } finally { download.remove(); }
    if (onClick) onClick();
  }
  return <a className={className} href={resumePdf} target="_blank" rel="noopener noreferrer" onClick={handleClick}><Icon name="download" size={18}/> Resume</a>;
}
export function Tags({ items }) {
  return <div className="tags">{items.map(item => <span key={item}>{item}</span>)}</div>;
}
export function SectionHeading({ number, title, children }) {
  return <div className="section-heading"><div className="section-number" aria-hidden="true">{number} /</div><h2>{title}</h2>{children && <p>{children}</p>}</div>;
}
export function ArchitecturePanel() {
  return <aside className="architecture-panel" aria-label="Backend engineering focus: clients connect to REST APIs and role-based access; services use databases, Redis and AWS.">
    <div className="panel-top"><span><i /> BACKEND ARCHITECTURE</span><Icon name="terminal" size={18}/></div>
    <div className="panel-content">
      <h3>Typical API architecture</h3>
      <div className="diagram" aria-hidden="true">
        <div className="diagram-node clients"><Icon name="code" size={18}/><span>Web &amp; mobile clients</span></div>
        <div className="diagram-line"/>
        <div className="diagram-node core"><Icon name="shield" size={22}/><div><strong>REST API &amp; access control</strong><small>Node.js · Express · JWT</small></div></div>
        <div className="diagram-branch"/>
        <div className="diagram-grid"><div><Icon name="database" size={22}/><strong>Data</strong><small>MySQL / MongoDB</small></div><div><Icon name="server" size={22}/><strong>Cache</strong><small>Redis / Jobs</small></div><div><Icon name="cloud" size={22}/><strong>Cloud</strong><small>AWS / Nginx</small></div></div>
      </div>
    </div>
    
  </aside>;
}
export function HeroBackground() {
  const curves = Array.from({ length: 13 }, (_, i) =>
    `M ${-270 + i * 25} -55 C ${-35 + i * 30} 70 ${240 + i * 21} 115 ${132 + i * 21} 316 S ${-75 + i * 29} 565 ${-140 + i * 25} 725`
  );
  return <div className="hero-decoration" aria-hidden="true">
    <span className="hero-glow"/>
    <span className="hero-grid"/>
    <svg className="hero-lines" viewBox="0 0 1200 650" preserveAspectRatio="xMidYMid slice" focusable="false">
      <defs><linearGradient id="hero-line-gradient" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="currentColor" stopOpacity=".15"/><stop offset=".55" stopColor="currentColor" stopOpacity=".8"/><stop offset="1" stopColor="currentColor" stopOpacity=".15"/></linearGradient></defs>
      <g className="hero-wave-left" fill="none" stroke="url(#hero-line-gradient)" strokeWidth="1.05">{curves.map((d, i) => <path key={i} d={d} vectorEffect="non-scaling-stroke"/>)}</g>
      <g transform="translate(1200 650) rotate(180)"><g className="hero-wave-right" fill="none" stroke="url(#hero-line-gradient)" strokeWidth="1.05">{curves.map((d, i) => <path key={i} d={d} vectorEffect="non-scaling-stroke"/>)}</g></g>
    </svg>
    <span className="hero-orbit orbit-one"/><span className="hero-orbit orbit-two"/>
    <span className="hero-node node-one"/><span className="hero-node node-two"/><span className="hero-node node-three"/>
  </div>;
}
export function ProjectCard({ project, index }) {
  return <article className="project-card" style={{ '--order': index % 2 }}>
    <div className={`project-banner ${project.tone}`}><span className="project-icon"><Icon name={project.icon} size={32}/></span><span className="project-index" aria-hidden="true">0{index + 1}</span></div>
    <div className="project-body"><div className="project-title"><h3>{project.name}</h3><p>{project.subtitle}</p></div><p className="project-description">{project.description}</p>
      <ul className="bullets">{project.highlights.map(text => <li key={text}>{text}</li>)}</ul>{project.stack.length > 0 && <Tags items={project.stack}/>}
      {(project.link || project.code) && <div className="project-link"><div className="project-links">{project.link && <External href={project.link} className="project-demo">{project.linkIcon && <Icon name={project.linkIcon} size={18}/>} {project.linkLabel} <Icon name="external" size={17}/></External>}{project.code && <External href={project.code} className="text-link"><Icon name="github" size={17}/> Source code <Icon name="external" size={15}/></External>}</div></div>}
    </div>
  </article>;
}
