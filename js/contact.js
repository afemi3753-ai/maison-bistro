(() => {
  'use strict';

  document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('contactForm');
    const feedback = document.getElementById('formFeedback');

    if (form && feedback) {
      form.addEventListener('submit', (event) => {
        event.preventDefault();

        if (!form.reportValidity()) return;

        const name = document.getElementById('contactName')?.value.trim() || 'there';
        const message = 'Thanks, ' + name + '. Your message is valid, but this demo website is not connected to an email or booking service. Your details have not been sent or stored. Please contact the restaurant directly once its official contact details are configured.';

        feedback.textContent = message;
        feedback.classList.add('show');
        feedback.setAttribute('role', 'status');
        feedback.setAttribute('aria-live', 'polite');
      });
    }

    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!gsap || reduceMotion) return;
    if (ScrollTrigger) gsap.registerPlugin(ScrollTrigger);

    const hero = document.querySelector('.contact-hero-content');
    if (hero) {
      const timeline = gsap.timeline();
      const eyebrow = hero.querySelector('.eyebrow');
      const heading = hero.querySelector('h1');
      const copy = hero.querySelector(':scope > p');
      const scroll = document.querySelector('.contact-scroll');

      if (eyebrow) timeline.from(eyebrow, { y: 18, autoAlpha: 0, duration: 0.6 });
      if (heading) timeline.from(heading, { y: 45, autoAlpha: 0, duration: 0.8, ease: 'power3.out' }, '-=0.2');
      if (copy) timeline.from(copy, { y: 16, autoAlpha: 0, duration: 0.55 }, '-=0.3');
      if (scroll) timeline.from(scroll, { autoAlpha: 0, duration: 0.45 }, '-=0.2');
    }

    if (ScrollTrigger) {
      gsap.utils.toArray('.reveal').forEach((element) => {
        gsap.fromTo(element, { y: 32, autoAlpha: 0 }, {
          y: 0, autoAlpha: 1, duration: 0.8, ease: 'power3.out',
          scrollTrigger: { trigger: element, start: 'top 88%', once: true }
        });
      });

      const image = document.querySelector('.contact-hero-image');
      const section = document.querySelector('.contact-hero');
      if (image && section) {
        gsap.to(image, {
          yPercent: 8, ease: 'none',
          scrollTrigger: { trigger: section, start: 'top top', end: 'bottom top', scrub: true }
        });
      }
    }
  });
})();
