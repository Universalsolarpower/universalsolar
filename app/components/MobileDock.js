'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FaHome, FaInfoCircle, FaSolarPanel, FaImages, FaPhoneAlt } from 'react-icons/fa';

const items = [
  { label: 'Home', href: '/', Icon: FaHome },
  { label: 'About', href: '/about', Icon: FaInfoCircle },
  { label: 'Services', href: '/service', Icon: FaSolarPanel },
  { label: 'Projects', href: '/projects', Icon: FaImages },
  { label: 'Contact', href: '/contact', Icon: FaPhoneAlt },
];

export default function MobileDock() {
  const pathname = usePathname();

  return (
    <nav className="mobile-dock" aria-label="Quick navigation">
      {items.map(({ label, href, Icon }) => {
        const active = href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`);
        return (
          <Link
            key={href}
            href={href}
            className={`mobile-dock-link ${active ? 'active' : ''}`}
            aria-current={active ? 'page' : undefined}
          >
            <span className="mobile-dock-icon"><Icon aria-hidden="true" /></span>
            <span className="mobile-dock-label">{label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
