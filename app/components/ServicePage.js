'use client';

import React from 'react';
import Image from 'next/image';
import { FaDraftingCompass, FaHammer, FaCogs, FaLaptop, FaTools, FaCheck, FaPhone } from 'react-icons/fa';

const serviceList = [
  {
    icon: <FaDraftingCompass size={30} />,
    image: '/project1.jpeg',
    title: 'Engineering, Procurement & Construction (EPC)',
    desc: 'Complete EPC solutions from design to commissioning for solar plants.',
    points: ['Engineering design & consulting services', 'Site survey', 'Material procurement', 'Supply of equipment', 'Civil planning & procurement', 'Erection', 'Commissioning'],
  },
  {
    icon: <FaLaptop size={30} />,
    image: '/project2.jpeg',
    title: 'Operation & Maintenance (O&M)',
    desc: 'Supporting solar system performance and longevity through structured O&M services.',
    points: ['Performance monitoring', 'Remote monitoring', 'Inverter monitoring and data logging', 'Grid connection checks', 'Preventive & corrective maintenance', 'Thermographic inspections', 'Performance evaluation and safety checks'],
  },
  {
    icon: <FaTools size={30} />,
    image: '/project3.jpeg',
    title: 'Re-engineering & Re-development',
    desc: 'Review and improve existing solar systems through assessment, upgrades and refurbishment.',
    points: ['System assessment', 'Design and implementation', 'Testing & commissioning', 'Refurbishing monitoring and maintenance systems', 'Performance optimization', 'Replacement planning for materials and components'],
  },
];

const processList = [
  { icon: <FaPhone size={26} />, title: '1. Consultation', desc: 'Discuss your site, energy requirements and project goals with our team.' },
  { icon: <FaDraftingCompass size={26} />, title: '2. Design & Planning', desc: 'Prepare engineering, site and procurement plans suited to the project.' },
  { icon: <FaHammer size={26} />, title: '3. Execution', desc: 'Coordinate procurement, construction, installation and quality checks.' },
  { icon: <FaCogs size={26} />, title: '4. Commissioning', desc: 'Complete commissioning and handover, with ongoing operations support where required.' },
];

export default function ServicePage() {
  return (
    <section id="services" className="page-content services-page">
      <div className="page-header">
        <div className="container"><div className="row justify-content-center text-center"><div className="col-lg-8">
          <span className="services-overline">ENGINEERING • DELIVERY • SUPPORT</span>
          <h1>Solar Services</h1>
          <p>Comprehensive EPC, O&M and re-engineering capabilities to support solar projects through their lifecycle.</p>
        </div></div></div>
      </div>
      <div className="container section-padding">
        <div className="row g-4">
          {serviceList.map((service) => (
            <div className="col-lg-4 col-md-6" key={service.title}>
              <article className="service-page-card h-100">
                <div className="service-page-photo"><Image src={service.image} alt="Solar installation project photography" fill sizes="(max-width: 768px) 100vw, 33vw" /></div>
                <div className="service-page-card-body">
                  <div className="service-page-icon">{service.icon}</div>
                  <h2>{service.title}</h2><p>{service.desc}</p>
                  <ul className="list-unstyled mt-3">{service.points.map((point) => <li key={point}><FaCheck className="text-success" /> {point}</li>)}</ul>
                </div>
              </article>
            </div>
          ))}
        </div>
        <div className="row mt-5"><div className="col-12 text-center mb-4">
          <span className="services-overline-dark">A CLEAR PROJECT FLOW</span><h2 className="section-title mb-2">Our Process</h2><p className="text-muted">A connected approach from the first conversation to commissioning.</p>
        </div></div>
        <div className="row g-4">{processList.map((step) => (
          <div className="col-lg-3 col-md-6" key={step.title}><article className="glass-card process-card h-100 text-center"><div className="process-icon">{step.icon}</div><h3>{step.title}</h3><p>{step.desc}</p></article></div>
        ))}</div>
      </div>
      <style jsx>{`
        .services-overline { color:#f4bd39; font-size:.72rem; font-weight:800; letter-spacing:.16em; }
        .services-overline-dark { color:#39856b; font-size:.72rem; font-weight:800; letter-spacing:.16em; }
        .service-page-card { overflow:hidden; background:rgba(255,255,255,.8); border:1px solid rgba(18,59,87,.08); border-radius:25px; box-shadow:0 16px 42px rgba(10,38,57,.08); }
        .service-page-photo { height:205px; position:relative; overflow:hidden; background:#dce9e7; }
        .service-page-photo :global(img) { object-fit:cover; transition:transform .5s ease; }
        .service-page-card:hover .service-page-photo :global(img) { transform:scale(1.05); }
        .service-page-card-body { padding:26px; }
        .service-page-icon,.process-icon { width:54px; height:54px; display:grid; place-items:center; color:#123b57; background:#f4bd39; border:4px solid white; border-radius:17px; margin-top:-52px; margin-bottom:17px; position:relative; font-size:1.2rem; }
        .service-page-card h2 { font-size:1.2rem; font-weight:800; }
        .service-page-card p,.process-card p { font-size:.9rem; line-height:1.75; }
        .service-page-card li { padding:6px 0; color:#637782; font-size:.86rem; line-height:1.5; }
        .service-page-card li :global(svg) { margin-right:6px; }
        .process-card { padding:28px 23px; }
        .process-icon { margin:0 auto 18px; border:0; }
        .process-card h3 { font-size:1.02rem; font-weight:800; }
        @media(max-width:767px) { .service-page-photo{height:190px;} .service-page-card-body{padding:22px;} }
      `}</style>
    </section>
  );
}
