"use client";
import React, { useMemo, useState } from "react";
import Image from "next/image";

const projects = [
  { id: 1, category: "residential", title: "Green Valley Residential Complex", description: "Complete solar installation for 200 residential units, featuring advanced battery storage and smart grid integration.", capacity: "5.2 MW", status: "completed", image: "/project1.jpeg" },
  { id: 2, category: "commercial", title: "TechCorp Headquarters", description: "Rooftop solar system with energy management system, reducing corporate carbon footprint by 80%.", capacity: "2.8 MW", status: "completed", image: "/project2.jpeg" },
  { id: 3, category: "industrial", title: "Manufacturing Plant Solar Array", description: "Large-scale ground-mounted solar installation powering heavy industrial operations with 24/7 clean energy.", capacity: "15.5 MW", status: "ongoing", image: "/project3.jpeg" },
  { id: 4, category: "utility", title: "Sunrise Solar Farm", description: "Utility-scale solar farm providing clean energy to 50,000 homes with advanced tracking systems.", capacity: "100 MW", status: "completed", image: "/project4.jpeg" },
  { id: 5, category: "residential", title: "Eco Village Community", description: "Sustainable housing development with integrated solar panels, EV charging stations, and energy storage.", capacity: "3.7 MW", status: "ongoing", image: "/project5.jpeg" },
  { id: 6, category: "commercial", title: "Shopping Mall Solar Canopy", description: "Innovative solar canopy installation providing shade for parking while generating clean energy for the mall.", capacity: "4.2 MW", status: "completed", image: "/project6.jpeg" },
  { id: 7, category: "utility", title: "Desert Solar Installation", description: "Massive desert solar farm with concentrated solar power technology and molten salt storage system.", capacity: "250 MW", status: "ongoing", image: "/project7.jpeg" },
  { id: 8, category: "industrial", title: "Port Authority Solar Grid", description: "Maritime solar installation powering port operations with floating solar panels and shore power systems.", capacity: "8.9 MW", status: "completed", image: "/project8.jpeg" }
];
const filters = [
  { key: "all", label: "All Projects" },
  { key: "residential", label: "Residential" },
  { key: "commercial", label: "Commercial" },
  { key: "industrial", label: "Industrial" },
  { key: "utility", label: "Utility Scale" }
];

