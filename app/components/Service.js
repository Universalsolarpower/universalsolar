import React from 'react';
import Image from 'next/image';
import { ArrowUpRight, Factory, House, Settings2 } from 'lucide-react';

const services = [
  {
    title: 'Residential Solar',
    category: 'FOR YOUR HOME',
    description: 'Clean, cost-effective power solutions for your home.',
    image: '/project1.jpeg',
    icon: <House size={20} />,
  },
  {
    title: 'Commercial Solar',
    category: 'FOR YOUR BUSINESS',
    description: 'Reduce operational costs with dependable solar energy.',
    image: '/project2.jpeg',
    icon: <Factory size={20} />,
  },
  {
    title: 'Industrial Rooftop Solar',
    category: 'FOR INDUSTRY',
    description: 'High-capacity rooftop solar solutions for industrial sites.',
    image: '/project3.jpeg',
    icon: <Factory size={20} />,
  },
  {
    title: 'O&M & Asset Management',
    category: 'LONG-TERM SUPPORT',
    description: 'Keep your solar plant efficient, monitored and long-lasting.',
    image: '/project4.jpeg',
    icon: <Settings2 size={20} />,
  },
];

export default function Service() {
  return (
    <section id="services" className="section services-home-section premium-services reference-services">
      <div className="container">
        <div className="reference-centered-heading">
          <span className="section-kicker"><span /> OUR SERVICES <span /></span>
          <h2 className="section-title">Complete solar solutions for every need.</h2>
          <p>From homes and businesses to large industrial rooftops, our team supports your solar journey.</p>
        </div>
        <div className="row g-3 service-grid">
          {services.map((service, index) => (
            <div className="col-6 col-xl-3" key={service.title}>
              <article className="service-card service-card-visual premium-service-card reference-service-card">
                <div className="service-card-photo">
                  <Image src={service.image} alt={service.title} fill sizes="(max-width: 575px) 50vw, (max-width: 1199px) 50vw, 25vw" />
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
        <div className="services-detail-note">
          <span>PROJECT CAPABILITIES</span>
          <p>Our delivery work includes EPC, installation and commissioning, operation and maintenance, re-engineering, consulting and solar asset management.</p>
          <a href="/service">Explore our capabilities <ArrowUpRight size={16}/></a>
        </div>
      </div>
    </section>
  );
}
