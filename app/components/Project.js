import React from 'react';
import Image from 'next/image';

const featuredProjects = [
  {
    image: '/project1.jpeg',
    category: 'RESIDENTIAL',
    title: 'Residential Solar Installation',
    description: '5kW rooftop solar system for a residential home in Chennai, providing up to 80% energy savings.',
  },
  {
    image: '/project2.jpeg',
    category: 'COMMERCIAL',
    title: 'Commercial Solar Project',
    description: '100kW commercial solar installation for a manufacturing facility with a grid-tie system.',
  },
  {
    image: '/project3.jpeg',
    category: 'INDUSTRIAL',
    title: 'Industrial Solar Plant',
    description: '500kW solar power plant for an industrial complex with advanced monitoring systems.',
  },
];

export default function Project() {
  return (
    <section id="projects" className="section projects-section">
      <div className="container">
        <div className="row align-items-end mb-4">
          <div className="col-lg-8">
            <span className="projects-kicker">OUR WORK IN ACTION</span>
            <h2 className="section-title text-white text-start mb-0">Solar solutions made real.</h2>
          </div>
          <div className="col-lg-4 text-lg-end mt-3 mt-lg-0">
            <a href="/projects" className="projects-all-link">Explore all projects <span>↗</span></a>
          </div>
        </div>
        <div className="row g-4">
          {featuredProjects.map((project) => (
            <div className="col-lg-4 col-md-6" key={project.title}>
              <article className="project-card">
                <div className="project-image">
                  <Image src={project.image} alt={project.title} width={900} height={600} sizes="(max-width: 768px) 100vw, 33vw" />
                  <span className="project-image-tag">{project.category}</span>
                </div>
                <div className="project-content">
                  <h4>{project.title}</h4>
                  <p className="mb-0">{project.description}</p>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
      <style jsx>{`
        .projects-kicker { display:inline-block; color:#f4bd39; font-size:.72rem; font-weight:800; letter-spacing:.17em; margin-bottom:13px; }
        .projects-all-link { display:inline-flex; align-items:center; gap:13px; color:#fff; text-decoration:none; font-weight:700; border-bottom:1px solid #f4bd39; padding-bottom:7px; }
        .projects-all-link:hover { color:#f4bd39; gap:19px; }
        .project-image { position:relative; height:230px; overflow:hidden; }
        .project-image :global(img) { width:100%; height:100%; object-fit:cover; transition:transform .55s ease; }
        .project-card:hover .project-image :global(img) { transform:scale(1.06); }
        .project-image-tag { position:absolute; top:16px; left:16px; z-index:2; color:#17364a; background:rgba(255,255,255,.88); backdrop-filter:blur(10px); border-radius:99px; padding:7px 11px; font-size:.66rem; font-weight:800; letter-spacing:.12em; }
        .project-content h4 { font-size:1.22rem; margin-bottom:10px; }
        @media(max-width:767px) { .project-image { height:210px; } }
      `}</style>
    </section>
  );
}
