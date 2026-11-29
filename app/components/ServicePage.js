import React from 'react';
import Image from 'next/image';
import { ArrowUpRight, ClipboardList, DraftingCompass, HardHat, Settings2, Check } from 'lucide-react';

const services = [
  {
    icon: <DraftingCompass size={23}/>,
    image: '/project3.jpeg',
    category: 'PLAN & DELIVER',
    title: 'Engineering, Procurement & Construction (EPC)',
    description: 'Complete EPC solutions from design to commissioning for solar plants.',
    points: ['Engineering design and consulting', 'Site surveys and planning', 'Material procurement and equipment supply', 'Erection and commissioning'],
  },
  {
    icon: <Settings2 size={23}/>,
    image: '/project4.jpeg',
    category: 'OPERATE & MAINTAIN',
    title: 'Operation & Maintenance (O&M)',
    description: 'Supporting solar system performance and longevity through structured O&M services.',
    points: ['Performance and remote monitoring', 'Inverter monitoring and data logging', 'Preventive and corrective maintenance', 'Thermographic inspections and safety checks'],
  },
  {
    icon: <HardHat size={23}/>,
    image: '/project5.jpeg',
    category: 'REVIEW & IMPROVE',
    title: 'Re-engineering & Re-development',
    description: 'Review and improve existing solar systems through assessment, upgrades and refurbishment.',
    points: ['System assessment and design', 'Testing and commissioning', 'Refurbishment of monitoring systems', 'Performance optimization and replacement planning'],
  },
  {
    icon: <Settings2 size={23}/>,
    image: '/project6.jpeg',
    category: 'ADVISE & MANAGE',
    title: 'Consulting & Solar Asset Management',
    description: 'Consulting and asset management support for customers planning, operating or improving renewable energy projects.',
    points: ['Solar project consulting', 'System and asset assessment', 'Performance and operational reviews', 'Solar asset management support'],
  },
];

const process = [
  { icon: <ClipboardList size={22}/>, title: 'Consultation', desc: 'Discuss your site, energy requirements and project goals with our team.' },
  { icon: <DraftingCompass size={22}/>, title: 'Design & planning', desc: 'Prepare engineering, site and procurement plans suited to the project.' },
  { icon: <HardHat size={22}/>, title: 'Execution', desc: 'Coordinate procurement, construction, installation and quality checks.' },
  { icon: <Check size={22}/>, title: 'Commissioning', desc: 'Complete commissioning and handover, with ongoing operations support where required.' },
];

export default function ServicePage() {
  return (
    <main className="page-content premium-inner-page services-page">
      <section className="page-header premium-page-hero">
        <div className="container">
          <span className="section-kicker section-kicker-light"><span></span> ENGINEERING · DELIVERY · SUPPORT</span>
          <h1>Solar services, <em>built around your needs.</em></h1>
          <p>Comprehensive EPC, O&M and re-engineering capabilities to support solar projects through their lifecycle.</p>
        </div>
      </section>
      <section className="section services-detail-section">
        <div className="container">
          <div className="row g-4">
            {services.map((service, index) => (
              <div className="col-lg-6 col-xl-3" key={service.title}>
                <article className="service-detail-card">
                  <div className="service-detail-image"><Image src={service.image} alt={service.title} fill sizes="(max-width: 991px) 100vw, 33vw"/><span>0{index + 1}</span></div>
                  <div className="service-detail-content">
                    <span className="service-detail-icon">{service.icon}</span>
                    <span className="section-kicker"><span></span> {service.category}</span>
                    <h2>{service.title}</h2>
                    <p>{service.description}</p>
                    <ul>{service.points.map((point) => <li key={point}><Check size={15}/>{point}</li>)}</ul>
                    <a href="/contact" className="text-link-arrow">Discuss this service <ArrowUpRight size={16}/></a>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="process-section">
        <div className="container">
          <div className="section-heading">
            <div><span className="section-kicker section-kicker-light"><span></span> HOW WE WORK</span><h2 className="section-title text-start">A clear path from <em>plan to performance.</em></h2></div>
            <p>Our project process is designed to keep work coordinated from the first conversation through commissioning.</p>
          </div>
          <div className="row g-3">{process.map((step,index) => <div className="col-6 col-lg-3" key={step.title}><article className="process-step"><span className="process-step-number">0{index+1}</span><span className="process-step-icon">{step.icon}</span><h3>{step.title}</h3><p>{step.desc}</p></article></div>)}</div>
        </div>
      </section>
    </main>
  );
}
