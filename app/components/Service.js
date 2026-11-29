import React from 'react';
import Image from 'next/image';
import { ArrowUpRight, Factory, Home, Settings2, Wrench } from 'lucide-react';

const services = [
  {
    title: 'Residential Solar',
    category: 'HOMES',
    description: 'Solar installation solutions designed around residential energy needs.',
    image: '/project1.jpeg',
    icon: <Home size={20} />,
  },
  {
    title: 'Industrial Rooftop Solar',
    category: 'INDUSTRY',
    description: 'Rooftop solar project delivery for industrial facilities and large sites.',
    image: '/project2.jpeg',
    icon: <Factory size={20} />,
  },
  {
    title: 'EPC Solutions',
    category: 'ENGINEERING & DELIVERY',
    description: 'Engineering, procurement, installation and commissioning support.',
    image: '/project3.jpeg',
    icon: <Wrench size={20} />,
  },
  {
    title: 'O&M and Asset Management',
    category: 'LONG-TERM SUPPORT',
    description: 'Operations, maintenance and solar asset management services.',
    image: '/project4.jpeg',
    icon: <Settings2 size={20} />,
  },
];

export default function Service() {
  return (
    <section id="services" className="section services-home-section premium-services">
      <div className="container">
        <div className="section-heading services-heading">
          <div>
            <span className="section-kicker"><span></span> WHAT WE DO</span>
            <h2 className="section-title text-start">Complete solar solutions for <em>every need.</em></h2>
          </div>
          <div className="services-heading-side">
            <p>From project engineering through installation and long-term support, our team helps customers make the move to solar with confidence.</p>
            <a href="/service" className="text-link-arrow">Explore all services <ArrowUpRight size={17} /></a>
          </div>
        </div>
        <div className="row g-3 service-grid">
          {services.map((service, index) => (
            <div className="col-sm-6 col-xl-3" key={service.title}>
              <article className="service-card service-card-visual premium-service-card">
                <div className="service-card-photo">
                  <Image src={service.image} alt={`${service.title} solar installation`} fill sizes="(max-width: 575px) 100vw, (max-width: 1200px) 50vw, 25vw" />
                  <span className="service-photo-index">0{index + 1}</span>
                </div>
                <div className="service-card-body">
                  <span className="service-card-icon">{service.icon}</span>
                  <span className="service-card-label">{service.category}</span>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <a href="/service" className="service-card-link" aria-label={`Explore ${service.title}`}><ArrowUpRight size={18} /></a>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