export default function SalesProjectsPage() {
  const [activeFilter, setActiveFilter] = useState("all");
  const filteredProjects = useMemo(
    () => activeFilter === "all" ? projects : projects.filter((project) => project.category === activeFilter),
    [activeFilter]
  );

  return (
    <div className="projects-page">
      <section className="page-header">
        <div className="container">
          <div className="row justify-content-center text-center"><div className="col-lg-9">
            <span className="projects-overline">OUR EXPERIENCE IN ACTION</span>
            <h1>Solar Projects</h1>
            <p>Explore solar installations and clean-energy solutions across residential, commercial and industrial environments.</p>
          </div></div>
        </div>
      </section>
      <section className="container section-padding">
        <div className="projects-intro">
          <div><span className="projects-kicker">PROJECT PORTFOLIO</span><h2 className="h3 mb-2">Built for real-world impact.</h2><p className="mb-0">Browse the portfolio by project type.</p></div>
          <div className="projects-count"><strong>{filteredProjects.length.toString().padStart(2, "0")}</strong><span>Projects shown</span></div>
        </div>
        <div className="projects-filters" role="group" aria-label="Filter projects">
          {filters.map((filter) => <button key={filter.key} type="button" onClick={() => setActiveFilter(filter.key)} className={activeFilter === filter.key ? "active" : ""} aria-pressed={activeFilter === filter.key}>{filter.label}</button>)}
        </div>
        <div className="row g-4">
          {filteredProjects.map((project) => (
            <div key={project.id} className="col-md-6 col-lg-4">
              <article className="portfolio-project-card h-100">
                <div className="portfolio-project-image">
                  <Image src={project.image} alt={project.title} fill sizes="(max-width: 768px) 100vw, 33vw" />
                  <span className={`project-status ${project.status}`}>{project.status === "completed" ? "Completed" : "Ongoing"}</span>
                </div>
                <div className="portfolio-project-body">
                  <span className="project-category">{project.category}</span>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="project-capacity"><span>Installed capacity</span><strong>{project.capacity}</strong></div>
                </div>
              </article>
            </div>
          ))}
        </div>
      </section>
      <style jsx>{`
        .projects-overline { color:#f4bd39; font-size:.72rem; font-weight:800; letter-spacing:.17em; }
        .projects-page .page-header h1 { margin-top:12px; }
        .projects-intro { display:flex; justify-content:space-between; align-items:end; gap:20px; margin-bottom:28px; }
        .projects-intro h2 { font-weight:800; color:#123b57; }
        .projects-intro p { color:#637782; }
        .projects-kicker { display:block; color:#39856b; font-size:.72rem; font-weight:800; letter-spacing:.15em; margin-bottom:10px; }
        .projects-count { display:flex; align-items:center; gap:12px; padding:12px 17px; border:1px solid rgba(18,59,87,.1); background:rgba(255,255,255,.68); border-radius:16px; color:#637782; font-size:.82rem; }
        .projects-count strong { font:800 1.7rem 'Manrope',sans-serif; color:#123b57; }
        .projects-filters { display:flex; flex-wrap:wrap; gap:9px; margin-bottom:30px; }
        .projects-filters button { border:1px solid rgba(18,59,87,.13); color:#345363; background:rgba(255,255,255,.72); border-radius:99px; padding:10px 17px; font-size:.85rem; font-weight:700; transition:.2s ease; }
        .projects-filters button:hover,.projects-filters button.active { background:#123b57; color:#fff; border-color:#123b57; }
        .portfolio-project-card { overflow:hidden; background:rgba(255,255,255,.78); border:1px solid rgba(255,255,255,.9); border-radius:23px; box-shadow:0 14px 40px rgba(10,38,57,.08); transition:transform .25s ease,box-shadow .25s ease; }
        .portfolio-project-card:hover { transform:translateY(-6px); box-shadow:0 22px 50px rgba(10,38,57,.14); }
        .portfolio-project-image { height:220px; position:relative; overflow:hidden; background:#dce9e7; }
        .portfolio-project-image :global(img) { object-fit:cover; transition:transform .5s ease; }
        .portfolio-project-card:hover .portfolio-project-image :global(img) { transform:scale(1.05); }
        .project-status { position:absolute; z-index:1; top:14px; left:14px; padding:7px 11px; border-radius:99px; background:rgba(255,255,255,.9); color:#235d4a; font-size:.7rem; font-weight:800; backdrop-filter:blur(10px); }
        .project-status.ongoing { color:#885e13; }
        .portfolio-project-body { padding:24px; }
        .project-category { color:#39856b; font-size:.7rem; font-weight:800; text-transform:uppercase; letter-spacing:.13em; }
        .portfolio-project-body h3 { font-size:1.2rem; font-weight:800; margin:9px 0 10px; }
        .portfolio-project-body p { font-size:.9rem; line-height:1.7; min-height:92px; }
        .project-capacity { padding-top:14px; border-top:1px solid rgba(18,59,87,.1); display:flex; justify-content:space-between; align-items:center; color:#637782; font-size:.8rem; }
        .project-capacity strong { color:#123b57; font:800 1.1rem 'Manrope',sans-serif; }
        @media(max-width:575px) { .projects-intro{align-items:start;flex-direction:column;} .projects-count{align-self:stretch;justify-content:space-between;} .portfolio-project-body p{min-height:0;} .projects-filters{gap:7px;} .projects-filters button{padding:9px 13px;font-size:.78rem;} }
      `}</style>
    </div>
  );
}
