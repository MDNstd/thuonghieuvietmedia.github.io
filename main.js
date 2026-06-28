/**
 * Thương Hiệu Việt — Main JavaScript
 * Handles: Header scroll, hamburger menu, scroll reveal animations, contact form
 */

(function () {
  'use strict';

  /* ============================================================
     1. HEADER SCROLL BEHAVIOR
     ============================================================ */
  const header = document.getElementById('header');

  function handleHeaderScroll() {
    if (!header) return;
    const isHero = document.getElementById('hero');
    if (isHero) {
      // Transparent on hero page; solidify on scroll
      if (window.scrollY > 60) {
        header.classList.remove('transparent');
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
        header.classList.add('transparent');
      }
    }
    // Inner pages always have class 'scrolled' set in HTML
  }

  window.addEventListener('scroll', handleHeaderScroll, { passive: true });
  handleHeaderScroll();

  /* ============================================================
     2. HAMBURGER / MOBILE MENU TOGGLE
     ============================================================ */
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('nav-menu');

  if (hamburger && navMenu) {
    hamburger.addEventListener('click', function () {
      const isOpen = navMenu.classList.toggle('open');
      hamburger.classList.toggle('open', isOpen);
      hamburger.setAttribute('aria-expanded', isOpen.toString());
      // Prevent body scroll when menu is open
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    // Close menu on nav link click
    navMenu.querySelectorAll('.nav-link, .nav-cta').forEach(function (link) {
      link.addEventListener('click', function () {
        navMenu.classList.remove('open');
        hamburger.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });

    // Close on outside click
    document.addEventListener('click', function (e) {
      if (!navMenu.contains(e.target) && !hamburger.contains(e.target)) {
        navMenu.classList.remove('open');
        hamburger.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      }
    });
  }

  /* ============================================================
     3. SCROLL REVEAL ANIMATION
     ============================================================ */
  function initScrollReveal() {
    const elements = document.querySelectorAll('.reveal');
    if (!elements.length) return;

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -60px 0px',
      }
    );

    elements.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* ============================================================
     4. CONTACT FORM HANDLING
     ============================================================ */
  function initContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    const feedback = document.getElementById('form-feedback');
    const submitBtn = document.getElementById('submit-btn');

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      // Simple validation
      const requiredFields = form.querySelectorAll('[required]');
      let valid = true;

      requiredFields.forEach(function (field) {
        if (!field.value.trim()) {
          valid = false;
          field.style.borderColor = '#ef4444';
          field.addEventListener('input', function () {
            field.style.borderColor = '';
          }, { once: true });
        }
      });

      if (!valid) {
        showFeedback('⚠️ Vui lòng điền đầy đủ các trường bắt buộc.', 'error');
        return;
      }

      // Email validation
      const emailField = form.querySelector('#email');
      if (emailField && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailField.value)) {
        emailField.style.borderColor = '#ef4444';
        showFeedback('⚠️ Địa chỉ email không hợp lệ.', 'error');
        return;
      }

      // Simulate form submission
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<span>⏳</span> Đang gửi...';

      setTimeout(function () {
        showFeedback('✅ Cảm ơn bạn! Chúng tôi sẽ liên hệ lại trong vòng 2 giờ làm việc.', 'success');
        form.reset();
        submitBtn.disabled = false;
        submitBtn.innerHTML = '<span>🚀</span> Gửi yêu cầu tư vấn';
      }, 1800);
    });

    function showFeedback(message, type) {
      if (!feedback) return;
      feedback.textContent = message;
      feedback.style.display = 'block';
      feedback.style.background = type === 'success' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)';
      feedback.style.color = type === 'success' ? '#059669' : '#dc2626';
      feedback.style.border = '1px solid ' + (type === 'success' ? 'rgba(16, 185, 129, 0.3)' : 'rgba(239, 68, 68, 0.3)');
      if (type === 'success') {
        setTimeout(function () {
          feedback.style.display = 'none';
        }, 6000);
      }
    }
  }

  /* ============================================================
     5. SMOOTH NUMBER COUNTER ANIMATION
     ============================================================ */
  function initCounters() {
    const counters = document.querySelectorAll('.stat-number, [data-count]');
    if (!counters.length) return;

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            const el = entry.target;
            const text = el.textContent;
            const match = text.match(/(\d+)/);
            if (!match) return;
            const target = parseInt(match[1], 10);
            const suffix = text.replace(match[0], '').trim();
            let current = 0;
            const duration = 1600;
            const stepTime = 16;
            const steps = Math.ceil(duration / stepTime);
            const increment = target / steps;
            let frame = 0;

            const timer = setInterval(function () {
              frame++;
              current = Math.min(Math.round(increment * frame), target);
              el.innerHTML = current + '<span>' + suffix + '</span>';
              if (current >= target) clearInterval(timer);
            }, stepTime);

            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.5 }
    );

    counters.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* ============================================================
     6. ACTIVE NAV HIGHLIGHT
     ============================================================ */
  function setActiveNav() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link, .nav-cta');
    navLinks.forEach(function (link) {
      const href = link.getAttribute('href');
      if (href === currentPage) {
        link.classList.add('active');
      } else if (href !== currentPage) {
        // Remove active if not current page (HTML already sets it, but this is a fallback)
      }
    });
  }

  /* ============================================================
     7. INIT
     ============================================================ */
  document.addEventListener('DOMContentLoaded', function () {
    initScrollReveal();
    initContactForm();
    initCounters();
    setActiveNav();
  });

})();
