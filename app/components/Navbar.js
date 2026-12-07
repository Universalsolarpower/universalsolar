'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, Clock3, Mail, MapPin, Menu, Phone, X } from 'lucide-react';

const navItems = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/service' },
  { label: 'Projects', href: '/projects' },
  { label: 'Team', href: '/about#team' },
  { label: 'Contact', href: '/contact' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const isActive = (href) => { if (href.includes('#team')) return false; const path = href.split('#')[0]; return path === '/' ? pathname === '/' : pathname === path || pathname.startsWith(`${path}/`); };

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="site-topbar">
        <div className="site-topbar-inner">
          <span><MapPin size={13} aria-hidden="true" /> Anakaputhur, Chennai</span>
          <a href="mailto:universalsolarpower2020@gmail.com"><Mail size={13} aria-hidden="true" /> universalsolarpower2020@gmail.com</a>
          <span className="topbar-hours"><Clock3 size={13} aria-hidden="true" /> Mon – Sat · 9:00 AM – 6:00 PM</span>
          <a className="topbar-phone" href="tel:+919750402731"><Phone size={13} aria-hidden="true" /> +91 97504 02731</a>
        </div>
      </div>

      <div className="nav-shell">
        <Link href="/" className="nav-brand" aria-label="Universal Solar Power Solutions home">
          <span className="nav-brand-mark">
            <Image src="/logo.png" width={74} height={64} alt="" priority />
          </span>
          <span className="nav-brand-copy">
            <strong>UNIVERSAL SOLAR</strong>
            <small>POWER SOLUTIONS</small>
          </span>
        </Link>

        <nav className="nav-desktop" aria-label="Main navigation">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className={`nav-item-link ${isActive(item.href) ? 'active' : ''}`} aria-current={isActive(item.href) ? 'page' : undefined}>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="nav-actions">
          <a href="tel:+919750402731" className="nav-call-link"><Phone size={15} aria-hidden="true" /><span>+91 97504 02731</span></a>
          <Link href="/contact" className="nav-quote-link">Get a free quote <ArrowUpRight size={16} aria-hidden="true" /></Link>
        </div>

        <button
          type="button"
          className={`nav-mobile-toggle ${menuOpen ? 'open' : ''}`}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((value) => !value)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <div className={`mobile-nav-scrim ${menuOpen ? 'visible' : ''}`} onClick={() => setMenuOpen(false)} aria-hidden="true" />
      <nav id="mobile-navigation" className={`mobile-nav-panel ${menuOpen ? 'visible' : ''}`} aria-label="Mobile navigation" aria-hidden={!menuOpen}>
        <div className="mobile-nav-heading">
          <span>Explore Universal Solar</span>
          <small>Clean energy. Confident future.</small>
        </div>
        <div className="mobile-nav-links">
          {navItems.map((item, index) => (
            <Link key={item.href} href={item.href} tabIndex={menuOpen ? 0 : -1} onClick={() => setMenuOpen(false)} className={`mobile-nav-link ${isActive(item.href) ? 'active' : ''}`} aria-current={isActive(item.href) ? 'page' : undefined}>
              <span className="mobile-nav-index">0{index + 1}</span>
              <span>{item.label}</span>
              <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          ))}
        </div>
        <div className="mobile-nav-contact">
          <span>Have a solar project in mind?</span>
          <a href="tel:+919750402731"><Phone size={16} /> +91 97504 02731</a>
          <Link href="/contact" tabIndex={menuOpen ? 0 : -1} className="mobile-quote-link">Start an enquiry <ArrowUpRight size={17} /></Link>
        </div>
      </nav>
    </header>
  );
}
