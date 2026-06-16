(function () {
  'use strict';

  const header = document.getElementById('header');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  const contactForm = document.getElementById('contactForm');

  // Sticky header shadow on scroll
  function handleScroll() {
    if (window.scrollY > 20) {
      header.classList.add('header--scrolled');
    } else {
      header.classList.remove('header--scrolled');
    }
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // Mobile navigation toggle
  navToggle.addEventListener('click', function () {
    navToggle.classList.toggle('nav__toggle--open');
    navLinks.classList.toggle('nav__links--open');
  });

  // Close mobile nav on link click
  navLinks.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      navToggle.classList.remove('nav__toggle--open');
      navLinks.classList.remove('nav__links--open');
    });
  });

  // Scroll-triggered fade-up animations
  const fadeElements = document.querySelectorAll('.fade-up');

  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
  );

  fadeElements.forEach(function (el, index) {
    el.style.transitionDelay = (index % 4) * 0.1 + 's';
    observer.observe(el);
  });

  // Stagger hero animations on load
  const heroElements = document.querySelectorAll('.hero .fade-up');
  heroElements.forEach(function (el, index) {
    setTimeout(function () {
      el.classList.add('visible');
    }, 200 + index * 120);
  });

  // Contact form submission via Formspree
  const formStatus = document.getElementById('formStatus');
  const formSubmitBtn = document.getElementById('formSubmitBtn');
  const formspreeEndpoint = window.ALVEX_CONFIG && window.ALVEX_CONFIG.formspreeEndpoint;

  function setFormStatus(message, type) {
    formStatus.textContent = message;
    formStatus.className = 'form-status form-status--' + type;
    formStatus.hidden = !message;
  }

  function setFormLoading(loading) {
    formSubmitBtn.disabled = loading;
    formSubmitBtn.classList.toggle('btn--loading', loading);
  }

  contactForm.addEventListener('submit', async function (e) {
    e.preventDefault();
    setFormStatus('', '');

    if (!formspreeEndpoint || formspreeEndpoint.includes('YOUR_FORM_ID')) {
      setFormStatus('Form not configured yet. Add your Formspree ID in js/config.js', 'error');
      return;
    }

    const formData = new FormData(contactForm);
    const payload = {
      name: formData.get('name'),
      email: formData.get('email'),
      business: formData.get('business') || 'Not provided',
      message: formData.get('message'),
      _subject: 'New consultation request — Alvex Services',
      _gotcha: formData.get('_gotcha'),
    };

    setFormLoading(true);

    try {
      const response = await fetch(formspreeEndpoint, {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (response.ok) {
        contactForm.reset();
        setFormStatus('Thanks! We\'ll be in touch within 24 hours to schedule your free consultation.', 'success');
      } else {
        const errorMsg = data.errors
          ? data.errors.map(function (err) { return err.message; }).join(', ')
          : 'Something went wrong. Please try again or email us directly.';
        setFormStatus(errorMsg, 'error');
      }
    } catch (err) {
      setFormStatus('Network error. Please check your connection and try again.', 'error');
    } finally {
      setFormLoading(false);
    }
  });

  // Smooth scroll offset for fixed header
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();
      const headerHeight = header.offsetHeight;
      const top = target.getBoundingClientRect().top + window.scrollY - headerHeight;

      window.scrollTo({ top: top, behavior: 'smooth' });
    });
  });
})();
