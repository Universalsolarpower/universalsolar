'use client';

import React from 'react';
import { FaAward, FaDraftingCompass, FaTools, FaChartLine } from 'react-icons/fa';

const strengths = [
  { icon: <FaDraftingCompass size={30} />, title: 'Project Implementation', text: 'Engineering, site planning, procurement, installation and commissioning in one connected project approach.' },
  { icon: <FaAward size={30} />, title: 'Residential & Industrial Experience', text: 'A track record that includes nearly 1,200 residential installations and 30+ MW of industrial rooftop solar.' },
  { icon: <FaTools size={30} />, title: 'Ongoing Operations & Maintenance', text: 'Performance monitoring, inspections and planned maintenance to support reliable system operation.' },
  { icon: <FaChartLine size={30} />, title: 'Asset Management & Consulting', text: 'Practical guidance for solar project planning, refurbishment and long-term asset performance.' },
];

export default function Choose() {
  return (
    <section id="why-choose" className="section">
      <div className="container">
        <span className="choose-kicker">THE UNIVERSAL APPROACH</span>
        <h2 className="section-title">Project experience, practical engineering and ongoing care.</h2>
        <div className="row g-4">
          {strengths.map((item) => (
            <div className="col-lg-3 col-md-6" key={item.title}>
              <article className="feature-box h-100">
                <div className="feature-icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            </div>
          ))}
        </div>
      </div>
      <style jsx>{`
        .choose-kicker { display:block; text-align:center; color:#39856b; font-size:.72rem; font-weight:800; letter-spacing:.17em; margin-bottom:12px; }
        .feature-box { min-height:290px; padding:30px 24px; }
        .feature-box h3 { font-size:1.1rem; font-weight:800; }
        .feature-box p { margin-bottom:0; }
      `}</style>
    </section>
  );
}
