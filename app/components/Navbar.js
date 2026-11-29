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
            <Image src="/logo.png" width={85} height={70} alt="Universal Solar Power Solutions" className="logo-image" priority />
          </Link>
          <ul className="nav-menu">
            {navItems.map((item) => (
              <li className="nav-item" key={item.name}>
                <Link href={item.href} className="nav-link">{item.name}</Link>
              </li>
            ))}
          </ul>
          <Link href="/contact" className="nav-cta">Talk to an expert <span aria-hidden="true">↗</span></Link>
          <button type="button" aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={isOpen} className={`nav-toggle ${isOpen ? 'active' : ''}`} onClick={() => setIsOpen(!isOpen)}>
            <span className="bar"></span><span className="bar"></span><span className="bar"></span>
          </button>
        </div>
        <div className={`nav-menu-mobile ${isOpen ? 'active' : ''}`}>
          {navItems.map((item) => <Link key={item.name} href={item.href} className="nav-link-mobile" onClick={closeMenu}>{item.name}</Link>)}
          <Link href="/contact" className="mobile-nav-cta" onClick={closeMenu}>Talk to an expert ↗</Link>
        </div>
      </nav>
      {isOpen && <button type="button" aria-label="Close navigation menu" className="nav-backdrop" onClick={closeMenu}></button>}
      <style jsx>{`
        .navbar { position:fixed; top:0; left:0; right:0; z-index:1000; border-radius:0 0 22px 22px; transition:background .25s ease,box-shadow .25s ease; }
        .nav-container { max-width:1320px; margin:auto; padding:0 34px; display:flex; align-items:center; justify-content:space-between; min-height:84px; gap:28px; }
        .nav-logo { display:flex; align-items:center; flex-shrink:0; }
        .logo-image { width:82px; height:68px; object-fit:contain; transition:transform .25s ease; }
        .nav-logo:hover .logo-image { transform:scale(1.04); }
        .nav-menu { display:flex; list-style:none; margin:0; padding:0; align-items:center; gap:clamp(20px,3vw,42px); }
        .nav-link { text-decoration:none; font-weight:700; font-size:.94rem; position:relative; padding:10px 0; }
        .nav-link::after { content:''; position:absolute; left:0; bottom:2px; width:0; height:2px; background:#f4bd39; transition:width .25s ease; }
        .nav-link:hover::after { width:100%; }
        .nav-cta,.mobile-nav-cta { display:inline-flex; align-items:center; gap:12px; padding:12px 19px; border-radius:999px; background:#123b57; color:white; font-size:.88rem; font-weight:700; text-decoration:none; white-space:nowrap; box-shadow:0 8px 22px rgba(18,59,87,.16); }
        .nav-cta:hover,.mobile-nav-cta:hover { background:#39856b; color:#fff; transform:translateY(-2px); }
        .nav-toggle { display:none; border:1px solid rgba(18,59,87,.12); background:rgba(255,255,255,.8); border-radius:12px; padding:10px; cursor:pointer; }
        .bar { display:block; width:22px; height:2px; margin:4px 0; background:#123b57; transition:.2s; border-radius:4px; }
        .nav-toggle.active .bar:nth-child(1) { transform:translateY(6px) rotate(45deg); }
        .nav-toggle.active .bar:nth-child(2) { opacity:0; }
        .nav-toggle.active .bar:nth-child(3) { transform:translateY(-6px) rotate(-45deg); }
        .nav-menu-mobile { display:none; }
        .nav-backdrop { display:none; }
        @media(max-width:900px) {
          .nav-container { min-height:72px; padding:0 22px; }
          .logo-image { width:70px; height:60px; }
          .nav-menu { gap:17px; }
          .nav-cta { display:none; }
        }
        @media(max-width:760px) {
          .nav-container { min-height:66px; padding:0 16px; }
          .nav-menu { display:none; }
          .nav-toggle { display:block; z-index:1002; }
          .nav-menu-mobile { display:flex; flex-direction:column; gap:0; position:fixed; top:66px; left:12px; right:12px; padding:18px 22px 24px; background:rgba(250,253,252,.96); border:1px solid rgba(255,255,255,.85); border-radius:22px; box-shadow:0 22px 55px rgba(9,39,56,.18); backdrop-filter:blur(22px); opacity:0; visibility:hidden; transform:translateY(-10px); transition:.22s ease; z-index:1001; }
          .nav-menu-mobile.active { opacity:1; visibility:visible; transform:translateY(0); }
          .nav-link-mobile { color:#123b57; font-weight:700; text-decoration:none; padding:14px 0; border-bottom:1px solid rgba(18,59,87,.09); }
          .nav-link-mobile:hover { color:#39856b; }
          .mobile-nav-cta { justify-content:center; margin-top:18px; }
          .nav-backdrop { display:block; position:fixed; inset:66px 0 0; background:rgba(5,23,35,.22); border:0; z-index:999; }
        }
      `}</style>
    </>
  );
}
