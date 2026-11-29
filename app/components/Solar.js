import React from 'react';
import Image from 'next/image';
import { TeamSection } from './HomeJourney';
import { ArrowUpRight, Eye, Target, Wrench, Sun, ClipboardCheck, TrendingUp } from 'lucide-react';

const stats = [
  { number: '2020', label: 'Year established' },
  { number: 'Nearly 1,200', label: 'Residential installations' },
  { number: '30+ MW', label: 'Industrial rooftop solar' },
];

const capabilities = [
  { icon: <ClipboardCheck size={21} />, title: 'Project implementation', text: 'Engineering, site surveys, procurement, equipment supply, erection and commissioning.' },
  { icon: <Sun size={21} />, title: 'Installation & commissioning', text: 'Residential and industrial solar project implementation across a range of system capacities.' },
  { icon: <Wrench size={21} />, title: 'Operations & maintenance', text: 'Performance monitoring, preventive and corrective maintenance, inspections and safety checks.' },
  { icon: <TrendingUp size={21} />, title: 'Consulting & asset management', text: 'Solar consulting, system assessment, re-development and solar asset management.' },
];

export default function Solar() {
  return (
    <main className="page-content premium-inner-page about-page">
      <section className="page-header premium-page-hero">
        <div className="container">
          <span className="section-kicker section-kicker-light"><span></span> WHO WE ARE</span>
          <h1>Engineering a more <em>sustainable tomorrow.</em></h1>
          <p>Universal Solar Power Solutions brings practical engineering, reliable solar project delivery and ongoing support together.</p>
        </div>
      </section>
      <section className="section inner-story-section">
        <div className="container">
          <div className="row g-5 align-items-center">
            <div className="col-lg-6">
              <div className="inner-story-image">
                <Image src="/project8.jpeg" alt="Solar installation project" fill sizes="(max-width: 991px) 100vw, 50vw" />
                <div className="inner-story-image-note"><span><Sun size={20}/></span><strong>Powering progress</strong><small>One project at a time.</small></div>
              </div>
            </div>
            <div className="col-lg-6">
              <span className="section-kicker"><span></span> OUR STORY</span>
              <h2 className="section-title text-start">Your partner in the <em>solar transition.</em></h2>
              <p>Established in 2020, Universal Solar Power Solutions is a project implementation firm working across mechanical, electrical and renewable energy. Our work includes installation and commissioning, operation and maintenance, consulting and solar asset management.</p>
              <p>The company has successfully installed and commissioned nearly 1,200 residential projects of various capacities, along with more than 30 MW of rooftop solar power plants in industries.</p>
              <a href="/contact" className="text-link-arrow">Talk to our team <ArrowUpRight size={17}/></a>
            </div>
          </div>
          <div className="row g-3 about-stat-grid">
            {stats.map((stat) => <div className="col-6 col-lg-4" key={stat.label}><div className="about-stat-card"><strong>{stat.number}</strong><span>{stat.label}</span></div></div>)}
          </div>
        </div>
      </section>
      <section className="mission-vision-section">
        <div className="container">
          <div className="row g-3">
            <div className="col-lg-6"><article className="purpose-card premium-purpose-card"><span className="purpose-icon"><Target size={23}/></span><span className="section-kicker"><span></span> WHY WE EXIST</span><h2>Our mission</h2><p>To provide innovative, cost-efficient and reliable solar energy solutions that empower residential and commercial customers to adopt clean, renewable energy. Through expert installation, quality products and dependable support, we make solar energy easier to access while fostering a more sustainable future.</p></article></div>
            <div className="col-lg-6"><article className="purpose-card premium-purpose-card"><span className="purpose-icon vision"><Eye size={23}/></span><span className="section-kicker"><span></span> WHERE WE’RE GOING</span><h2>Our vision</h2><p>To lead in delivering sustainable and renewable energy solutions that empower communities. We aim to transform residential and commercial buildings with efficient solar installations that reduce carbon footprints, lower energy costs and make clean, affordable energy more accessible.</p></article></div>
          </div>
        </div>
      </section>
      <section className="section capability-section">
        <div className="container">
          <div className="section-heading">
            <div><span className="section-kicker"><span></span> OUR CAPABILITIES</span><h2 className="section-title text-start">Support across the <em>solar lifecycle.</em></h2></div>
            <p>From project planning to ongoing performance care, our services are focused on practical delivery and long-term operation.</p>
          </div>
          <div className="row g-3">{capabilities.map((item, index) => <div className="col-md-6 col-xl-3" key={item.title}><article className="capability-card premium-capability-card"><span className="capability-number">0{index + 1}</span><span className="capability-icon">{item.icon}</span><h3>{item.title}</h3><p>{item.text}</p></article></div>)}</div>
        </div>
      </section>
      <TeamSection />
    </main>
  );
}
