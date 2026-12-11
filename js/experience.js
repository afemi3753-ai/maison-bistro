(() => {
  'use strict';
  document.addEventListener('DOMContentLoaded', () => {
    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;
    if (!gsap || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (ScrollTrigger) gsap.registerPlugin(ScrollTrigger);

    const hero = document.querySelector('.experience-hero-content');
    if (hero) {
      const timeline = gsap.timeline();
      const eyebrow = hero.querySelector('.eyebrow');
      const heading = hero.querySelector('h1');
      const copy = hero.querySelector(':scope > p');
      const scroll = document.querySelector('.experience-scroll');
      if (eyebrow) timeline.from(eyebrow, { y: 18, autoAlpha: 0, duration: 0.6 });
      if (heading) timeline.from(heading, { y: 48, autoAlpha: 0, duration: 0.85, ease: 'power3.out' }, '-=0.2');
      if (copy) timeline.from(copy, { y: 16, autoAlpha: 0, duration: 0.55 }, '-=0.3');
      if (scroll) timeline.from(scroll, { autoAlpha: 0, duration: 0.45 }, '-=0.2');
    }

    if (ScrollTrigger) {
      gsap.utils.toArray('.reveal, .gallery-item, .hospitality-card').forEach((element) => {
        gsap.fromTo(element, { y: 34, autoAlpha: 0 }, {
          y: 0, autoAlpha: 1, duration: 0.85, ease: 'power3.out',
          scrollTrigger: { trigger: element, start: 'top 88%', once: true }
        });
      });

      const atmosphereImage = document.querySelector('.atmosphere-image img');
      const atmosphereSection = document.querySelector('.atmosphere-section');
      if (atmosphereImage && atmosphereSection) {
        gsap.fromTo(atmosphereImage, { yPercent: -5 }, {
          yPercent: 5, ease: 'none',
          scrollTrigger: { trigger: atmosphereSection, start: 'top bottom', end: 'bottom top', scrub: true }
        });
      }

      const craftImage = document.querySelector('.craft-image img');
      const craftSection = document.querySelector('.craft-section');
      if (craftImage && craftSection) {
        gsap.from(craftImage, {
          scale: 1.08, duration: 1.2, ease: 'power2.out',
          scrollTrigger: { trigger: craftSection, start: 'top 78%', once: true }
        });
      }
    }
  });
})();
