"use client";
import React from "react";
import Image from "next/image";

const galleryImages = [
  "/project1.jpeg", "/project2.jpeg", "/project3.jpeg",
  "/project4.jpeg", "/project5.jpeg", "/project6.jpeg",
  "/project7.jpeg", "/project8.jpeg", "/project9.jpeg",
];

export default function SalesProjectsPage() {
  return (
    <div className="projects-page">
      <section className="page-header">
        <div className="container">
          <div className="row justify-content-center text-center"><div className="col-lg-9">
            <span className="projects-overline">OUR WORK IN ACTION</span>
            <h1>Solar Project Gallery</h1>
            <p>Explore installation photography from Universal Solar Power Solutions and see how solar projects take shape across different sites.</p>
          </div></div>
        </div>
      </section>
      <section className="container section-padding">
        <div className="row align-items-stretch g-3 mb-5">
          <div className="col-md-6"><div className="project-proof-card"><strong>~1,200</strong><span>Residential projects installed and commissioned</span></div></div>
          <div className="col-md-6"><div className="project-proof-card"><strong>30+ MW</strong><span>Rooftop solar power plants in industries</span></div></div>
        </div>
        <div className="projects-intro">
          <div><span className="projects-kicker">INSTALLATION PHOTOGRAPHY</span><h2 className="h3 mb-2">A closer look at our work.</h2><p className="mb-0">The images below are selected from the company’s existing project gallery.</p></div>
          <div className="projects-count"><strong>09</strong><span>Gallery images</span></div>
        </div>
        <div className="row g-4">
          {galleryImages.map((src, index) => (
            <div key={src} className="col-6 col-lg-4">
              <article className="portfolio-project-card h-100">
                <div className="portfolio-project-image">
                  <Image src={src} alt={`Universal Solar Power Solutions installation gallery image ${index + 1}`} fill sizes="(max-width: 768px) 50vw, 33vw" />
                  <span className="project-image-index">0{index + 1}</span>
                </div>
                <div className="portfolio-project-body"><span className="project-category">PROJECT GALLERY</span><h3>Installation photo {String(index + 1).padStart(2, "0")}</h3><p className="mb-0">Solar project photography from the Universal Solar gallery.</p></div>
              </article>
            </div>
          ))}
        </div>
      </section>
      <style jsx>{`
        .projects-overline { color:#f4bd39; font-size:.72rem; font-weight:800; letter-spacing:.17em; }
        .projects-page .page-header h1 { margin-top:12px; }
        .project-proof-card { height:100%; min-height:150px; display:flex; flex-direction:column; justify-content:center; gap:8px; padding:27px 30px; border-radius:22px; background:linear-gradient(135deg,#0b2a3e,#195c68); color:white; box-shadow:0 18px 40px rgba(10,38,57,.12); }
        .project-proof-card strong { color:#f4bd39; font:800 clamp(2rem,4vw,2.8rem) 'Manrope',sans-serif; }
        .project-proof-card span { color:rgba(255,255,255,.8); font-size:.9rem; }
        .projects-intro { display:flex; justify-content:space-between; align-items:end; gap:20px; margin-bottom:28px; }
        .projects-intro h2 { font-weight:800; color:#123b57; }
        .projects-intro p { color:#637782; }
        .projects-kicker { display:block; color:#39856b; font-size:.72rem; font-weight:800; letter-spacing:.15em; margin-bottom:10px; }
        .projects-count { display:flex; align-items:center; gap:12px; padding:12px 17px; border:1px solid rgba(18,59,87,.1); background:rgba(255,255,255,.68); border-radius:16px; color:#637782; font-size:.82rem; }
        .projects-count strong { font:800 1.7rem 'Manrope',sans-serif; color:#123b57; }
        .portfolio-project-card { overflow:hidden; background:rgba(255,255,255,.78); border:1px solid rgba(255,255,255,.9); border-radius:23px; box-shadow:0 14px 40px rgba(10,38,57,.08); transition:transform .25s ease,box-shadow .25s ease; }
        .portfolio-project-card:hover { transform:translateY(-6px); box-shadow:0 22px 50px rgba(10,38,57,.14); }
        .portfolio-project-image { height:225px; position:relative; overflow:hidden; background:#dce9e7; }
        .portfolio-project-image :global(img) { object-fit:cover; transition:transform .5s ease; }
        .portfolio-project-card:hover .portfolio-project-image :global(img) { transform:scale(1.05); }
        .project-image-index { position:absolute; z-index:1; top:14px; left:14px; padding:7px 11px; border-radius:99px; background:rgba(255,255,255,.9); color:#123b57; font-size:.7rem; font-weight:800; backdrop-filter:blur(10px); }
        .portfolio-project-body { padding:20px 21px 22px; }
        .project-category { color:#39856b; font-size:.68rem; font-weight:800; text-transform:uppercase; letter-spacing:.13em; }
        .portfolio-project-body h3 { font-size:1.05rem; font-weight:800; margin:9px 0 8px; }
        .portfolio-project-body p { font-size:.86rem; line-height:1.65; }
        @media(max-width:575px) { .projects-intro{align-items:start;flex-direction:column;} .projects-count{align-self:stretch;justify-content:space-between;} .portfolio-project-image{height:160px;} .portfolio-project-body{padding:15px;} .portfolio-project-body h3{font-size:.92rem;} .portfolio-project-body p{font-size:.78rem;} }
      `}</style>
    </div>
  );
}
