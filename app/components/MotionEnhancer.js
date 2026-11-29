'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

const MOTION_TARGETS = [
  '.section-title',
  '.about-value-card',
  '.journey-step',
  '.leadership-card',
  '.client-voice-inner',
  '.solar-cta-panel',
  '.reference-project-tile',
  '.hero-fact',
  '.about-proof-item',
  '.premium-service-card',
  '.premium-project-card',
  '.gallery-tile',
  '.premium-feature-card',
  '.about-stat-card',
  '.premium-capability-card',
  '.service-detail-card',
  '.process-step',
  '.portfolio-page-card',
  '.contact-banner',
  '.premium-contact-info',
  '.premium-contact-form',
  '.contact-page-aside',
].join(',');

export default function MotionEnhancer() {
  const pathname = usePathname();

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return undefined;

    let observer;
    const frame = window.requestAnimationFrame(() => {
      const elements = document.querySelectorAll(MOTION_TARGETS);
      if (!('IntersectionObserver' in window)) {
        elements.forEach((element) => element.classList.add('is-visible'));
        return;
      }

      observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -32px 0px' });

      elements.forEach((element, index) => {
        element.style.setProperty('--motion-delay', `${(index % 4) * 55}ms`);
        element.classList.add('motion-pending');
        observer.observe(element);
      });
    });

    return () => {
      window.cancelAnimationFrame(frame);
      if (observer) observer.disconnect();
    };
  }, [pathname]);

  return null;
}
