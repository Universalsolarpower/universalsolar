import React from "react";

export default function Banner() {
  return (
    <section id="home" className="hero-section">
      <div className="container position-relative">
        <div className="row">
          <div className="col-lg-8 col-xl-7">
            <div className="hero-content">
              <span className="hero-eyebrow">CLEAN ENERGY. CONFIDENT FUTURE.</span>
              <h1 className="hero-title">Powering a brighter future with the sun.</h1>
              <p className="hero-subtitle">End-to-end solar project solutions for homes, businesses and industries — from engineering and installation to long-term operations and maintenance.</p>
              <div className="hero-buttons">
                <a href="#contact" className="btn-hero btn-primary-custom">Discuss your project <span aria-hidden="true">↗</span></a>
                <a href="#services" className="btn-hero btn-secondary-custom">Explore our services</a>
              </div>
              <div className="hero-proof-row" aria-label="Company experience">
                <div><strong>Since 2020</strong><span>Solar project specialists</span></div>
                <div><strong>~1,200</strong><span>Residential installations</span></div>
                <div><strong>30+ MW</strong><span>Industrial rooftop solar</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="floating-sun" aria-hidden="true">
        <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="60" cy="60" r="25" fill="#F4BD39" />
          <g stroke="#F4BD39" strokeWidth="3" strokeLinecap="round">
            <line x1="60" y1="15" x2="60" y2="25" /><line x1="60" y1="95" x2="60" y2="105" />
            <line x1="105" y1="60" x2="95" y2="60" /><line x1="25" y1="60" x2="15" y2="60" />
            <line x1="90.36" y1="29.64" x2="83.64" y2="36.36" /><line x1="36.36" y1="83.64" x2="29.64" y2="90.36" />
            <line x1="90.36" y1="90.36" x2="83.64" y2="83.64" /><line x1="36.36" y1="36.36" x2="29.64" y2="29.64" />
          </g>
        </svg>
      </div>
    </section>
  );
}
