import React from 'react';
import {
  ArrowRight, ArrowUpRight, BadgeCheck, CalendarDays, Compass,
  Layers3, Leaf, Quote, Settings2, ShieldCheck, Star, Users, Wrench,
} from 'lucide-react';

const journeySteps = [
  { icon: <CalendarDays size={22} />, title: 'Consultation', text: 'Understand your energy needs' },
  { icon: <Compass size={22} />, title: 'Site assessment', text: 'Technical evaluation and planning' },
  { icon: <Layers3 size={22} />, title: 'System design', text: 'A system designed around your site' },
  { icon: <Wrench size={22} />, title: 'Installation', text: 'Professional project execution' },
  { icon: <Leaf size={22} />, title: 'Ongoing support', text: 'Monitoring and maintenance' },
];

const leaders = [
  {
    initials: 'SR',
    name: 'Sabari Raja S',
    role: 'CEO & Founder',
    experience: '15+ years in renewable energy',
    detail: 'Leads the company with a focus on practical solar engineering and sustainable project delivery.',
  },
  {
    initials: 'GD',
    name: 'Ganesh D',
    role: 'Head of Engineering',
    experience: '12+ years in solar technology',
    detail: 'Focuses on solar system design, technical planning and project implementation.',
  },
];

export function ProcessSection() {
  return (
    <section className="section journey-section" id="process">
      <div className="container">
        <div className="journey-heading">
          <span className="section-kicker"><span /> OUR PROCESS <span /></span>
          <h2 className="section-title">A simple and transparent journey.</h2>
          <p>From the first conversation to long-term performance, every stage has a clear purpose.</p>
        </div>
        <div className="journey-timeline">
          {journeySteps.map((step, index) => (
            <article className="journey-step" key={step.title}>
              <div className="journey-step-marker">
                <span className="journey-step-icon">{step.icon}</span>
                <span className="journey-step-number">0{index + 1}</span>
              </div>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TeamSection() {
  return (
    <section className="section leadership-section" id="team">
      <div className="container leadership-layout">
        <div className="leadership-intro">
          <span className="section-kicker"><span /> OUR TEAM</span>
          <h2 className="section-title">Meet the people behind your solar journey.</h2>
          <p>Experienced leadership and engineering guidance, supported by the wider project and operations team.</p>
          <a href="/about#team" className="text-link-arrow">Meet our team <ArrowUpRight size={17} /></a>
          <div className="leadership-note">
            <Users size={18} />
            <span>Leadership, engineering, installation and ongoing support.</span>
          </div>
        </div>
        <div className="leadership-grid">
          {leaders.map((leader, index) => (
            <article className="leadership-card" key={leader.initials}>
              <div className="leader-portrait">
                <span className="leader-orbit leader-orbit-one" />
                <span className="leader-orbit leader-orbit-two" />
                <span className="leader-monogram">{leader.initials}</span>
                <span className="leader-index">0{index + 1}</span>
                <BadgeCheck className="leader-badge" size={22} />
              </div>
              <div className="leader-details">
                <h3>{leader.name}</h3>
                <span className="leader-role">{leader.role}</span>
                <span className="leader-experience">{leader.experience}</span>
                <p>{leader.detail}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TestimonialSection() {
  return (
    <section className="client-voice-section" aria-label="Client feedback">
      <div className="container client-voice-inner">
        <div className="client-voice-heading">
          <span className="section-kicker section-kicker-light"><span /> CLIENT FEEDBACK</span>
          <h2>What our clients say.</h2>
        </div>
        <div className="client-quote-mark"><Quote size={30} /></div>
        <div className="client-quote-copy">
          <p>“Excellent service and professional installation. Our electricity bills have reduced significantly after the solar installation.”</p>
          <div className="client-quote-meta">
            <span className="client-quote-author">Lakshmi Narayanan</span>
            <span className="client-quote-location">Chennai</span>
            <span className="client-quote-stars" aria-label="Five stars">
              {[0,1,2,3,4].map((star) => <Star key={star} size={13} fill="currentColor" />)}
            </span>
          </div>
        </div>
        <span className="client-quote-accent"><Leaf size={54} /></span>
      </div>
    </section>
  );
}

export function SolarCallToAction() {
  return (
    <section className="solar-cta-section">
      <div className="container">
        <div className="solar-cta-panel">
          <div className="solar-cta-emblem"><Leaf size={25} /></div>
          <div className="solar-cta-copy">
            <span>TAKE THE NEXT STEP</span>
            <h2>Start your solar journey today.</h2>
            <p>Save on electricity, reduce your carbon footprint and move towards a more sustainable future.</p>
          </div>
          <a href="/contact" className="solar-cta-button">Get a free quote <ArrowRight size={17} /></a>
          <span className="solar-cta-sun" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
