'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export default function MotionEnhancer() {
  const pathname = usePathname();

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return undefined;

    let observer;
    const frame = window.requestAnimationFrame(() => {
      const elements = document.querySelectorAll('[data-motion]');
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

      elements.forEach((element) => {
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
