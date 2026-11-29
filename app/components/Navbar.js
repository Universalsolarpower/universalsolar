'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Services', href: '/service' },
    { name: 'Projects', href: '/projects' },
    { name: 'Contact', href: '/contact' },
  ];
  const closeMenu = () => setIsOpen(false);

  return (
    <>
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="nav-container">
          <Link href="/" className="nav-logo" onClick={closeMenu} aria-label="Universal Solar Power Solutions home">
            <Image src="/logo.png" width={80} height={64} alt="Universal Solar Power Solutions" className="logo-image" priority />
            <span className="nav-brand-copy"><strong>UNIVERSAL SOLAR</strong><small>POWER SOLUTIONS</small></span>
          </Link>
          <ul className="nav-menu">
            {navItems.map((item) => <li className="nav-item" key={item.name}><Link href={item.href} className="nav-link">{item.name}</Link></li>)}
          </ul>
          <a href="tel:+919750402731" className="nav-cta"><span className="nav-phone">+91 97504 02731</span><span aria-hidden="true">↗</span></a>
          <button type="button" aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={isOpen} className={`nav-toggle ${isOpen ? 'active' : ''}`} onClick={() => setIsOpen(!isOpen)}>
            <span className="bar"></span><span className="bar"></span><span className="bar"></span>
          </button>
        </div>
        <div className={`nav-menu-mobile ${isOpen ? 'active' : ''}`}>
          {navItems.map((item) => <Link key={item.name} href={item.href} className="nav-link-mobile" onClick={closeMenu}>{item.name}</Link>)}
          <a href="tel:+919750402731" className="mobile-nav-cta" onClick={closeMenu}>Call +91 97504 02731</a>
        </div>
      </nav>
      {isOpen && <button type="button" aria-label="Close navigation menu" className="nav-backdrop" onClick={closeMenu}></button>}
      <style jsx>{`
        .navbar { position:fixed; top:0; left:0; right:0; z-index:1000; border-radius:0 0 22px 22px; transition:background .25s ease,box-shadow .25s ease; }
        .nav-container { max-width:1320px; margin:auto; padding:0 34px; display:flex; align-items:center; justify-content:space-between; min-height:84px; gap:28px; }
        .nav-logo { display:flex; align-items:center; flex-shrink:0; gap:10px; text-decoration:none; }
        .logo-image { width:78px; height:64px; object-fit:contain; transition:transform .25s ease; }
        .nav-logo:hover .logo-image { transform:scale(1.04); }
        .nav-brand-copy { display:flex; flex-direction:column; line-height:1.15; color:#123b57; white-space:nowrap; }
        .nav-brand-copy strong { font:800 .9rem 'Manrope',sans-serif; letter-spacing:-.025em; }
        .nav-brand-copy small { margin-top:4px; font-size:.62rem; font-weight:800; letter-spacing:.18em; color:#39856b; }
        .nav-menu { display:flex; list-style:none; margin:0; padding:0; align-items:center; gap:clamp(18px,2.5vw,35px); }
        .nav-link { text-decoration:none; font-weight:700; font-size:.92rem; position:relative; padding:10px 0; }
        .nav-link::after { content:''; position:absolute; left:0; bottom:2px; width:0; height:2px; background:#f4bd39; transition:width .25s ease; }
        .nav-link:hover::after { width:100%; }
        .nav-cta,.mobile-nav-cta { display:inline-flex; align-items:center; gap:12px; padding:12px 18px; border-radius:999px; background:#123b57; color:white; font-size:.85rem; font-weight:700; text-decoration:none; white-space:nowrap; box-shadow:0 8px 22px rgba(18,59,87,.16); }
        .nav-cta:hover,.mobile-nav-cta:hover { background:#39856b; color:#fff; transform:translateY(-2px); }
        .nav-toggle { display:none; border:1px solid rgba(18,59,87,.12); background:rgba(255,255,255,.8); border-radius:12px; padding:10px; cursor:pointer; }
        .bar { display:block; width:22px; height:2px; margin:4px 0; background:#123b57; transition:.2s; border-radius:4px; }
        .nav-toggle.active .bar:nth-child(1) { transform:translateY(6px) rotate(45deg); }
        .nav-toggle.active .bar:nth-child(2) { opacity:0; }
        .nav-toggle.active .bar:nth-child(3) { transform:translateY(-6px) rotate(-45deg); }
        .nav-menu-mobile { display:none; }
        .nav-backdrop { display:none; }
        @media(max-width:1040px) { .nav-container{gap:16px;padding:0 22px;} .nav-menu{gap:14px;} .nav-cta{padding:11px 14px;} .nav-phone{display:none;} .nav-brand-copy strong{font-size:.82rem;} }
        @media(max-width:820px) {
          .nav-container { min-height:72px; padding:0 18px; }
          .logo-image { width:64px; height:56px; }
          .nav-menu { display:none; }
          .nav-cta { display:none; }
          .nav-toggle { display:block; z-index:1002; }
          .nav-menu-mobile { display:flex; flex-direction:column; gap:0; position:fixed; top:72px; left:12px; right:12px; padding:18px 22px 24px; background:rgba(250,253,252,.96); border:1px solid rgba(255,255,255,.85); border-radius:22px; box-shadow:0 22px 55px rgba(9,39,56,.18); backdrop-filter:blur(22px); opacity:0; visibility:hidden; transform:translateY(-10px); transition:.22s ease; z-index:1001; }
          .nav-menu-mobile.active { opacity:1; visibility:visible; transform:translateY(0); }
          .nav-link-mobile { color:#123b57; font-weight:700; text-decoration:none; padding:14px 0; border-bottom:1px solid rgba(18,59,87,.09); }
          .nav-link-mobile:hover { color:#39856b; }
          .mobile-nav-cta { justify-content:center; margin-top:18px; }
          .nav-backdrop { display:block; position:fixed; inset:72px 0 0; background:rgba(5,23,35,.22); border:0; z-index:999; }
        }
        @media(max-width:380px){.nav-brand-copy strong{font-size:.75rem}.nav-brand-copy small{font-size:.54rem}}
      `}</style>
    </>
  );
}
