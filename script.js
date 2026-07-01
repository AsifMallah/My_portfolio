/* ============================================================
   ASIF ALI PORTFOLIO — script.js
   ============================================================ */

'use strict';

/* ---- DOM Ready ---- */
document.addEventListener('DOMContentLoaded', () => {
  initLoader();
  initCursor();
  initNavbar();
  initMobileMenu();
  initScrollAnimations();
  initCounters();
  initProjectTabs();
  initContactForm();
  initBackToTop();
  initParticles();
  initYearUpdate();
  initTechTickerPause();
  initSmoothScroll();
});

/* ============================================================
   LOADING SCREEN
   ============================================================ */
function initLoader() {
  const loader = document.getElementById('loader');
  if (!loader) return;
  window.addEventListener('load', () => {
    setTimeout(() => {
      loader.classList.add('hidden');
      document.body.style.overflow = '';
      triggerHeroAnimations();
    }, 600);
  });
  document.body.style.overflow = 'hidden';
}

function triggerHeroAnimations() {
  document.querySelectorAll('.hero [data-aos]').forEach(el => {
    el.classList.add('aos-animate');
  });
}

/* ============================================================
   CUSTOM CURSOR
   ============================================================ */
function initCursor() {
  const cursor = document.getElementById('cursor');
  const follower = document.getElementById('cursorFollower');
  if (!cursor || !follower) return;

  let mx = 0, my = 0, fx = 0, fy = 0;

  document.addEventListener('mousemove', e => {
    mx = e.clientX;
    my = e.clientY;
    cursor.style.left = mx + 'px';
    cursor.style.top = my + 'px';
  });

  function animateFollower() {
    fx += (mx - fx) * 0.12;
    fy += (my - fy) * 0.12;
    follower.style.left = fx + 'px';
    follower.style.top = fy + 'px';
    requestAnimationFrame(animateFollower);
  }
  animateFollower();

  const interactives = document.querySelectorAll('a, button, input, select, textarea, .project-card, .service-card, .why-card, .btn-hire-hero');
  interactives.forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.style.transform = 'translate(-50%, -50%) scale(2)';
      follower.style.width = '60px';
      follower.style.height = '60px';
      follower.style.borderColor = 'rgba(232,121,249,0.6)';
    });
    el.addEventListener('mouseleave', () => {
      cursor.style.transform = 'translate(-50%, -50%) scale(1)';
      follower.style.width = '36px';
      follower.style.height = '36px';
      follower.style.borderColor = 'rgba(139,92,246,0.5)';
    });
  });
}

/* ============================================================
   NAVBAR
   ============================================================ */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  function onScroll() {
    navbar.classList.toggle('scrolled', window.scrollY > 20);

    let current = '';
    sections.forEach(section => {
      if (window.scrollY >= section.offsetTop - 120) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === '#' + current);
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ============================================================
   MOBILE MENU
   ============================================================ */
function initMobileMenu() {
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  if (!hamburger || !navLinks) return;

  function closeMenu() {
    hamburger.classList.remove('active');
    navLinks.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
  }

  hamburger.addEventListener('click', e => {
    e.stopPropagation();
    const isOpen = navLinks.classList.toggle('open');
    hamburger.classList.toggle('active', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));

  document.addEventListener('click', e => {
    if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) closeMenu();
  });
}

/* ============================================================
   SCROLL ANIMATIONS (Intersection Observer)
   ============================================================ */
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const delay = parseInt(el.getAttribute('data-aos-delay') || '0', 10);
        setTimeout(() => el.classList.add('aos-animate'), delay);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('[data-aos]').forEach(el => observer.observe(el));
}

/* ============================================================
   ANIMATED COUNTERS
   Bug fix: each counter gets its own observer so they all
   animate independently as they enter the viewport.
   ============================================================ */
function initCounters() {
  const counters = document.querySelectorAll('.counter');

  counters.forEach(counter => {
    let animated = false;
    const obs = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && !animated) {
        animated = true;
        animateCounter(counter);
        obs.unobserve(counter);
      }
    }, { threshold: 0.4 });
    obs.observe(counter);
  });
}

function animateCounter(el) {
  const target = parseInt(el.getAttribute('data-target') || '0', 10);
  const duration = 2000;
  const start = performance.now();

  function update(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(eased * target);
    if (progress < 1) requestAnimationFrame(update);
    else el.textContent = target;
  }
  requestAnimationFrame(update);
}

/* ============================================================
   PROJECT TABS
   Bug fix: reset display to '' (default) so the grid layout
   is respected, instead of forcing display:flex.
   ============================================================ */
