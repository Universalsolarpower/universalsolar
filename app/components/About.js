'use client';

import React from 'react';

const metrics = [
  ['2020', 'Established'],
  ['~1,200', 'Residential installations'],
  ['30+ MW', 'Industrial rooftop solar'],
  ['EPC + O&M', 'Project lifecycle services'],
];

export default function About() {
  return (
    <section id="about" className="section about-section">
      <div className="container">
        <div className="row align-items-end mb-5">
          <div className="col-lg-7">
            <span className="section-kicker">ENERGY WITH PURPOSE</span>
            <h2 className="section-title text-start mb-0">Engineering a more sustainable tomorrow.</h2>
          </div>
          <div className="col-lg-5">
            <p className="mb-0">Practical project execution, dependable solar operations and experienced support for residential and industrial energy requirements.</p>
          </div>
        </div>
        <div className="row align-items-center g-4">
          <div className="col-lg-6">
            <div className="about-visual">
              <div className="about-visual-label"><span className="sun-dot"></span> CLEAN ENERGY, BUILT TO LAST</div>
              <div className="about-visual-bottom"><strong>Powering progress</strong><span>One project at a time.</span></div>
            </div>
          </div>
          <div className="col-lg-6 ps-lg-5">
            <h3 className="mb-4">Your partner in the solar transition</h3>
            <p className="mb-4">Established in 2020, Universal Solar Power Solutions is a project implementation firm working across mechanical, electrical and renewable energy. Our work includes installation and commissioning, operation and maintenance, consulting and solar asset management.</p>
            <p className="mb-4">The company has successfully installed and commissioned nearly 1,200 residential projects of various capacities, along with more than 30 MW of rooftop solar power plants in industries.</p>
            <p className="mb-0">We bring these capabilities together to support projects from planning and procurement through installation, commissioning and ongoing operations.</p>
            <a href="/about" className="about-link mt-4">Discover our story <span>↗</span></a>
          </div>
        </div>
        <div className="row g-3 mt-5">
          {metrics.map(([number,label]) => (
            <div className="col-6 col-lg-3" key={label}>
              <div className="counter-box h-100"><div className="counter-number">{number}</div><div className="counter-text">{label}</div></div>
            </div>
          ))}
        </div>
      </div>
      <style jsx>{`
        .section-kicker { display:inline-block; color:#39856b; font-size:.75rem; font-weight:800; letter-spacing:.18em; margin-bottom:14px; }
        .about-visual { min-height:480px; border-radius:30px; overflow:hidden; position:relative; background:linear-gradient(180deg,rgba(5,34,48,.02),rgba(5,34,48,.7)),url('/solar-hero-premium.webp') center/cover; box-shadow:0 24px 70px rgba(10,38,57,.18); }
        .about-visual::before { content:''; position:absolute; inset:18px; border:1px solid rgba(255,255,255,.42); border-radius:21px; }
        .about-visual-label { position:absolute; top:38px; left:38px; display:flex; align-items:center; gap:9px; padding:10px 15px; border:1px solid rgba(255,255,255,.45); border-radius:99px; color:white; background:rgba(255,255,255,.14); backdrop-filter:blur(14px); font-size:.69rem; font-weight:800; letter-spacing:.11em; }
        .sun-dot { display:block; width:8px; height:8px; border-radius:50%; background:#f4bd39; box-shadow:0 0 0 5px rgba(244,189,57,.2); }
        .about-visual-bottom { position:absolute; bottom:36px; left:38px; display:flex; flex-direction:column; color:#fff; }
        .about-visual-bottom strong { font:800 2rem 'Manrope',sans-serif; } .about-visual-bottom span { color:rgba(255,255,255,.8); }
        .about-link { display:inline-flex; align-items:center; gap:16px; color:#123b57; font-weight:800; text-decoration:none; border-bottom:1px solid #f4bd39; padding-bottom:5px; }
        .about-link:hover { color:#39856b; gap:22px; }
        @media(max-width:767px){ .about-visual{min-height:340px;margin-bottom:35px;} .about-visual-label{left:27px;top:27px;font-size:.58rem;} .about-visual-bottom{left:28px;bottom:28px;} .about-visual-bottom strong{font-size:1.6rem;} }
      `}</style>
    </section>
  );
}
