/* ============================================================
   SALAL WHEAT FLOUR - Main JavaScript
   ============================================================
   TABLE OF CONTENTS:
   1. Sticky Navigation
   2. Mobile Menu Toggle
   3. Active Navigation Highlight
   4. Smooth Scrolling
   5. Back to Top Button
   6. Scroll Reveal Animations (Intersection Observer)
   7. Counter Animation
   8. Contact Form Validation
   9. Button Ripple Effect
   10. Initialize
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {

  'use strict';

  /* ==========================================================
     1. STICKY NAVIGATION
     ========================================================== */
  const navbar = document.getElementById('navbar');

  function handleNavScroll() {
    if (window.scrollY > 80) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleNavScroll, { passive: true });
  handleNavScroll();

  /* ==========================================================
     2. MOBILE MENU TOGGLE
     ========================================================== */
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  const navOverlay = document.getElementById('navOverlay');

  function toggleMobileMenu(open) {
    const isOpen = open !== undefined ? open : !navLinks.classList.contains('active');
    navLinks.classList.toggle('active', isOpen);
    hamburger.classList.toggle('active', isOpen);
    navOverlay.classList.toggle('active', isOpen);
    hamburger.setAttribute('aria-expanded', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  }

  if (hamburger) {
    hamburger.addEventListener('click', function (e) {
      e.stopPropagation();
      toggleMobileMenu();
    });
  }

  if (navOverlay) {
    navOverlay.addEventListener('click', function () {
      toggleMobileMenu(false);
    });
  }

  // Close mobile menu on link click
  document.querySelectorAll('.nav-links .nav-link').forEach(function (link) {
    link.addEventListener('click', function () {
      toggleMobileMenu(false);
    });
  });

  // Close menu on escape key
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && navLinks.classList.contains('active')) {
      toggleMobileMenu(false);
    }
  });

  /* ==========================================================
     3. ACTIVE NAVIGATION HIGHLIGHT
     ========================================================== */
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';

  document.querySelectorAll('.nav-links .nav-link').forEach(function (link) {
    var href = link.getAttribute('href');
    if (href === currentPath) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });

  /* ==========================================================
     4. SMOOTH SCROLLING (for anchor links on same page)
     ========================================================== */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var targetId = this.getAttribute('href');
      if (targetId === '#') return;

      var target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        var headerOffset = 80;
        var elementPosition = target.getBoundingClientRect().top;
        var offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  /* ==========================================================
     5. BACK TO TOP BUTTON
     ========================================================== */
  const backToTop = document.getElementById('backToTop');

  function handleBackToTopVisibility() {
    if (window.scrollY > 500) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  }

  if (backToTop) {
    window.addEventListener('scroll', handleBackToTopVisibility, { passive: true });
    handleBackToTopVisibility();

    backToTop.addEventListener('click', function () {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  /* ==========================================================
     6. SCROLL REVEAL ANIMATIONS (Intersection Observer)
     ========================================================== */

  // Create observer for single elements
  const revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  // Observe all elements with data-reveal attribute
  document.querySelectorAll('[data-reveal]').forEach(function (el) {
    revealObserver.observe(el);
  });

  // Create separate observer for staggered groups
  const staggerObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        staggerObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  document.querySelectorAll('[data-stagger]').forEach(function (el) {
    staggerObserver.observe(el);
  });

  /* ==========================================================
     7. COUNTER ANIMATION
     ========================================================== */
  function animateCounter(element) {
    var target = parseInt(element.getAttribute('data-count'), 10);
    if (isNaN(target)) return;

    var duration = 2000;
    var startTime = null;
    var current = 0;

    function step(timestamp) {
      if (!startTime) startTime = timestamp;
      var progress = Math.min((timestamp - startTime) / duration, 1);

      // Ease-out cubic
      var eased = 1 - Math.pow(1 - progress, 3);
      current = Math.floor(eased * target);

      element.textContent = current.toLocaleString();

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        element.textContent = target.toLocaleString();
      }
    }

    requestAnimationFrame(step);
  }

  const counterObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        var target = entry.target;
        animateCounter(target);
        counterObserver.unobserve(target);
      }
    });
  }, {
    threshold: 0.5
  });

  document.querySelectorAll('.stat-number[data-count]').forEach(function (el) {
    counterObserver.observe(el);
  });

  /* ==========================================================
     8. CONTACT FORM VALIDATION
     ========================================================== */
  var contactForm = document.getElementById('contactForm');

  if (contactForm) {
    var formSuccess = document.getElementById('formSuccess');

    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      var isValid = true;

      // Validate Full Name
      var fullName = document.getElementById('fullName');
      var nameGroup = fullName.closest('.form-group');
      if (!fullName.value.trim()) {
        nameGroup.classList.add('error');
        isValid = false;
      } else {
        nameGroup.classList.remove('error');
      }

      // Validate Email
      var email = document.getElementById('email');
      var emailGroup = email.closest('.form-group');
      var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(email.value.trim())) {
        emailGroup.classList.add('error');
        isValid = false;
      } else {
        emailGroup.classList.remove('error');
      }

      // Validate Subject
      var subject = document.getElementById('subject');
      var subjectGroup = subject.closest('.form-group');
      if (!subject.value) {
        subjectGroup.classList.add('error');
        isValid = false;
      } else {
        subjectGroup.classList.remove('error');
      }

      // Validate Message
      var message = document.getElementById('message');
      var messageGroup = message.closest('.form-group');
      if (!message.value.trim()) {
        messageGroup.classList.add('error');
        isValid = false;
      } else {
        messageGroup.classList.remove('error');
      }

      if (isValid) {
        contactForm.style.display = 'none';
        formSuccess.style.display = 'block';

        // Reset form after 5 seconds
        setTimeout(function () {
          contactForm.reset();
          contactForm.style.display = 'block';
          formSuccess.style.display = 'none';

          // Remove all error states
          document.querySelectorAll('.form-group').forEach(function (g) {
            g.classList.remove('error');
          });
        }, 5000);
      }
    });

    // Remove error state on input
    contactForm.querySelectorAll('input, select, textarea').forEach(function (input) {
      input.addEventListener('input', function () {
        var group = this.closest('.form-group');
        if (this.value.trim()) {
          group.classList.remove('error');
        }
      });

      input.addEventListener('blur', function () {
        var group = this.closest('.form-group');
        if (this.value.trim()) {
          group.classList.remove('error');
        }
      });
    });
  }

  /* ==========================================================
     9. BUTTON RIPPLE EFFECT
     ========================================================== */
  document.querySelectorAll('.btn').forEach(function (button) {
    button.addEventListener('click', function (e) {
      var rect = button.getBoundingClientRect();
      var ripple = document.createElement('span');
      ripple.className = 'ripple';

      var size = Math.max(rect.width, rect.height);
      ripple.style.width = ripple.style.height = size + 'px';

      ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
      ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';

      button.appendChild(ripple);

      // Remove ripple after animation
      setTimeout(function () {
        ripple.remove();
      }, 600);
    });
  });

  /* ==========================================================
     10. PARALLAX HERO (subtle scroll effect)
     ========================================================== */
  var hero = document.querySelector('.hero');
  if (hero) {
    window.addEventListener('scroll', function () {
      var scrollPos = window.scrollY;
      if (scrollPos < window.innerHeight) {
        hero.style.backgroundPositionY = scrollPos * 0.4 + 'px';
      }
    }, { passive: true });
  }
});
