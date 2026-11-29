'use client';

import React from 'react';
import Image from 'next/image';

export default function Gallery() {
  const images = ["/project1.jpeg","/project2.jpeg","/project3.jpeg","/project4.jpeg","/project8.jpeg","/project6.jpeg","/project7.jpeg","/project5.jpeg","/project9.jpeg"];
  return (
    <section id="portfolio" className="section gallery-section">
      <div className="container">
        <div className="row text-center mb-5"><div className="col-lg-8 mx-auto">
          <span className="section-kicker">WORK THAT SPEAKS</span>
          <h2 className="section-title mb-3">A closer look at our work</h2>
          <p className="text-muted">Real projects. Practical engineering. Cleaner energy in action.</p>
        </div></div>
        <div className="row g-4">{images.map((src,index) => (
          <div className="col-6 col-md-4" key={src}>
            <div className="portfolio-card position-relative">
              <Image src={src} alt={`Universal Solar project ${index + 1}`} width={720} height={520} sizes="(max-width: 768px) 50vw, 33vw" />
              <div className="overlay position-absolute top-0 start-0 w-100 h-100"></div>
              <span className="gallery-index">0{index + 1}</span>
            </div>
          </div>
        ))}</div>
      </div>
      <style jsx>{`
        .section-kicker { display:inline-block; color:#39856b; font-size:.75rem; font-weight:800; letter-spacing:.18em; margin-bottom:14px; }
        .gallery-index { position:absolute; right:15px; bottom:12px; color:white; font-size:.78rem; font-weight:800; z-index:2; text-shadow:0 2px 8px #000; }
      `}</style>
    </section>
  );
}
