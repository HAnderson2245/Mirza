// ============================================
// ADAMS ACCOUNTANTS - Main JavaScript
// ============================================

document.addEventListener('DOMContentLoaded', function () {

  // ---- Navbar Scroll Effect ----
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 60) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    });
  }

  // ---- Mobile Menu Toggle ----
  const toggle = document.querySelector('.navbar-toggle');
  const menu = document.querySelector('.navbar-menu');
  const overlay = document.querySelector('.overlay');

  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      menu.classList.toggle('open');
      if (overlay) overlay.classList.toggle('show');
    });
    if (overlay) {
      overlay.addEventListener('click', () => {
        menu.classList.remove('open');
        overlay.classList.remove('show');
      });
    }
    // Close on nav link click
    document.querySelectorAll('.navbar-nav a').forEach(link => {
      link.addEventListener('click', () => {
        menu.classList.remove('open');
        if (overlay) overlay.classList.remove('show');
      });
    });
  }

  // ---- Active Nav Link ----
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.navbar-nav a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  // ---- Scroll Animations (IntersectionObserver) ----
  const animatedElements = document.querySelectorAll('.fade-in, .fade-in-left, .fade-in-right');
  if (animatedElements.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    animatedElements.forEach(el => observer.observe(el));
  }

  // ---- Counter Animation ----
  function animateCounter(el) {
    const target = parseInt(el.dataset.target || el.innerText.replace(/\D/g, ''), 10);
    const suffix = el.dataset.suffix || '';
    const duration = 1800;
    const start = Date.now();
    const tick = () => {
      const elapsed = Date.now() - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.innerText = Math.floor(eased * target) + suffix;
      if (progress < 1) requestAnimationFrame(tick);
      else el.innerText = target + suffix;
    };
    requestAnimationFrame(tick);
  }

  const counters = document.querySelectorAll('.counter-num');
  if (counters.length) {
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.dataset.animated) {
          entry.target.dataset.animated = 'true';
          animateCounter(entry.target);
        }
      });
    }, { threshold: 0.5 });
    counters.forEach(el => counterObserver.observe(el));
  }

  // ---- Progress Bars ----
  const progressBars = document.querySelectorAll('.progress-fill');
  if (progressBars.length) {
    const pbObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const width = entry.target.dataset.width || '0';
          entry.target.style.width = width;
        }
      });
    }, { threshold: 0.3 });
    progressBars.forEach(pb => pbObserver.observe(pb));
  }

  // ---- Accordion ----
  document.querySelectorAll('.accordion-header').forEach(header => {
    header.addEventListener('click', function () {
      const item = this.closest('.accordion-item');
      const isOpen = item.classList.contains('open');
      // Close all
      document.querySelectorAll('.accordion-item.open').forEach(openItem => {
        openItem.classList.remove('open');
      });
      // Open clicked if was closed
      if (!isOpen) item.classList.add('open');
    });
  });

  // ---- Smooth Scroll for Anchor Links ----
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // ---- Sticky CTA (homepage variants) ----
  const stickyCTA = document.querySelector('.sticky-cta');
  if (stickyCTA) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 400) {
        stickyCTA.classList.add('visible');
      } else {
        stickyCTA.classList.remove('visible');
      }
    });
  }

  // ---- Form Validation ----
  const contactForm = document.querySelector('.contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const btn = this.querySelector('[type="submit"]');
      const originalText = btn.innerHTML;
      btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
      btn.disabled = true;
      setTimeout(() => {
        btn.innerHTML = '<i class="fas fa-check"></i> Message Sent!';
        btn.style.background = '#2d9b6b';
        setTimeout(() => {
          btn.innerHTML = originalText;
          btn.disabled = false;
          btn.style.background = '';
          contactForm.reset();
        }, 3000);
      }, 1500);
    });
  }

  // ---- Tab Switching ----
  document.querySelectorAll('[data-tab-target]').forEach(btn => {
    btn.addEventListener('click', function () {
      const target = this.dataset.tabTarget;
      const parent = this.closest('[data-tabs]') || document;
      parent.querySelectorAll('[data-tab-target]').forEach(b => b.classList.remove('active'));
      parent.querySelectorAll('[data-tab-content]').forEach(content => {
        content.style.display = content.dataset.tabContent === target ? 'block' : 'none';
      });
      this.classList.add('active');
    });
  });

  // ---- Variation Switcher (index.html) ----
  const varBtns = document.querySelectorAll('[data-variation]');
  varBtns.forEach(btn => {
    btn.addEventListener('click', function () {
      varBtns.forEach(b => b.classList.remove('active'));
      this.classList.add('active');
      const target = this.dataset.variation;
      document.querySelectorAll('.variation-page').forEach(page => {
        page.style.display = page.id === target ? 'block' : 'none';
      });
      window.scrollTo({ top: 0, behavior: 'smooth' });
      // Re-trigger animations for new visible section
      setTimeout(() => {
        document.querySelectorAll('#' + target + ' .fade-in, #' + target + ' .fade-in-left, #' + target + ' .fade-in-right').forEach(el => {
          el.classList.remove('visible');
          setTimeout(() => el.classList.add('visible'), 50);
        });
      }, 100);
    });
  });

});
