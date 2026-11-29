'use client';

import React from "react";
import { FaSolarPanel, FaBullseye, FaEye, FaDraftingCompass, FaTools, FaChartLine, FaCheckCircle } from "react-icons/fa";

const stats = [
  { number: "2020", label: "Year established" },
  { number: "~1,200", label: "Residential projects" },
  { number: "30+ MW", label: "Industrial rooftop solar" },
];

const capabilities = [
  { icon: <FaDraftingCompass />, title: "Project Implementation", text: "Engineering, site surveys, procurement, equipment supply, erection and commissioning." },
  { icon: <FaSolarPanel />, title: "Installation & Commissioning", text: "Residential and industrial solar project implementation across a range of system capacities." },
  { icon: <FaTools />, title: "Operations & Maintenance", text: "Performance monitoring, preventive and corrective maintenance, inspections and safety checks." },
  { icon: <FaChartLine />, title: "Consulting & Asset Management", text: "Solar consulting, system assessment, re-development and solar asset management." },
];

export default function Solar() {
  return (
    <section className="page-content solar-about-page">
      <div className="page-header">
        <div className="container position-relative">
          <div className="row justify-content-center text-center">
            <div className="col-lg-9">
              <span className="about-overline">WHO WE ARE</span>
              <h1>About Universal Solar Power Solutions</h1>
              <p>Practical engineering, reliable solar technology and a long-term commitment to a cleaner energy future.</p>
            </div>
          </div>
        </div>
      </div>
      <div className="container section-padding">
        <div className="row align-items-center g-4 mb-5">
          <div className="col-lg-6">
            <div className="glass-card story-card h-100">
              <span className="about-kicker">OUR STORY</span>
              <h2 className="mb-4">Built around better energy.</h2>
              <p>Universal Solar Power Solutions was established in 2020 as a project implementation firm working across mechanical, electrical and renewable energy. Our work includes installation and commissioning, operation and maintenance, consulting and solar asset management.</p>
              <p className="mb-0">We have successfully installed and commissioned nearly 1,200 residential projects of various capacities, along with more than 30 MW of rooftop solar power plants in industries.</p>
            </div>
          </div>
          <div className="col-lg-6"><div className="solar-about-image"><div className="solar-about-image-caption"><span className="solar-about-icon"><FaSolarPanel /></span><div><strong>Energy for what’s next</strong><small>Residential · Commercial · Industrial</small></div></div></div></div>
        </div>
        <div className="row g-4 mb-5">
          <div className="col-lg-6"><div className="glass-card purpose-card h-100"><span className="purpose-icon"><FaBullseye /></span><span className="about-kicker">WHY WE EXIST</span><h3>Our Mission</h3><p className="mb-0">To provide innovative, cost-efficient and reliable solar energy solutions that empower residential and commercial customers to adopt clean, renewable energy. Through expert installation, quality products and dependable support, we make solar energy easier to access while fostering a more sustainable future.</p></div></div>
          <div className="col-lg-6"><div className="glass-card purpose-card h-100"><span className="purpose-icon vision"><FaEye /></span><span className="about-kicker">WHERE WE’RE GOING</span><h3>Our Vision</h3><p className="mb-0">To lead in delivering sustainable and renewable energy solutions that empower communities. We aim to transform residential and commercial buildings with efficient solar installations that reduce carbon footprints, lower energy costs and make clean, affordable energy more accessible.</p></div></div>
        </div>
        <div className="row g-3 mb-5">
          {stats.map((stat) => <div className="col-6 col-lg-4" key={stat.label}><div className="stats-card h-100"><div className="stats-number">{stat.number}</div><h6 className="mb-0">{stat.label}</h6></div></div>)}
        </div>
        <div className="text-center mb-4"><span className="about-kicker">OUR CAPABILITIES</span><h2 className="section-title mb-2">Support across the solar lifecycle.</h2><p className="text-muted">From project planning to ongoing performance care.</p></div>
        <div className="row g-4">{capabilities.map((item) => <div className="col-md-6 col-lg-3" key={item.title}><article className="capability-card h-100"><span className="capability-icon">{item.icon}</span><h3>{item.title}</h3><p>{item.text}</p><span className="capability-check"><FaCheckCircle /> Company capability</span></article></div>)}</div>
      </div>
      <style jsx>{`
        .about-overline,.about-kicker { color:#f4bd39; font-size:.72rem; font-weight:800; letter-spacing:.17em; display:inline-block; margin-bottom:13px; }
        .about-kicker { color:#39856b; }
        .story-card { padding:clamp(26px,4vw,46px); }
        .story-card h2,.purpose-card h3 { font-weight:800; }
        .solar-about-image { min-height:430px; height:100%; border-radius:28px; overflow:hidden; position:relative; background:linear-gradient(180deg,rgba(7,33,48,.04),rgba(7,33,48,.67)),url('/solar-hero-premium.webp') center/cover; box-shadow:0 24px 65px rgba(10,38,57,.16); }
        .solar-about-image-caption { position:absolute; bottom:24px; left:24px; right:24px; padding:18px; display:flex; align-items:center; gap:14px; color:#fff; border:1px solid rgba(255,255,255,.24); background:rgba(255,255,255,.15); backdrop-filter:blur(18px); border-radius:18px; }
        .solar-about-image-caption strong,.solar-about-image-caption small { display:block; }
        .solar-about-image-caption small { color:rgba(255,255,255,.76); }
        .solar-about-icon,.purpose-icon { width:54px; height:54px; display:grid; place-items:center; border-radius:16px; background:#f4bd39; color:#123b57; font-size:1.4rem; flex-shrink:0; }
        .purpose-card { padding:32px; }
        .purpose-icon { margin-bottom:20px; background:rgba(44,145,185,.12); color:#2c91b9; }
        .purpose-icon.vision { background:rgba(57,133,107,.12); color:#39856b; }
        .capability-card { height:100%; padding:26px 23px; background:rgba(255,255,255,.78); border:1px solid rgba(18,59,87,.09); border-radius:22px; box-shadow:0 15px 38px rgba(10,38,57,.07); }
        .capability-icon { display:grid; place-items:center; width:48px; height:48px; border-radius:14px; color:#123b57; background:#f4bd39; font-size:1.2rem; margin-bottom:18px; }
        .capability-card h3 { font-size:1.05rem; font-weight:800; }
        .capability-card p { min-height:112px; font-size:.88rem; }
        .capability-check { display:flex; align-items:center; gap:7px; color:#39856b; font-size:.72rem; font-weight:800; }
        @media(max-width:767px){ .solar-about-image{min-height:320px;} .purpose-card{padding:25px;} .capability-card p{min-height:0;} }
      `}</style>
    </section>
  );
}
