'use client';

import React from 'react';
import Image from 'next/image';
import { FaSolarPanel, FaWrench, FaChartLine, FaCompass } from 'react-icons/fa';

const services = [
  {
    title: 'Engineering, Procurement & Construction',
    short: 'EPC Solutions',
    description: 'End-to-end project delivery covering engineering design, site surveys, procurement, equipment supply, erection and commissioning.',
    image: '/project1.jpeg',
    icon: <FaSolarPanel size={25} />,
  },
  {
    title: 'Operation & Maintenance',
    short: 'O&M Services',
    description: 'Performance monitoring, inverter checks, preventive and corrective maintenance, thermographic inspections and safety reviews.',
    image: '/project2.jpeg',
    icon: <FaWrench size={25} />,
  },
  {
    title: 'Re-engineering & Re-development',
    short: 'System Optimization',
    description: 'System assessments, refurbishment, design updates and replacement planning to improve existing solar installations.',
    image: '/project3.jpeg',
    icon: <FaChartLine size={25} />,
  },
  {
    title: 'Consulting & Solar Asset Management',
    short: 'Project Advisory',
    description: 'Consulting and solar asset management support for customers planning, operating or improving renewable energy projects.',
    image: '/project4.jpeg',
    icon: <FaCompass size={25} />,
  },
];

export default function Service() {
  return (
    <section id="services" className="section services-home-section">
      <div className="container">
        <div className="row justify-content-between align-items-end mb-5">
          <div className="col-lg-8">
            <span className="service-kicker">WHAT WE DO</span>
            <h2 className="section-title text-start mb-2">Solar expertise, from start to long-term support.</h2>
            <p className="mb-0">A focused set of engineering and operational services to support your solar project lifecycle.</p>
          </div>
          <div className="col-lg-3 text-lg-end mt-3 mt-lg-0"><a href="/service" className="services-all-link">View all services ↗</a></div>
        </div>
        <div className="row g-4">
          {services.map((service) => (
            <div className="col-md-6 col-lg-3" key={service.short}>
              <article className="service-card service-card-visual h-100">
                <div className="service-card-photo">
                  <Image src={service.image} alt="Solar installation project photography" fill sizes="(max-width: 768px) 100vw, 25vw" />
                </div>
                <div className="service-card-body">
                  <span className="service-card-icon">{service.icon}</span>
                  <span className="service-card-label">{service.short}</span>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <a href="/service" className="service-card-link">Explore service <span>↗</span></a>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
      <style jsx>{`
        .service-kicker { color:#39856b; font-size:.72rem; font-weight:800; letter-spacing:.16em; display:inline-block; margin-bottom:12px; }
        .services-home-section .section-title { margin-left:0; max-width:790px; font-size:clamp(2rem,3.8vw,2.8rem); }
        .services-all-link { color:#123b57; font-weight:800; text-decoration:none; border-bottom:1px solid #f4bd39; padding-bottom:6px; }
        .service-card-visual { padding:0; overflow:hidden; text-align:left; margin:0; border-radius:24px; }
        .service-card-photo { height:185px; position:relative; overflow:hidden; background:#dce9e7; }
        .service-card-photo :global(img) { object-fit:cover; transition:transform .5s ease; }
        .service-card-visual:hover .service-card-photo :global(img) { transform:scale(1.05); }
        .service-card-body { padding:26px 23px 24px; position:relative; }
        .service-card-icon { width:46px; height:46px; border-radius:14px; display:grid; place-items:center; color:#123b57; background:#f4bd39; margin-top:-48px; margin-bottom:18px; position:relative; border:4px solid rgba(255,255,255,.94); }
        .service-card-label { color:#39856b; text-transform:uppercase; letter-spacing:.13em; font-size:.66rem; font-weight:800; }
        .service-card-body h3 { font-size:1.12rem; font-weight:800; margin:9px 0 10px; letter-spacing:-.025em; }
        .service-card-body p { font-size:.88rem; line-height:1.72; min-height:118px; margin-bottom:18px; }
        .service-card-link { color:#123b57; text-decoration:none; display:inline-flex; gap:12px; align-items:center; font-size:.86rem; font-weight:800; border-bottom:1px solid #f4bd39; padding-bottom:5px; }
        .service-card-link:hover { color:#39856b; gap:17px; }
        @media(max-width:767px){ .service-card-photo{height:200px;} .service-card-body p{min-height:0;} }
      `}</style>
    </section>
  );
}
