(() => {
  'use strict';

  document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('reservationForm');
    const confirmation = document.getElementById('bookingConfirmation');
    const newReservation = document.getElementById('newReservation');
    const dateInput = document.getElementById('bookingDate');

    if (!form || !confirmation || !dateInput) return;

    const localDateString = (date = new Date()) => {
      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, '0');
      const day = String(date.getDate()).padStart(2, '0');
      return `${year}-${month}-${day}`;
    };

    const setMinimumDate = () => {
      dateInput.min = localDateString();
    };

    const isValidBookingDate = (value) => {
      if (!value || value < localDateString()) return false;
      const parsed = new Date(`${value}T12:00:00`);
      return !Number.isNaN(parsed.getTime()) && parsed.getDay() !== 1;
    };

    const formatDate = (value) => {
      const parsed = new Date(`${value}T12:00:00`);
      return new Intl.DateTimeFormat('en-GB', {
        day: 'numeric', month: 'long', year: 'numeric'
      }).format(parsed);
    };

    setMinimumDate();

    dateInput.addEventListener('change', () => {
      if (!dateInput.value) {
        dateInput.setCustomValidity('');
        return;
      }

      dateInput.setCustomValidity(
        isValidBookingDate(dateInput.value)
          ? ''
          : 'Choose a future date. Maison Bistro is closed on Mondays.'
      );
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;

      const name = document.getElementById('guestName')?.value.trim() || '';
      const email = document.getElementById('guestEmail')?.value.trim() || '';
      const date = dateInput.value;
      const time = document.getElementById('bookingTime')?.value || '';
      const guests = document.getElementById('guestCount')?.value || '';
      const occasion = document.getElementById('occasion')?.value || 'Regular Dining';

      if (!name || name.length > 80 || !email || email.length > 254 ||
          !time || !guests || !isValidBookingDate(date)) {
        dateInput.setCustomValidity(
          isValidBookingDate(date) ? '' : 'Choose a future date. Maison Bistro is closed on Mondays.'
        );
        form.reportValidity();
        return;
      }

      dateInput.setCustomValidity('');

      const values = {
        confirmName: name,
        confirmDate: formatDate(date),
        confirmTime: time,
        confirmGuests: `${guests} ${Number(guests) === 1 ? 'Guest' : 'Guests'}`
      };

      Object.entries(values).forEach(([id, value]) => {
        const target = document.getElementById(id);
        if (target) target.textContent = value;
      });

      const message = confirmation.querySelector('.confirmation-message');
      if (message) {
        message.textContent = `A demo ${occasion.toLowerCase()} request has been prepared for ${name}. No table has been reserved.`;
      }

      form.hidden = true;
      confirmation.hidden = false;
      confirmation.setAttribute('tabindex', '-1');
      confirmation.focus({ preventScroll: true });
      confirmation.scrollIntoView({
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
        block: 'center'
      });

      if (window.gsap && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        window.gsap.fromTo(confirmation.children,
          { autoAlpha: 0, y: 14 },
          { autoAlpha: 1, y: 0, stagger: 0.08, duration: 0.45, ease: 'power2.out' }
        );
      }
    });

    newReservation?.addEventListener('click', () => {
      form.reset();
      setMinimumDate();
      dateInput.setCustomValidity('');
      confirmation.hidden = true;
      form.hidden = false;
      document.getElementById('guestName')?.focus();
      form.scrollIntoView({
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
        block: 'start'
      });
    });
  });
})();
