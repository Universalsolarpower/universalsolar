'use client';

import React from 'react';
import Image from 'next/image';

const featured = [
  { image: '/project1.jpeg', title: 'Installation photo 01' },
  { image: '/project2.jpeg', title: 'Installation photo 02' },
  { image: '/project3.jpeg', title: 'Installation photo 03' },
];

export default function Project() {
  return (
    <section id="projects" className="section projects-section">
      <div className="container">
        <div className="row align-items-end mb-4">
          <div className="col-lg-8">
            <span className="projects-kicker">PROJECT GALLERY</span>
            <h2 className="section-title text-white text-start mb-0">Solar work, captured on site.</h2>
            <p className="text-white-50 mb-0 mt-3">A selection of installation photography from the Universal Solar project gallery.</p>
          </div>
          <div className="col-lg-4 text-lg-end mt-3 mt-lg-0">
            <a href="/projects" className="projects-all-link">Explore project gallery <span>↗</span></a>
          </div>
        </div>
        <div className="row g-4">
          {featured.map((item) => (
            <div className="col-lg-4 col-md-6" key={item.image}>
              <article className="project-card project-photo-card">
                <div className="project-image">
                  <Image src={item.image} alt={item.title} width={900} height={600} sizes="(max-width: 768px) 100vw, 33vw" />
                </div>
                <div className="project-content"><h4>{item.title}</h4><p className="mb-0">Universal Solar installation gallery</p></div>
              </article>
            </div>
          ))}
        </div>
      </div>
      <style jsx>{`
        .projects-kicker { display:inline-block; color:#f4bd39; font-size:.72rem; font-weight:800; letter-spacing:.17em; margin-bottom:13px; }
        .projects-all-link { display:inline-flex; align-items:center; gap:13px; color:#fff; text-decoration:none; font-weight:700; border-bottom:1px solid #f4bd39; padding-bottom:7px; }
        .projects-all-link:hover { color:#f4bd39; gap:19px; }
        .project-photo-card { height:auto; margin:0; overflow:hidden; }
        .project-photo-card .project-image { height:240px; padding:0; display:block; overflow:hidden; }
        .project-image :global(img) { width:100%; height:100%; object-fit:cover; transition:transform .55s ease; }
        .project-photo-card:hover .project-image :global(img) { transform:scale(1.05); }
        .project-content h4 { font-size:1.1rem; }
        @media(max-width:767px) { .project-photo-card .project-image { height:210px; } }
      `}</style>
    </section>
  );
}
