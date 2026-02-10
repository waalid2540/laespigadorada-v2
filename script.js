/* ============================================================
   La Espiga Dorada — Script V2: Modern & Minimalist
   ============================================================ */

(function () {
  'use strict';

  /* ── State ────────────────────────────────────────────── */
  let currentLang = 'es'; // Default language: Spanish

  /* ── DOM References ───────────────────────────────────── */
  const langToggle   = document.getElementById('langToggle');
  const hamburger    = document.getElementById('hamburger');
  const navLinks     = document.getElementById('navLinks');
  const nav          = document.getElementById('nav');
  const heroVideo    = document.getElementById('heroVideo');
  const orderForm    = document.getElementById('orderForm');

  /* ============================================================
     1. LANGUAGE TOGGLE
     ============================================================ */
  function setLanguage(lang) {
    currentLang = lang;

    // Update button text to show the OTHER language option
    langToggle.textContent = lang === 'es' ? 'EN' : 'ES';

    // Update all elements with data-en / data-es attributes
    document.querySelectorAll('[data-en][data-es]').forEach(function (el) {
      el.textContent = el.getAttribute('data-' + lang);
    });

    // Update placeholders
    document.querySelectorAll('[data-en-placeholder][data-es-placeholder]').forEach(function (el) {
      el.placeholder = el.getAttribute('data-' + lang + '-placeholder');
    });

    // Update the HTML lang attribute
    document.documentElement.lang = lang;
  }

  langToggle.addEventListener('click', function () {
    var newLang = currentLang === 'es' ? 'en' : 'es';
    setLanguage(newLang);
  });

  // Initialize with Spanish
  setLanguage('es');

  /* ============================================================
     2. HAMBURGER MOBILE MENU
     ============================================================ */
  hamburger.addEventListener('click', function () {
    hamburger.classList.toggle('hamburger--active');
    navLinks.classList.toggle('nav__links--open');
    document.body.style.overflow = navLinks.classList.contains('nav__links--open') ? 'hidden' : '';
  });

  // Close menu when a nav link is clicked
  navLinks.querySelectorAll('.nav__link').forEach(function (link) {
    link.addEventListener('click', function () {
      hamburger.classList.remove('hamburger--active');
      navLinks.classList.remove('nav__links--open');
      document.body.style.overflow = '';
    });
  });

  /* ============================================================
     3. NAV SCROLL EFFECT
     ============================================================ */
  var scrollTicking = false;

  function onNavScroll() {
    if (window.scrollY > 20) {
      nav.classList.add('nav--scrolled');
    } else {
      nav.classList.remove('nav--scrolled');
    }
    scrollTicking = false;
  }

  window.addEventListener('scroll', function () {
    if (!scrollTicking) {
      window.requestAnimationFrame(onNavScroll);
      scrollTicking = true;
    }
  }, { passive: true });

  /* ============================================================
     4. HERO VIDEO — Force continuous playback
     ============================================================ */
  if (heroVideo) {
    function playVideo() {
      var playPromise = heroVideo.play();
      if (playPromise !== undefined) {
        playPromise.catch(function () {
          // Autoplay blocked — retry after a short delay
          setTimeout(playVideo, 500);
        });
      }
    }

    heroVideo.addEventListener('pause', function () {
      // Only restart if not intentionally paused by user leaving tab
      if (!document.hidden) {
        playVideo();
      }
    });

    heroVideo.addEventListener('ended', function () {
      heroVideo.currentTime = 0;
      playVideo();
    });

    // Handle visibility changes — play when tab is visible again
    document.addEventListener('visibilitychange', function () {
      if (!document.hidden) {
        playVideo();
      }
    });

    // Initial play attempt
    playVideo();
  }

  /* ============================================================
     5. MENU TABS
     ============================================================ */
  var menuTabs = document.querySelectorAll('.menu__tab');
  var menuPanels = document.querySelectorAll('.menu__panel');

  menuTabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      var targetTab = this.getAttribute('data-tab');

      // Deactivate all tabs and panels
      menuTabs.forEach(function (t) {
        t.classList.remove('menu__tab--active');
      });
      menuPanels.forEach(function (p) {
        p.classList.remove('menu__panel--active');
      });

      // Activate clicked tab and corresponding panel
      this.classList.add('menu__tab--active');
      var targetPanel = document.getElementById('panel-' + targetTab);
      if (targetPanel) {
        targetPanel.classList.add('menu__panel--active');

        // Trigger fade-in for newly visible items
        targetPanel.querySelectorAll('.fade-in').forEach(function (el) {
          el.classList.add('visible');
        });
      }
    });
  });

  /* ============================================================
     6. FADE-IN ON SCROLL (Intersection Observer)
     ============================================================ */
  var fadeElements = document.querySelectorAll('.fade-in');

  if ('IntersectionObserver' in window) {
    var fadeObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          fadeObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -40px 0px'
    });

    fadeElements.forEach(function (el) {
      fadeObserver.observe(el);
    });
  } else {
    // Fallback: show all elements immediately
    fadeElements.forEach(function (el) {
      el.classList.add('visible');
    });
  }

  /* ============================================================
     7. ORDER FORM SUBMISSION
     ============================================================ */
  if (orderForm) {
    orderForm.addEventListener('submit', function (e) {
      e.preventDefault();

      // Gather form data
      var formData = {
        name: document.getElementById('formName').value,
        email: document.getElementById('formEmail').value,
        phone: document.getElementById('formPhone').value,
        cakeType: document.getElementById('formCakeType').value,
        message: document.getElementById('formMessage').value
      };

      // Log the data (in production, this would be sent to a server)
      console.log('Order Form Submitted:', formData);

      // Show success message
      var successMsg = document.createElement('div');
      successMsg.className = 'form-success fade-in visible';

      if (currentLang === 'es') {
        successMsg.innerHTML =
          '<h3>Solicitud Enviada</h3>' +
          '<p>Gracias, ' + formData.name + '. Te contactaremos dentro de 24 horas para discutir los detalles de tu pastel.</p>';
      } else {
        successMsg.innerHTML =
          '<h3>Request Submitted</h3>' +
          '<p>Thank you, ' + formData.name + '. We will contact you within 24 hours to discuss your cake details.</p>';
      }

      orderForm.replaceWith(successMsg);
    });
  }

  /* ============================================================
     8. SMOOTH SCROLL FOR ANCHOR LINKS (fallback)
     ============================================================ */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var targetId = this.getAttribute('href');
      if (targetId === '#') return;

      var targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        var navHeight = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-height')) || 72;
        var targetPosition = targetEl.getBoundingClientRect().top + window.pageYOffset - navHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

})();
