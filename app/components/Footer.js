import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Mail, MapPin, Phone, Clock3, Instagram, Linkedin, Youtube } from 'lucide-react';

const quickLinks = [
  ['Home', '/'],
  ['About us', '/about'],
  ['Services', '/service'],
  ['Projects', '/projects'],
  ['Contact', '/contact'],
];

const serviceLinks = [
  'Engineering, Procurement & Construction',
  'Operation & Maintenance',
  'Re-engineering & Re-development',
  'Consulting & Solar Asset Management',
];

export default function Footer() {
  return (
    <footer className="footer premium-footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand-column">
            <Link href="/" className="footer-brand-lockup">
              <span className="footer-logo-box"><Image src="/logo.png" width={72} height={62} alt="Universal Solar Power Solutions logo" /></span>
              <span><strong>UNIVERSAL SOLAR</strong><small>POWER SOLUTIONS</small></span>
            </Link>
            <p>Solar project implementation, engineering and long-term support for homes, businesses and industries.</p>
            <div className="footer-socials">
              <a href="https://www.linkedin.com/" aria-label="LinkedIn"><Linkedin size={17} /></a>
              <a href="https://www.instagram.com/" aria-label="Instagram"><Instagram size={17} /></a>
              <a href="https://www.youtube.com/" aria-label="YouTube"><Youtube size={17} /></a>
            </div>
          </div>
          <div className="footer-link-column">
            <span className="footer-column-title">EXPLORE</span>
            {quickLinks.map(([label,href]) => <Link href={href} key={href}>{label}</Link>)}
          </div>
          <div className="footer-link-column footer-service-column">
            <span className="footer-column-title">OUR SERVICES</span>
            {serviceLinks.map((label) => <Link href="/service" key={label}>{label}</Link>)}
          </div>
          <div className="footer-contact-column">
            <span className="footer-column-title">CONTACT</span>
            <span><MapPin size={16} /> Plot No. 64, G2 Lakshmi Nagar, 200 ft Service Road, Anakaputhur, Chennai-600070</span>
            <a href="tel:+919750402731"><Phone size={16} /> +91 97504 02731</a>
            <a href="mailto:universalsolarpower2020@gmail.com"><Mail size={16} /> universalsolarpower2020@gmail.com</a>
            <span><Clock3 size={16} /> Mon – Sat · 9:00 AM – 6:00 PM</span>
          </div>
        </div>
        <div className="footer-bottom">
          <small>© {new Date().getFullYear()} Universal Solar Power Solutions. All rights reserved.</small>
          <small>Designed for a brighter, cleaner future.</small>
          <Link href="/contact">Start an enquiry <ArrowUpRight size={14} /></Link>
        </div>
      </div>
    </footer>
  );
}
