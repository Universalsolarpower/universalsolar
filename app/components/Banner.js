import React from 'react';
import {
  ArrowDown, ArrowRight, ArrowUpRight, BadgeCheck, Factory,
  Home, Leaf, ShieldCheck, Sun, Zap,
} from 'lucide-react';

const facts = [
  { icon: <CalendarDaysIcon />, value: 'Since 2020', label: 'Solar project experience' },
  { icon: <Home size={22} />, value: 'Nearly 1,200', label: 'Residential installations' },
  { icon: <Factory size={22} />, value: '30+ MW', label: 'Industrial rooftop solar' },
  { icon: <BadgeCheck size={22} />, value: 'End-to-end', label: 'EPC, O&M and consulting' },
];

function CalendarDaysIcon() {
  return <span className="hero-calendar-mark">20</span>;
}

const benefits = [
  { icon: <Leaf size={17} />, title: 'Lower', detail: 'electricity bills' },
  { icon: <Zap size={17} />, title: 'Clean &', detail: 'green energy' },
  { icon: <ShieldCheck size={17} />, title: 'Trusted &', detail: 'reliable partner' },
];

export default function Banner() {
  return (
    <section id="home" className="hero-section premium-hero">
      <div className="hero-photo-glow" aria-hidden="true" />
      <div className="container hero-container">
        <div className="row align-items-center">
          <div className="col-lg-7 col-xl-7">
            <div className="hero-content">
              <span className="hero-eyebrow"><span className="eyebrow-spark"></span> CLEAN ENERGY FOR A BRIGHTER TOMORROW</span>
              <h1 className="hero-title">Power your world<br/>with <em>solar energy.</em></h1>
              <p className="hero-subtitle">End-to-end solar solutions for homes, businesses and industries — with reliable, efficient and sustainable energy project delivery.</p>
              <div className="hero-buttons">
                <a href="/contact" className="btn-hero btn-primary-custom">Get a free consultation <ArrowRight size={17} /></a>
                <a href="#services" className="btn-hero btn-secondary-custom">Our services <ArrowDown size={16} /></a>
              </div>
              <div className="hero-benefits">
                {benefits.map((benefit) => (
                  <div className="hero-benefit" key={benefit.detail}>
                    <span className="hero-benefit-icon">{benefit.icon}</span>
                    <span><strong>{benefit.title}</strong><small>{benefit.detail}</small></span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="col-lg-5 d-none d-lg-block">
            <div className="hero-side-note">
              <div className="hero-side-orbit"><span></span><span></span><span></span></div>
              <div className="hero-side-note-copy"><small>POWERING PROGRESS</small><strong>Cleaner energy.<br/>Smarter tomorrow.</strong></div>
              <Sun size={23} className="hero-side-sun" />
            </div>
          </div>
        </div>
      </div>
      <div className="hero-facts-wrap">
        <div className="container">
          <div className="hero-facts">
            {facts.map((fact) => (
              <div className="hero-fact" key={fact.label}>
                <span className="hero-fact-icon">{fact.icon}</span>
                <span className="hero-fact-copy"><strong>{fact.value}</strong><small>{fact.label}</small></span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
