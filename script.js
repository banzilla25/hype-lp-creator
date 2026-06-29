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

/* ── Form Pendaftaran Kreator ── */
(function initCreatorForm() {
  const form    = document.getElementById('creator-form');
  const errorEl = document.getElementById('form-error');
  const success = document.getElementById('form-success');
  if (!form) return;

  const fieldIds = ['form-wa', 'form-nama', 'form-username', 'form-followers', 'form-domisili', 'form-kategori'];

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const allFilled = fieldIds.every(id => document.getElementById(id).value.trim() !== '');

    if (!allFilled) {
      errorEl.classList.remove('hidden');
      return;
    }

    errorEl.classList.add('hidden');
    form.classList.add('hidden');
    success.classList.remove('hidden');
    success.classList.add('visible');
  });
})();

/* ── Our Creators: click-to-load TikTok embed (no auto-load/autoplay) ── */
(function initCreatorVideoLazyLoad() {
  function loadTikTokEmbedScript() {
    const s = document.createElement('script');
    s.src = 'https://www.tiktok.com/embed.js';
    s.async = true;
    document.body.appendChild(s);
  }

  document.querySelectorAll('.creator-video').forEach(wrap => {
    const btn = wrap.querySelector('.creator-play');
    const tpl = wrap.querySelector('.creator-embed-tpl');
    if (!btn || !tpl) return;

    btn.addEventListener('click', () => {
      if (wrap.dataset.loaded === 'true') return;
      wrap.dataset.loaded = 'true';
      wrap.appendChild(tpl.content.cloneNode(true));
      loadTikTokEmbedScript();
    });
  });
})();

/* ── Our Creators carousel ── */
(function initCreatorsCarousel() {
  const viewport = document.getElementById('creators-viewport');
  const track    = document.getElementById('creators-track');
  const source   = document.getElementById('creators-source');
  const prevBtn  = document.getElementById('creators-prev');
  const nextBtn  = document.getElementById('creators-next');
  const dotsWrap = document.getElementById('creators-dots');
  if (!viewport || !track || !source) return;

  const cards = Array.from(source.children);
  source.remove();

  let perPage      = null;
  let currentPage  = 0;
  let autoplayId   = null;
  const AUTOPLAY_MS = 6000;

  function getPerPage() {
    return window.innerWidth >= 1024 ? 6 : 1;
  }

  function buildSlides() {
    perPage = getPerPage();
    track.innerHTML = '';
    for (let i = 0; i < cards.length; i += perPage) {
      const slide = document.createElement('div');
      slide.className = 'creators-slide grid grid-cols-1 lg:grid-cols-3 lg:grid-rows-2 gap-5';
      cards.slice(i, i + perPage).forEach(card => slide.appendChild(card));
      track.appendChild(slide);
    }
    buildDots();
  }

  function buildDots() {
    dotsWrap.innerHTML = '';
    const pageCount = track.children.length;
    if (pageCount <= 1) return;
    for (let i = 0; i < pageCount; i++) {
      const dot = document.createElement('button');
      dot.className = 'carousel-dot';
      dot.setAttribute('aria-label', `Ke halaman ${i + 1}`);
      dot.addEventListener('click', () => { goTo(i); restartAutoplay(); });
      dotsWrap.appendChild(dot);
    }
  }

  function updateArrows() {
    const pageCount = track.children.length;
    const hide = pageCount <= 1;
    if (prevBtn) prevBtn.hidden = hide;
    if (nextBtn) nextBtn.hidden = hide;
  }

  function goTo(index) {
    const pageCount = track.children.length;
    if (!pageCount) return;
    currentPage = (index + pageCount) % pageCount;
    track.style.transform = `translateX(-${currentPage * 100}%)`;
    dotsWrap.querySelectorAll('.carousel-dot').forEach((dot, i) => {
      dot.classList.toggle('active', i === currentPage);
    });
  }

  function next() { goTo(currentPage + 1); }
  function prev() { goTo(currentPage - 1); }

  function startAutoplay() {
    if (prefersReduced || track.children.length <= 1) return;
    autoplayId = setInterval(next, AUTOPLAY_MS);
  }
  function stopAutoplay() {
    clearInterval(autoplayId);
  }
  function restartAutoplay() {
    stopAutoplay();
    startAutoplay();
  }

  if (prevBtn) prevBtn.addEventListener('click', () => { prev(); restartAutoplay(); });
  if (nextBtn) nextBtn.addEventListener('click', () => { next(); restartAutoplay(); });

  viewport.addEventListener('mouseenter', stopAutoplay);
  viewport.addEventListener('mouseleave', startAutoplay);
  viewport.addEventListener('touchstart', stopAutoplay, { passive: true });
  viewport.addEventListener('touchend', () => setTimeout(startAutoplay, 2000), { passive: true });

  buildSlides();
  updateArrows();
  goTo(0);
  startAutoplay();

  let resizeTimer = null;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      if (getPerPage() !== perPage) {
        buildSlides();
        updateArrows();
        goTo(0);
        restartAutoplay();
      }
    }, 200);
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
