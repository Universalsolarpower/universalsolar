import React from 'react';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';

const images = [
  { src: '/project4.jpeg', size: 'gallery-wide', alt: 'Solar rooftop installation detail' },
  { src: '/project5.jpeg', size: '', alt: 'Solar installation project' },
  { src: '/project6.jpeg', size: '', alt: 'Solar project panels' },
  { src: '/project7.jpeg', size: '', alt: 'Rooftop solar project' },
  { src: '/project8.jpeg', size: 'gallery-wide', alt: 'Solar power installation' },
];

export default function Gallery() {
  return (
    <section id="portfolio" className="section gallery-section premium-gallery">
      <div className="container">
        <div className="section-heading gallery-heading">
          <div>
            <span className="section-kicker"><span></span> ON-SITE PHOTOGRAPHY</span>
            <h2 className="section-title text-start">A closer look at <em>our work.</em></h2>
          </div>
          <a href="/projects" className="text-link-arrow">Browse the gallery <ArrowUpRight size={17} /></a>
        </div>
        <div className="gallery-mosaic">
          {images.map((item, index) => (
            <a href="/projects" key={item.src} className={`gallery-tile ${item.size}`} aria-label={`Open project gallery, photo ${index + 1}`}>
              <Image src={item.src} alt={item.alt} fill sizes="(max-width: 767px) 50vw, 33vw" />
              <span className="gallery-tile-index">0{index + 1}</span>
              <span className="gallery-tile-arrow"><ArrowUpRight size={18} /></span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
