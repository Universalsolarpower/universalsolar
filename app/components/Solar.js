import React from "react";
import { FaSolarPanel, FaBullseye, FaEye, FaUser, FaCheckCircle } from "react-icons/fa";

const stats = [
  { number: "5000+", label: "Happy Customers" },
  { number: "15MW+", label: "Solar Installed" },
  { number: "150+", label: "Cities Served" },
  { number: "5+", label: "Years Experience" },
];

const team = [
  { name: "Sabari Raja S", role: "CEO & Founder", desc: "15+ years in renewable energy with a passion for sustainable innovation." },
  { name: "Ganesh D", role: "Head of Engineering", desc: "Expert in solar technology design and implementation with 12+ years of experience." },
  { name: "Sabari Raja S", role: "Operations Director", desc: "Focused on seamless project execution and customer satisfaction across operations." },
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
          <div className="col-lg-6">
            <div className="solar-about-image">
              <div className="solar-about-image-caption">
                <span className="solar-about-icon"><FaSolarPanel /></span>
                <div><strong>Energy for what’s next</strong><small>Residential · Commercial · Industrial</small></div>
              </div>
            </div>
          </div>
        </div>

        <div className="row g-4 mb-5">
          <div className="col-lg-6">
            <div className="glass-card purpose-card h-100">
              <span className="purpose-icon"><FaBullseye /></span>
              <span className="about-kicker">WHY WE EXIST</span>
              <h3>Our Mission</h3>
              <p className="mb-0">To provide innovative, cost-efficient and reliable solar energy solutions that empower residential and commercial customers to adopt clean, renewable energy. Through expert installation, quality products and dependable support, we make solar energy easier to access while fostering a more sustainable future.</p>
            </div>
          </div>
          <div className="col-lg-6">
            <div className="glass-card purpose-card h-100">
              <span className="purpose-icon vision"><FaEye /></span>
              <span className="about-kicker">WHERE WE’RE GOING</span>
              <h3>Our Vision</h3>
              <p className="mb-0">To lead in delivering sustainable and renewable energy solutions that empower communities. We aim to transform residential and commercial buildings with efficient solar installations that reduce carbon footprints, lower energy costs and make clean, affordable energy more accessible.</p>
            </div>
          </div>
        </div>

        <div className="row g-3 mb-5">
          {stats.map((stat) => (
            <div className="col-6 col-lg-3" key={stat.label}>
              <div className="stats-card h-100">
                <div className="stats-number">{stat.number}</div>
                <h6 className="mb-0">{stat.label}</h6>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mb-4">
          <span className="about-kicker">THE PEOPLE BEHIND THE WORK</span>
          <h2 className="section-title mb-2">Meet Our Team</h2>
          <p className="text-muted">The experts behind our solar solutions.</p>
        </div>
        <div className="row g-4">
          {team.map((member, index) => (
            <div className="col-md-6 col-lg-4" key={`${member.name}-${index}`}>
              <div className="team-card h-100">
                <div className="team-photo"><FaUser size={46} /></div>
                <div className="team-info">
                  <h5>{member.name}</h5>
                  <span className="team-role">{member.role}</span>
                  <p className="mb-0">{member.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .about-overline,.about-kicker { color:#f4bd39; font-size:.72rem; font-weight:800; letter-spacing:.17em; display:inline-block; margin-bottom:13px; }
        .about-kicker { color:#39856b; }
        .story-card { padding:clamp(26px,4vw,46px); }
        .story-card h2,.purpose-card h3 { font-weight:800; }
        .solar-about-image { min-height:430px; height:100%; border-radius:28px; overflow:hidden; position:relative; background:linear-gradient(180deg,rgba(7,33,48,.04),rgba(7,33,48,.67)),url('/solar-panel.jpg') center/cover no-repeat; box-shadow:0 24px 65px rgba(10,38,57,.16); }
        .solar-about-image-caption { position:absolute; bottom:24px; left:24px; right:24px; padding:18px; display:flex; align-items:center; gap:14px; color:#fff; border:1px solid rgba(255,255,255,.24); background:rgba(255,255,255,.15); backdrop-filter:blur(18px); border-radius:18px; }
        .solar-about-image-caption strong,.solar-about-image-caption small { display:block; }
        .solar-about-image-caption small { color:rgba(255,255,255,.76); }
        .solar-about-icon,.purpose-icon { width:54px; height:54px; display:grid; place-items:center; border-radius:16px; background:#f4bd39; color:#123b57; font-size:1.4rem; flex-shrink:0; }
        .purpose-card { padding:32px; }
        .purpose-icon { margin-bottom:20px; background:rgba(44,145,185,.12); color:#2c91b9; }
        .purpose-icon.vision { background:rgba(57,133,107,.12); color:#39856b; }
        .team-role { display:inline-block; color:#39856b; font-weight:700; font-size:.85rem; margin-bottom:10px; }
        @media(max-width:767px){ .solar-about-image{min-height:320px;} .purpose-card{padding:25px;} }
      `}</style>
    </section>
  );
}
