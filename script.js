/* ==========================================================================
   Logbook Filed — interactions
   ========================================================================== */
(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', init);

  function init() {
    footerYear();
    hidePreloader();
    setupScrollProgress();
    setupNavScrollState();
    setupMobileMenu();
    setupRevealOnScroll();
    setupLogbookMockInk();
    setupAvailability();
    setupCopyButton();
    setupFaqAccordion();
    setupBackToTop();
    setupSmoothAnchors();
  }

  function footerYear() {
    var yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();
  }

  function hidePreloader() {
    var preloader = document.getElementById('preloader');
    if (!preloader) return;
    window.addEventListener('load', function () {
      setTimeout(function () {
        preloader.classList.add('is-hidden');
      }, 350);
    });
    // Fallback in case load event already fired / is slow
    setTimeout(function () {
      preloader.classList.add('is-hidden');
    }, 2200);
  }

  function setupScrollProgress() {
    var bar = document.getElementById('scrollProgress');
    if (!bar) return;
    var onScroll = function () {
      var scrollTop = window.scrollY || document.documentElement.scrollTop;
      var docHeight = document.documentElement.scrollHeight - window.innerHeight;
      var pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      bar.style.width = pct + '%';
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  function setupNavScrollState() {
    var nav = document.getElementById('siteNav');
    if (!nav) return;
    var onScroll = function () {
      if (window.scrollY > 40) nav.classList.add('is-scrolled');
      else nav.classList.remove('is-scrolled');
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  function setupMobileMenu() {
    var burger = document.getElementById('navBurger');
    var menu = document.getElementById('mobileMenu');
    if (!burger || !menu) return;

    function closeMenu() {
      menu.classList.remove('is-open');
      burger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }
    function openMenu() {
      menu.classList.add('is-open');
      burger.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
    }

    burger.addEventListener('click', function () {
      var isOpen = menu.classList.contains('is-open');
      isOpen ? closeMenu() : openMenu();
    });

    menu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeMenu);
    });
  }

  function setupRevealOnScroll() {
    var items = document.querySelectorAll('.reveal');
    if (!items.length) return;

    if (!('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.18, rootMargin: '0px 0px -40px 0px' });

    items.forEach(function (el) { observer.observe(el); });
  }

  function setupLogbookMockInk() {
    var mock = document.querySelector('.logbook-mock');
    if (!mock) return;
    var fills = mock.querySelectorAll('.logbook-mock__fill');
    fills.forEach(function (fill) {
      fill.style.setProperty('--w', fill.getAttribute('data-w'));
    });

    if (!('IntersectionObserver' in window)) {
      mock.classList.add('is-inked');
      return;
    }
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          mock.classList.add('is-inked');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });
    observer.observe(mock);
  }

  function setupAvailability() {
    var counter = document.getElementById('slotsRemaining');
    var fill = document.getElementById('availabilityFill');
    var stamp = document.getElementById('availabilityStamp');
    if (!counter || !fill) return;

    var total = parseInt(counter.getAttribute('data-total'), 10) || 20;
    var remaining = parseInt(counter.getAttribute('data-remaining'), 10) || 0;
    var pct = Math.max(0, Math.min(100, (remaining / total) * 100));

    function animateCount(el, target) {
      var start = 0;
      var duration = 900;
      var startTime = null;
      function step(ts) {
        if (!startTime) startTime = ts;
        var progress = Math.min((ts - startTime) / duration, 1);
        var eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(start + (target - start) * eased);
        if (progress < 1) requestAnimationFrame(step);
        else el.textContent = target;
      }
      requestAnimationFrame(step);
    }

    var triggered = false;
    function trigger() {
      if (triggered) return;
      triggered = true;
      animateCount(counter, remaining);
      fill.style.width = pct + '%';
      if (stamp) stamp.classList.add('is-stamped');
    }

    var section = document.getElementById('slots');
    if (!section) { trigger(); return; }

    if (!('IntersectionObserver' in window)) { trigger(); return; }
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          trigger();
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.35 });
    observer.observe(section);
  }

  function setupCopyButton() {
    var btn = document.getElementById('copyAccountBtn');
    if (!btn) return;
    btn.addEventListener('click', function () {
      var value = btn.getAttribute('data-account') || '';
      var labelSpan = btn.querySelector('span');
      var originalText = labelSpan ? labelSpan.textContent : 'Copy';

      function done(success) {
        if (labelSpan) labelSpan.textContent = success ? 'Copied' : 'Copy';
        btn.classList.toggle('is-copied', success);
        showToast(success ? 'Account number copied' : 'Could not copy — please copy manually');
        setTimeout(function () {
          if (labelSpan) labelSpan.textContent = originalText;
          btn.classList.remove('is-copied');
        }, 1800);
      }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(value).then(function () {
          done(true);
        }).catch(function () {
          fallbackCopy(value, done);
        });
      } else {
        fallbackCopy(value, done);
      }
    });
  }

  function fallbackCopy(value, callback) {
    try {
      var textarea = document.createElement('textarea');
      textarea.value = value;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      var ok = document.execCommand('copy');
      document.body.removeChild(textarea);
      callback(ok);
    } catch (e) {
      callback(false);
    }
  }

  var toastTimeout;
  function showToast(message) {
    var toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(function () {
      toast.classList.remove('is-visible');
    }, 2200);
  }

  function setupFaqAccordion() {
    var items = document.querySelectorAll('.faq-item');
    items.forEach(function (item) {
      var q = item.querySelector('.faq-item__q');
      var a = item.querySelector('.faq-item__a');
      if (!q || !a) return;

      q.addEventListener('click', function () {
        var isOpen = q.getAttribute('aria-expanded') === 'true';

        items.forEach(function (other) {
          var otherQ = other.querySelector('.faq-item__q');
          var otherA = other.querySelector('.faq-item__a');
          if (otherQ && otherA) {
            otherQ.setAttribute('aria-expanded', 'false');
            otherA.style.maxHeight = null;
          }
        });

        if (!isOpen) {
          q.setAttribute('aria-expanded', 'true');
          a.style.maxHeight = a.scrollHeight + 'px';
        }
      });
    });
  }

  function setupBackToTop() {
    var btn = document.getElementById('backToTop');
    if (!btn) return;
    window.addEventListener('scroll', function () {
      if (window.scrollY > 600) btn.classList.add('is-visible');
      else btn.classList.remove('is-visible');
    }, { passive: true });

    btn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  function setupSmoothAnchors() {
    document.querySelectorAll('a[href^="#"]').forEach(function (link) {
      link.addEventListener('click', function (e) {
        var id = link.getAttribute('href');
        if (id.length < 2) return;
        var target = document.querySelector(id);
        if (target) {
          e.preventDefault();
          var navHeight = 76;
          var top = target.getBoundingClientRect().top + window.scrollY - navHeight;
          window.scrollTo({ top: top, behavior: 'smooth' });
        }
      });
    });
  }
})();
