(() => {
  'use strict';
  document.addEventListener('DOMContentLoaded', () => {
    const filterButtons = document.querySelectorAll('.gallery-filter');
    const galleryCards = document.querySelectorAll('.gallery-card');
    const emptyMessage = document.querySelector('.gallery-empty');

    filterButtons.forEach((button) => {
      button.setAttribute('aria-pressed', String(button.classList.contains('active')));
      button.addEventListener('click', () => {
        const selected = button.dataset.filter || 'all';
        filterButtons.forEach((item) => {
          const active = item === button;
          item.classList.toggle('active', active);
          item.setAttribute('aria-pressed', String(active));
        });

        let visible = 0;
        galleryCards.forEach((card) => {
          const show = selected === 'all' || card.dataset.category === selected;
          card.classList.toggle('is-hidden', !show);
          if (show) visible++;
        });

        if (emptyMessage) emptyMessage.hidden = visible > 0;
        if (window.ScrollTrigger) window.ScrollTrigger.refresh();
      });
    });

    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;
    if (!gsap || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (ScrollTrigger) gsap.registerPlugin(ScrollTrigger);

    const hero = document.querySelector('.gallery-hero-content');
    if (hero) {
      const timeline = gsap.timeline();
      const eyebrow = hero.querySelector('.eyebrow');
      const heading = hero.querySelector('h1');
      const copy = hero.querySelector(':scope > p');
      const link = document.querySelector('.gallery-hero-link');
      if (eyebrow) timeline.from(eyebrow, { y: 18, autoAlpha: 0, duration: 0.6 });
      if (heading) timeline.from(heading, { y: 45, autoAlpha: 0, duration: 0.85, ease: 'power3.out' }, '-=0.2');
      if (copy) timeline.from(copy, { y: 16, autoAlpha: 0, duration: 0.55 }, '-=0.3');
      if (link) timeline.from(link, { autoAlpha: 0, duration: 0.45 }, '-=0.2');
    }

    if (ScrollTrigger) {
      gsap.utils.toArray('.reveal, .gallery-card').forEach((element) => {
        gsap.fromTo(element, { y: 30, autoAlpha: 0 }, {
          y: 0, autoAlpha: 1, duration: 0.8, ease: 'power3.out',
          scrollTrigger: { trigger: element, start: 'top 88%', once: true }
        });
      });

      const image = document.querySelector('.gallery-hero-image');
      const heroSection = document.querySelector('.gallery-hero');
      if (image && heroSection) {
        gsap.to(image, {
          yPercent: 8, ease: 'none',
          scrollTrigger: { trigger: heroSection, start: 'top top', end: 'bottom top', scrub: true }
        });
      }
    }
  });
})();
