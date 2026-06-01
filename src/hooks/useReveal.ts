import { useEffect } from 'react';

export function useReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
          }
        });
      },
      { threshold: 0.12 }
    );
    const els = document.querySelectorAll('[data-reveal]');
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}
