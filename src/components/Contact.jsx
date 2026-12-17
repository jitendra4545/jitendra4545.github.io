import React, { useState } from 'react';
import { profile } from '../content';
import { External, Icon } from './PortfolioUI';

function ContactMe() {
  const [copyStatus, setCopyStatus] = useState('');
  async function copyEmail() {
    try { await navigator.clipboard.writeText(profile.email); setCopyStatus('Email copied.'); }
    catch (_) { setCopyStatus('Copy unavailable. Select the email address or use the email link.'); }
  }
  return (
    <section id="contact" className="section shell contact-section"><div className="contact-panel"><div className="contact-intro"><div className="section-number" aria-hidden="true">06 /</div><h2>Contact me</h2><p>Have a role or project you’d like to discuss? Feel free to get in touch.</p><a className="button contact-button" href={`mailto:${profile.email}`}><Icon name="mail"/> Email me <Icon name="arrow" size={18}/></a></div><div className="contact-links"><div className="contact-row"><Icon name="mail"/><div><small>EMAIL</small><a href={`mailto:${profile.email}`}>{profile.email}</a></div><button className="copy-button" type="button" onClick={copyEmail} aria-label="Copy email address"><Icon name={copyStatus === 'Email copied.' ? 'check' : 'copy'} size={18}/></button></div><div className="contact-row"><Icon name="phone"/><div><small>PHONE</small><a href={profile.phoneHref}>{profile.phone}</a></div></div><div className="contact-row"><Icon name="pin"/><div><small>LOCATION</small><span>{profile.location}</span></div></div><div className="contact-social"><External href={profile.github}><Icon name="github"/> GitHub <Icon name="external" size={16}/></External><External href={profile.linkedin}><Icon name="linkedin"/> LinkedIn <Icon name="external" size={16}/></External></div><p className="copy-status" role="status" aria-live="polite">{copyStatus}</p></div></div></section>
  );
}

export default ContactMe;
