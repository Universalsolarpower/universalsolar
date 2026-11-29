import React from 'react';
import Image from 'next/image';
import { Facebook, Linkedin, Youtube, MapPin, Phone, Mail, Clock, ArrowRight, Zap } from 'lucide-react';

export default function Footer() {
  const quickLinks = [
    ['Home', '/'], ['About Us', '/about'], ['Services', '/service'], ['Projects', '/projects'], ['Contact', '/contact']
  ];
  const services = ['Engineering, Procurement & Construction (EPC)', 'Operation & Maintenance (O&M)', 'Re-engineering & Re-development', 'Battery Storage', 'Consultation'];

  return (
    <footer className="footer position-relative overflow-hidden">
      <div className="footer-glow footer-glow-one"></div><div className="footer-glow footer-glow-two"></div>
      <div className="container py-5 position-relative" style={{zIndex:2}}>
        <div className="row g-4 mb-5">
          <div className="col-lg-5 col-xl-5">
            <div className="modern-card p-4 rounded-4">
              <div className="d-flex align-items-center gap-3 mb-3">
                <Image src="/logo.png" width={62} height={54} alt="Universal Solar Power Solutions" style={{objectFit:'contain',background:'#fff',borderRadius:12,padding:4}} />
                <h3 className="h5 fw-bold mb-0 text-gradient">Universal Solar Power Solutions</h3>
              </div>
              <p className="text-light mb-4">Thoughtful engineering and dependable renewable energy solutions for homes, businesses and industry.</p>
              <div className="d-flex gap-2">
                {[{icon:Facebook,label:'Facebook'},{icon:Youtube,label:'YouTube'},{icon:Linkedin,label:'LinkedIn'}].map(({icon:Icon,label}) => (
                  <a key={label} href="#" aria-label={label} className="social-icon-modern"><Icon size={18}/></a>
                ))}
              </div>
            </div>
          </div>
          <div className="col-md-6 col-lg-3">
            <h5 className="fw-bold mb-4 footer-heading"><ArrowRight size={18}/> Explore</h5>
            <ul className="list-unstyled footer-list">{quickLinks.map(([label,href]) => <li key={label}><a href={href}>{label}</a></li>)}</ul>
          </div>
          <div className="col-md-6 col-lg-4">
            <h5 className="fw-bold mb-4 footer-heading"><Zap size={18}/> Our Services</h5>
            <ul className="list-unstyled footer-list">{services.map((service) => <li key={service}><a href="/service">{service}</a></li>)}</ul>
          </div>
        </div>
        <div className="footer-contact p-4 rounded-4 mb-5">
          <h5 className="fw-bold mb-4 footer-heading"><MapPin size={19}/> Contact Information</h5>
          <div className="row g-4">
            <div className="col-md-4 d-flex gap-3"><MapPin className="footer-icon"/><div><strong>Address</strong><p className="text-light mb-0 small">Plot No. 64, G2 Lakshmi Nagar, Eurasia Foundation, 200 ft Service Road, Anakaputhur, Chennai-600070</p></div></div>
            <div className="col-md-4 d-flex gap-3"><Phone className="footer-icon"/><div><strong>Phone</strong><p className="text-light mb-0 small">+91 97504 02731<br/>+91 97908 66659<br/>+91 80564 65693</p></div></div>
            <div className="col-md-4 d-flex gap-3"><Clock className="footer-icon"/><div><strong>Hours</strong><p className="text-light mb-0 small">Monday – Saturday<br/>9:00 AM – 6:00 PM</p></div></div>
          </div>
        </div>
        <div className="border-top border-secondary pt-4 d-flex flex-column flex-md-row align-items-center justify-content-between gap-2">
          <small className="text-light">© {new Date().getFullYear()} Universal Solar Power Solutions. All rights reserved.</small>
          <small className="text-light">Designed for a brighter, cleaner future.</small>
        </div>
      </div>
      <style jsx>{`
        .footer-glow { position:absolute; width:300px; height:300px; border-radius:50%; filter:blur(90px); opacity:.22; background:#e7aa32; }
        .footer-glow-one { top:-150px; left:-100px; } .footer-glow-two { bottom:-180px; right:-80px; background:#319c91; }
        .footer-heading { display:flex; align-items:center; gap:10px; color:#f4bd39; }
        .footer-list li { margin-bottom:13px; } .footer-list a { text-decoration:none; } .footer-list a:hover { padding-left:5px; }
        .social-icon-modern { display:flex; align-items:center; justify-content:center; width:42px; height:42px; color:#fff; border:1px solid rgba(255,255,255,.23); background:rgba(255,255,255,.08); border-radius:13px; }
        .social-icon-modern:hover { background:#f4bd39; color:#123b57; transform:translateY(-3px); }
        .footer-contact { background:rgba(255,255,255,.07); border:1px solid rgba(255,255,255,.13); backdrop-filter:blur(14px); }
        .footer-icon { color:#f4bd39; flex-shrink:0; margin-top:3px; }
        @media(max-width:767px){ .footer-contact{padding:22px!important;} }
      `}</style>
    </footer>
  );
}
