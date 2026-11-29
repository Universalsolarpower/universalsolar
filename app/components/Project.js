import React from 'react';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';

const featured = [
  { image: '/project1.jpeg', title: 'Residential rooftop solar', tag: 'RESIDENTIAL' },
  { image: '/project2.jpeg', title: 'Industrial rooftop solar', tag: 'INDUSTRIAL' },
  { image: '/project3.jpeg', title: 'Solar project installation', tag: 'PROJECT DELIVERY' },
];

export default function Project() {
  return (
    <section id="projects" className="section projects-section premium-projects reference-projects">
      <div className="container reference-project-layout">
        <div className="reference-project-intro">
          <span className="section-kicker"><span /> OUR PROJECTS</span>
          <h2 className="section-title">Real projects.<br/><em>Real impact.</em></h2>
          <p>From homes to large industries, our solar installations support cleaner energy and practical savings across Tamil Nadu.</p>
          <a href="/projects" className="project-intro-button">View all projects <ArrowUpRight size={17}/></a>
        </div>
        <div className="reference-project-gallery">
          {featured.map((item, index) => (
            <a href="/projects" className="reference-project-tile" key={item.image} aria-label={`View ${item.title} in project gallery`}>
              <Image src={item.image} alt={item.title} fill sizes="(max-width: 767px) 100vw, (max-width: 1199px) 33vw, 25vw" />
              <span className="reference-project-tile-meta"><small>0{index + 1} · {item.tag}</small><strong>{item.title}</strong></span>
              <span className="reference-project-tile-arrow"><ArrowUpRight size={18}/></span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
