import React from 'react';
import { ArrowRight, Eye, Leaf, ShieldCheck, Target, Users } from 'lucide-react';

const values = [
  { icon: <Leaf size={20} />, title: 'Our mission', text: 'Make solar power accessible, affordable and reliable.' },
  { icon: <Eye size={20} />, title: 'Our vision', text: 'A cleaner, greener and energy-independent India.' },
];

const proof = [
  { icon: <Leaf size={19} />, title: 'Sustainable energy', text: 'A cleaner energy choice' },
  { icon: <ShieldCheck size={19} />, title: 'Reliable execution', text: 'Quality-led project delivery' },
  { icon: <Users size={19} />, title: 'Long-term support', text: 'Support beyond installation' },
];

export default function About() {
  return (
    <section id="about" className="section about-section premium-about">
      <div className="container">
        <div className="row align-items-center g-5">
          <div className="col-lg-6">
            <div className="about-image-stack reference-about-stack">
              <div className="about-image-main" role="img" aria-label="Solar installation and field engineering" />
              <div className="about-image-small" role="img" aria-label="Rooftop solar panels at sunset" />
              <div className="about-image-stamp"><Leaf size={23} /><span>CLEAN ENERGY<br/>BUILT TO LAST</span></div>
              <div className="about-image-caption"><strong>Powering progress</strong><span>One solar project at a time.</span></div>
            </div>
          </div>
          <div className="col-lg-6">
            <div className="section-heading section-heading-left">
              <span className="section-kicker"><span /> ABOUT US</span>
              <h2 className="section-title text-start">Your trusted solar partner <em>since 2020.</em></h2>
              <p className="section-lead">Universal Solar Power Solutions delivers reliable, affordable solar project solutions for residential, commercial and industrial clients across Tamil Nadu.</p>
            </div>
            <p className="about-copy">Established in 2020, we are a project implementation firm working across mechanical, electrical and renewable energy. Our capabilities span installation and commissioning, operation and maintenance, consulting and solar asset management.</p>
            <div className="about-values-grid">
              {values.map((value) => (
                <article className="about-value-card" key={value.title}>
                  <span className="about-value-icon">{value.icon}</span>
                  <span><strong>{value.title}</strong><small>{value.text}</small></span>
                </article>
              ))}
            </div>
            <div className="about-proof-list">
              {proof.map((item) => (
                <div className="about-proof-item" key={item.title}>
                  <span className="about-proof-icon">{item.icon}</span>
                  <span><strong>{item.title}</strong><small>{item.text}</small></span>
                </div>
              ))}
            </div>
            <a href="/about" className="text-link-arrow">Know more about us <ArrowRight size={17} /></a>
          </div>
        </div>
      </div>
    </section>
  );
}
