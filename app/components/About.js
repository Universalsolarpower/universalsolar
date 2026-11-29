import React from 'react';
import { ArrowUpRight, Leaf, ShieldCheck, Users, Wrench } from 'lucide-react';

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
            <div className="about-image-stack">
              <div className="about-image-main" role="img" aria-label="Residential rooftop solar installation" />
              <div className="about-image-small" role="img" aria-label="Solar technician inspecting an installation" />
              <div className="about-image-stamp"><Wrench size={18} /><span>ENGINEERED<br/>FOR TOMORROW</span></div>
              <div className="about-image-caption"><strong>Energy that works for you.</strong><span>From first design to ongoing care</span></div>
            </div>
          </div>
          <div className="col-lg-6">
            <div className="section-heading section-heading-left">
              <span className="section-kicker"><span></span> ABOUT UNIVERSAL SOLAR</span>
              <h2 className="section-title text-start">Your trusted partner in the <em>solar transition.</em></h2>
              <p className="section-lead">Practical engineering, dependable project delivery and ongoing solar support for residential and industrial energy requirements.</p>
            </div>
            <p className="about-copy">Established in 2020, Universal Solar Power Solutions is a project implementation firm working across mechanical, electrical and renewable energy. Our services include installation and commissioning, operation and maintenance, consulting and solar asset management.</p>
            <p className="about-copy">The company has successfully installed and commissioned nearly 1,200 residential projects of various capacities, along with more than 30 MW of rooftop solar power plants in industries.</p>
            <div className="about-proof-list">
              {proof.map((item) => (
                <div className="about-proof-item" key={item.title}>
                  <span className="about-proof-icon">{item.icon}</span>
                  <span><strong>{item.title}</strong><small>{item.text}</small></span>
                </div>
              ))}
            </div>
            <a href="/about" className="text-link-arrow">Discover our story <ArrowUpRight size={17} /></a>
          </div>
        </div>
      </div>
    </section>
  );
}
