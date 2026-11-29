import React from 'react';
import { BadgeCheck, HardHat, Leaf, Settings2 } from 'lucide-react';

const strengths = [
  { icon: <HardHat size={22} />, title: 'Project implementation', text: 'Engineering, procurement, installation and commissioning in one connected approach.' },
  { icon: <BadgeCheck size={22} />, title: 'Residential and industrial experience', text: 'Nearly 1,200 residential installations and 30+ MW of industrial rooftop solar.' },
  { icon: <Settings2 size={22} />, title: 'Operations and maintenance', text: 'Monitoring, inspections and planned maintenance to support system performance.' },
  { icon: <Leaf size={22} />, title: 'Long-term energy support', text: 'Consulting, system redevelopment and solar asset management capabilities.' },
];

export default function Choose() {
  return (
    <section id="why-choose" className="section choose-section premium-choose">
      <div className="container">
        <div className="choose-heading">
          <span className="section-kicker"><span></span> THE UNIVERSAL APPROACH</span>
          <h2 className="section-title text-start">More than installation.<br/><em>A partner for the long run.</em></h2>
          <p>Practical solar capabilities designed to support every stage of your project.</p>
        </div>
        <div className="row g-3">
          {strengths.map((item, index) => (
            <div className="col-md-6 col-xl-3" key={item.title}>
              <article className="feature-box premium-feature-card">
                <span className="feature-number">0{index + 1}</span>
                <span className="feature-icon">{item.icon}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
