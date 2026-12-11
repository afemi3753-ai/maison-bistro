(() => {
  'use strict';

  const ready = (callback) => {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', callback, { once: true });
    } else {
      callback();
    }
  };

  ready(() => {
    const header = document.querySelector('#header, .header');
    const menuToggle = document.querySelector('#menuToggle, .menu-toggle');
    const navLinks = document.querySelector('#navLinks, .nav-links');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Mobile navigation: shared markup behaviour across every page.
    const closeMenu = ({ restoreFocus = false } = {}) => {
      if (!navLinks || !menuToggle) return;
      navLinks.classList.remove('active');
      menuToggle.classList.remove('active');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Open navigation');
      document.body.classList.remove('menu-open');
      if (restoreFocus) menuToggle.focus();
    };

    if (menuToggle && navLinks) {
      menuToggle.setAttribute('aria-controls', navLinks.id || 'navLinks');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Open navigation');

      menuToggle.addEventListener('click', () => {
        const open = !navLinks.classList.contains('active');
        navLinks.classList.toggle('active', open);
        menuToggle.classList.toggle('active', open);
        menuToggle.setAttribute('aria-expanded', String(open));
        menuToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
        document.body.classList.toggle('menu-open', open);

        if (open) {
          const firstLink = navLinks.querySelector('a');
          firstLink?.focus({ preventScroll: true });
        }
      });

      navLinks.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => closeMenu());
      });

      document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && navLinks.classList.contains('active')) {
          closeMenu({ restoreFocus: true });
        }

        // Keep keyboard focus inside the open mobile navigation.
        if (event.key === 'Tab' && navLinks.classList.contains('active')) {
          const focusable = [...navLinks.querySelectorAll('a[href]')];
          if (!focusable.length) return;
          const first = focusable[0];
          const last = focusable[focusable.length - 1];

          if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last.focus();
          } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
          }
        }
      });

      window.addEventListener('resize', () => {
        if (window.innerWidth > 760) closeMenu();
      }, { passive: true });
    }

    // Sticky header.
    const updateHeader = () => {
      header?.classList.toggle('scrolled', window.scrollY > 60);
    };
    updateHeader();
    window.addEventListener('scroll', updateHeader, { passive: true });

    // Remove a preloader even when external animation libraries fail to load.
    const preloader = document.querySelector('.preloader');
    if (preloader) {
      preloader.classList.add('is-hidden');
      window.setTimeout(() => preloader.remove(), 700);
    }

    // Shared GSAP effects. Every animation is optional and respects reduced motion.
    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;

    if (gsap && !reducedMotion) {
      if (ScrollTrigger) gsap.registerPlugin(ScrollTrigger);

      // Homepage and story-page hero only; other pages own their hero timelines.
      const sharedHero = document.querySelector('.hero-content');
      if (sharedHero) {
        const timeline = gsap.timeline({ defaults: { ease: 'power3.out' } });
        const eyebrow = sharedHero.querySelector('.hero-eyebrow, .eyebrow');
        const heading = sharedHero.querySelector('h1');
        const copy = sharedHero.querySelector(':scope > p');
        const actions = sharedHero.querySelectorAll('.hero-actions > *');

        if (eyebrow) timeline.from(eyebrow, { opacity: 0, y: 18, duration: 0.65 });
        if (heading) timeline.from(heading, { opacity: 0, y: 42, duration: 0.9 }, '-=0.25');
        if (copy) timeline.from(copy, { opacity: 0, y: 16, duration: 0.6 }, '-=0.35');
        if (actions.length) timeline.from(actions, { opacity: 0, y: 14, stagger: 0.12, duration: 0.5 }, '-=0.25');
      }

      if (ScrollTrigger) {
        // Contact, experience and gallery pages initialise their own reveal animations.
        const hasPageAnimationScript = Boolean(
          document.querySelector('.contact-hero-content, .experience-hero-content, .gallery-hero-content')
        );

        if (!hasPageAnimationScript) {
          document.querySelectorAll('.reveal').forEach((element) => {
            gsap.fromTo(element,
              { autoAlpha: 0, y: 32 },
              {
                autoAlpha: 1,
                y: 0,
                duration: 0.85,
                ease: 'power3.out',
                scrollTrigger: { trigger: element, start: 'top 88%', once: true }
              }
            );
          });
        }

        const experienceImage = document.querySelector('.experience-image img');
        const experienceSection = document.querySelector('.experience');
        if (experienceImage && experienceSection) {
          gsap.to(experienceImage, {
            yPercent: 8,
            ease: 'none',
            scrollTrigger: {
              trigger: experienceSection,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true
            }
          });
        }
      }
    } else {
      document.querySelectorAll('.reveal').forEach((element) => {
        element.style.opacity = '1';
        element.style.visibility = 'visible';
        element.style.transform = 'none';
      });
    }

    // Menu filtering is kept in the shared script so it works without an empty menu.js.
    const filterButtons = document.querySelectorAll('.filter-btn');
    const menuCards = document.querySelectorAll('.menu-card');

    if (filterButtons.length && menuCards.length) {
      filterButtons.forEach((button) => {
        button.setAttribute('aria-pressed', String(button.classList.contains('active')));
        button.addEventListener('click', () => {
          const category = button.dataset.filter || 'all';

          filterButtons.forEach((item) => {
            const selected = item === button;
            item.classList.toggle('active', selected);
            item.setAttribute('aria-pressed', String(selected));
          });

          menuCards.forEach((card) => {
            const show = category === 'all' || card.dataset.category === category;
            card.classList.toggle('hidden', !show);
            if (show && !reducedMotion) {
              card.classList.remove('filter-enter');
              void card.offsetWidth;
              card.classList.add('filter-enter');
            } else {
              card.classList.remove('filter-enter');
            }
          });
        });
      });
    }

    // Current year, where a year placeholder exists.
    document.querySelectorAll('[data-current-year]').forEach((node) => {
      node.textContent = String(new Date().getFullYear());
    });

    console.info('Maison Bistro shared scripts initialized.');
  });
})();