function initProjectTabs() {
  const tabBtns = document.querySelectorAll('.tab-btn');
  const cards = document.querySelectorAll('.project-card');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const tab = btn.getAttribute('data-tab');
      cards.forEach(card => {
        if (card.getAttribute('data-category') === tab) {
          card.style.display = '';
          card.classList.remove('aos-animate');
          setTimeout(() => card.classList.add('aos-animate'), 50);
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/* ============================================================
   CONTACT FORM — Formspree Integration
   Endpoint: https://formspree.io/f/xanwokgy
   Shows professional success message on OK,
   shows clear error message with retry option on failure.
   ============================================================ */
function initContactForm() {
  const form = document.getElementById('contactForm');
  const successMsg = document.getElementById('formSuccess');
  const errorMsg = document.getElementById('formError');
  const submitBtn = document.getElementById('submitBtn');
  if (!form) return;

  /* Validate email */
  const emailInput = form.querySelector('#email');
  if (emailInput) {
    emailInput.addEventListener('input', () => {
      if (emailInput.value && !isValidEmail(emailInput.value)) {
        emailInput.style.borderColor = '#f87171';
      } else {
        emailInput.style.borderColor = '';
      }
    });
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Hide previous messages
    if (successMsg) successMsg.style.display = 'none';
    if (errorMsg) errorMsg.style.display = 'none';

    // Client-side validation
    const name = form.querySelector('#name').value.trim();
    const email = form.querySelector('#email').value.trim();
    const projectType = form.querySelector('#projectType').value;
    const message = form.querySelector('#message').value.trim();

    const missing = [];
    if (!name) missing.push('name');
    if (!email) missing.push('email');
    if (!projectType) missing.push('projectType');
    if (!message) missing.push('message');

    if (missing.length) {
      missing.forEach(id => {
        const el = form.querySelector('#' + id);
        if (el) {
          el.style.borderColor = '#f87171';
          setTimeout(() => { el.style.borderColor = ''; }, 2500);
        }
      });
      shakeForm(form);
      return;
    }

    if (!isValidEmail(email)) {
      const emailEl = form.querySelector('#email');
      emailEl.style.borderColor = '#f87171';
      emailEl.focus();
      setTimeout(() => { emailEl.style.borderColor = ''; }, 2500);
      return;
    }

    // Show loading state
    const submitText = submitBtn.querySelector('.submit-text');
    const submitIcon = submitBtn.querySelector('svg');
    submitBtn.disabled = true;
    if (submitText) submitText.textContent = 'Sending…';
    if (submitIcon) submitIcon.style.opacity = '0';
    submitBtn.style.opacity = '0.8';

    try {
      const formData = new FormData();
      formData.append('name', name);
      formData.append('email', email);
      formData.append('company', form.querySelector('#company')?.value.trim() || '');
      formData.append('projectType', projectType);
      formData.append('budget', form.querySelector('#budget')?.value || '');
      formData.append('message', message);

      const response = await fetch('https://formspree.io/f/xanwokgy', {
        method: 'POST',
        body: formData,
        headers: { 'Accept': 'application/json' }
      });

      if (response.ok) {
        // SUCCESS
        form.reset();
        if (successMsg) {
          successMsg.style.display = 'flex';
          successMsg.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          setTimeout(() => { successMsg.style.display = 'none'; }, 8000);
        }
      } else {
        // Server-side error (e.g. 422, 429)
        const data = await response.json().catch(() => ({}));
        const errText = (data && data.errors && data.errors[0] && data.errors[0].message)
          ? data.errors[0].message
          : 'Submission failed. Please try again or email directly.';
        showErrorMsg(errorMsg, errText);
      }
    } catch (err) {
      // Network / fetch error
      showErrorMsg(errorMsg, 'Network error — please check your connection and try again.');
    } finally {
      submitBtn.disabled = false;
      if (submitText) submitText.textContent = 'Send Message';
      if (submitIcon) submitIcon.style.opacity = '1';
      submitBtn.style.opacity = '1';
    }
  });
}

function showErrorMsg(errorEl, msg) {
  if (!errorEl) return;
  const textEl = errorEl.querySelector('.error-msg-text');
  if (textEl) textEl.textContent = msg;
  errorEl.style.display = 'flex';
  errorEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  setTimeout(() => { errorEl.style.display = 'none'; }, 10000);
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function shakeForm(form) {
  form.style.animation = 'none';
  void form.offsetHeight; // Force reflow
  form.style.animation = 'shake 0.5s ease';
  setTimeout(() => { form.style.animation = ''; }, 500);
}

// Inject shake keyframe
const shakeStyle = document.createElement('style');
shakeStyle.textContent = `
@keyframes shake {
  0%, 100% { transform: translateX(0); }
  20%       { transform: translateX(-8px); }
  40%       { transform: translateX(8px); }
  60%       { transform: translateX(-4px); }
  80%       { transform: translateX(4px); }
}`;
document.head.appendChild(shakeStyle);

/* ============================================================
   BACK TO TOP
   ============================================================ */
function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;
  window.addEventListener('scroll', () => {
    btn.classList.toggle('show', window.scrollY > 400);
  }, { passive: true });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ============================================================
   PARTICLES
   ============================================================ */
function initParticles() {
  const container = document.getElementById('particles');
  if (!container) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  for (let i = 0; i < 25; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = Math.random() * 4 + 2;
    p.style.cssText = `
      width: ${size}px; height: ${size}px;
      left: ${Math.random() * 100}%;
      top: ${Math.random() * 100}%;
      --dur: ${Math.random() * 6 + 4}s;
      --delay: ${Math.random() * 4}s;
      background: ${Math.random() > 0.5 ? '#8b5cf6' : '#e879f9'};
    `;
    container.appendChild(p);
  }
}

/* ============================================================
   YEAR UPDATE
   ============================================================ */
function initYearUpdate() {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
}

/* ============================================================
   TECH TICKER PAUSE ON HOVER
   ============================================================ */
function initTechTickerPause() {
  const ticker = document.querySelector('.tech-ticker-inner');
  if (!ticker) return;
  ticker.addEventListener('mouseenter', () => { ticker.style.animationPlayState = 'paused'; });
  ticker.addEventListener('mouseleave', () => { ticker.style.animationPlayState = 'running'; });
}

/* ============================================================
   SMOOTH SCROLL
   ============================================================ */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      const navH = document.getElementById('navbar')?.offsetHeight || 76;
      const top = target.getBoundingClientRect().top + window.scrollY - navH;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
}
