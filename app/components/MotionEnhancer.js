'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

const MOTION_TARGETS = [
  '[data-motion]',
  '.section-title',
  '.counter-box',
  '.service-card-visual',
  '.service-page-card',
  '.feature-box',
  '.project-photo-card',
  '.portfolio-project-card',
  '.stats-card',
  '.glass-card',
  '.contact-info',
  '.contact-form',
  '.team-card',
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
      }, { threshold: 0.12, rootMargin: '0px 0px -36px 0px' });

      elements.forEach((element, index) => {
        element.style.setProperty('--motion-delay', `${(index % 4) * 65}ms`);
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
