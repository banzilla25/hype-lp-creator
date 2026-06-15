/* ═══════════════════════════════════════════
   HYPE Media Indonesia — script.js
═══════════════════════════════════════════ */

const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ── Navbar scroll effect ── */
(function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
  }, { passive: true });
})();

/* ── Mobile hamburger ── */
(function initHamburger() {
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');
  const bar1 = document.getElementById('bar1');
  const bar2 = document.getElementById('bar2');
  const bar3 = document.getElementById('bar3');
  if (!hamburger) return;

  let menuOpen = false;

  function closeMenu() {
    menuOpen = false;
    mobileMenu.classList.remove('open');
    bar1.style.transform = '';
    bar2.style.opacity = '1';
    bar3.style.transform = '';
  }

  hamburger.addEventListener('click', () => {
    menuOpen = !menuOpen;
    mobileMenu.classList.toggle('open', menuOpen);
    bar1.style.transform = menuOpen ? 'translateY(8px) rotate(45deg)' : '';
    bar2.style.opacity   = menuOpen ? '0' : '1';
    bar3.style.transform = menuOpen ? 'translateY(-8px) rotate(-45deg)' : '';
  });

  document.querySelectorAll('.mobile-nav-link').forEach(l => {
    l.addEventListener('click', closeMenu);
  });
})();

/* ── Scroll reveal ── */
(function initReveal() {
  const els = document.querySelectorAll('.reveal');
  if (prefersReduced) {
    els.forEach(el => el.classList.add('visible'));
    return;
  }
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  els.forEach(el => obs.observe(el));
})();

/* ── Counter animation ── */
(function initCounters() {
  const counters = document.querySelectorAll('.counter');
  if (!counters.length) return;

  function animateCounter(el) {
    const target   = parseInt(el.dataset.target, 10);
    const suffix   = el.dataset.suffix || '';
    const duration = 1800;
    const start    = performance.now();

    function step(now) {
      const elapsed  = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // easeOutExpo
      const eased    = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      const current  = Math.round(eased * target);

      el.textContent = (target >= 1000 ? current.toLocaleString('id-ID') : current) + suffix;
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  if (prefersReduced) {
    counters.forEach(el => {
      const target = parseInt(el.dataset.target, 10);
      const suffix = el.dataset.suffix || '';
      el.textContent = (target >= 1000 ? target.toLocaleString('id-ID') : target) + suffix;
    });
    return;
  }

  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        animateCounter(e.target);
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(c => obs.observe(c));
})();

/* ── FAQ accordion ── */
(function initFAQ() {
  document.querySelectorAll('.faq-trigger').forEach(btn => {
    btn.addEventListener('click', () => {
      const item   = btn.closest('.faq-item');
      const body   = item.querySelector('.faq-body');
      const isOpen = item.classList.contains('open');

      // close all
      document.querySelectorAll('.faq-item').forEach(i => {
        i.classList.remove('open');
        i.querySelector('.faq-body').classList.remove('open');
      });

      // reopen if was closed
      if (!isOpen) {
        item.classList.add('open');
        body.classList.add('open');
      }
    });
  });
})();

/* ── Sticky bottom CTA bar ── */
(function initStickyCTA() {
  const bar    = document.getElementById('sticky-cta');
  const heroEl = document.getElementById('hero-section');
  const closeBtn = document.getElementById('sticky-cta-close');
  if (!bar || !heroEl) return;

  let dismissed = false;

  function checkScroll() {
    if (dismissed) return;
    const heroBound = heroEl.getBoundingClientRect();
    if (heroBound.bottom < 0) {
      bar.classList.add('visible');
    } else {
      bar.classList.remove('visible');
    }
  }

  window.addEventListener('scroll', checkScroll, { passive: true });

  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      dismissed = true;
      bar.classList.remove('visible');
    });
  }
})();

/* ── CTA Form → WhatsApp ── */
(function initForm() {
  const form = document.getElementById('cta-form');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name     = document.getElementById('form-name').value.trim();
    const merchant = document.getElementById('form-merchant').value.trim();
    const wa       = document.getElementById('form-wa').value.trim();
    const msg = encodeURIComponent(
      `Halo HYPE Media, Saya ${name} dari ${merchant} mau konsultasi perihal Paket Layanan TikTok GO di HYPE untuk bisnis saya. Nomor WA saya: ${wa}`
    );
    window.open(`https://wa.me/628000000000?text=${msg}`, '_blank');
  });
})();

/* ── Smooth scroll for anchor links ── */
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const top = target.getBoundingClientRect().top + window.scrollY - 72;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });
})();
