import React from 'react';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';

const galleryImages = [
  '/project1.jpeg', '/project2.jpeg', '/project3.jpeg',
  '/project4.jpeg', '/project5.jpeg', '/project6.jpeg',
  '/project7.jpeg', '/project8.jpeg', '/project9.jpeg',
];

export default function SalesProjectsPage() {
  return (
    <main className="page-content premium-inner-page projects-page">
      <section className="page-header premium-page-hero">
        <div className="container">
          <span className="section-kicker section-kicker-light"><span></span> OUR WORK IN ACTION</span>
          <h1>Solar installations.<br/><em>Captured on site.</em></h1>
          <p>Explore installation photography from Universal Solar Power Solutions and see how solar projects take shape across different sites.</p>
        </div>
      </section>
      <section className="section portfolio-section">
        <div className="container">
          <div className="row g-3 portfolio-proof-row">
            <div className="col-md-6"><div className="portfolio-proof-card"><strong>Nearly 1,200</strong><span>Residential projects installed and commissioned</span></div></div>
            <div className="col-md-6"><div className="portfolio-proof-card"><strong>30+ MW</strong><span>Rooftop solar power plants in industries</span></div></div>
          </div>
          <div className="section-heading portfolio-heading">
            <div><span className="section-kicker"><span></span> INSTALLATION PHOTOGRAPHY</span><h2 className="section-title text-start">A closer look at <em>our work.</em></h2></div>
            <span className="portfolio-count">09 <small>Gallery images</small></span>
          </div>
          <div className="portfolio-page-grid">
            {galleryImages.map((src,index) => (
              <article className="portfolio-page-card" key={src}>
                <div className="portfolio-page-image"><Image src={src} alt={`Universal Solar Power Solutions installation gallery photo ${index+1}`} fill sizes="(max-width: 575px) 50vw, (max-width: 991px) 50vw, 33vw"/><span>0{index+1}</span></div>
                <div className="portfolio-page-caption"><span>PROJECT GALLERY</span><h3>Installation photo {String(index+1).padStart(2,'0')}</h3><ArrowUpRight size={18}/></div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
