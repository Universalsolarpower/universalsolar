import React from 'react';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';

const featured = [
  { image: '/project1.jpeg', type: 'RESIDENTIAL', title: 'Residential rooftop installation' },
  { image: '/project2.jpeg', type: 'INDUSTRIAL', title: 'Industrial rooftop solar' },
  { image: '/project3.jpeg', type: 'SOLAR INSTALLATION', title: 'Solar project execution' },
];

export default function Project() {
  return (
    <section id="projects" className="section projects-section premium-projects">
      <div className="container">
        <div className="section-heading projects-heading">
          <div>
            <span className="section-kicker section-kicker-light"><span></span> PROJECT GALLERY</span>
            <h2 className="section-title text-start">Real installations.<br/><em>Practical impact.</em></h2>
            <p className="projects-intro-copy">A glimpse of solar installation photography from the Universal Solar project gallery.</p>
          </div>
          <a href="/projects" className="projects-view-all">View all projects <ArrowUpRight size={17} /></a>
        </div>
        <div className="row g-3">
          {featured.map((item, index) => (
            <div className="col-md-6 col-xl-4" key={item.image}>
              <article className="project-card project-photo-card premium-project-card">
                <div className="project-image">
                  <Image src={item.image} alt={item.title} fill sizes="(max-width: 767px) 100vw, (max-width: 1200px) 50vw, 33vw" />
                  <span className="project-index">0{index + 1}</span>
                  <span className="project-image-shade" />
                </div>
                <div className="project-content">
                  <span className="project-type">{item.type}</span>
                  <h3>{item.title}</h3>
                  <span className="project-card-arrow"><ArrowUpRight size={19} /></span>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
