/* ============================================
   ABC Public School - Main JavaScript
   Handles: Preloader, Navbar, Dark Mode, 
   Animations, Counters, Lightbox, Forms
   ============================================ */

'use strict';

// ── DOM Ready ──
document.addEventListener('DOMContentLoaded', () => {
  initPreloader();
  initNavbar();
  initDarkMode();
  initScrollToTop();
  initHeroSlider();
  initCounters();
  initGalleryFilter();
  initLightbox();
  initFormValidation();
  initSmoothScroll();
  initLazyLoading();
  initAOS();
});

/* ── Preloader ── */
function initPreloader() {
  const preloader = document.getElementById('preloader');
  if (!preloader) return;

  window.addEventListener('load', () => {
    setTimeout(() => {
      preloader.classList.add('hidden');
      // Remove from DOM after transition
      setTimeout(() => preloader.remove(), 600);
    }, 800);
  });

  // Fallback: hide after 4 seconds max
  setTimeout(() => {
    if (preloader && !preloader.classList.contains('hidden')) {
      preloader.classList.add('hidden');
      setTimeout(() => preloader.remove(), 600);
    }
  }, 4000);
}

/* ── Sticky Navbar ── */
function initNavbar() {
  const navbar = document.getElementById('mainNavbar');
  if (!navbar) return;

  const isTransparent = navbar.classList.contains('navbar-transparent');

  function handleScroll() {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
      if (isTransparent) {
        navbar.classList.remove('navbar-transparent');
      }
    } else {
      navbar.classList.remove('scrolled');
      if (isTransparent) {
        navbar.classList.add('navbar-transparent');
      }
    }
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll(); // Run on page load

  // Set active nav link based on current page (robust to clean URLs without .html)
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const cleanCurrentPage = currentPage.replace('.html', '');
  const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
  
  navLinks.forEach(link => {
    const href = link.getAttribute('href') || '';
    const cleanHref = href.replace('.html', '');
    if (cleanHref === cleanCurrentPage || (cleanCurrentPage === '' && cleanHref === 'index')) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });

  // Close mobile nav on link click
  const navbarCollapse = document.getElementById('navbarNav');
  if (navbarCollapse) {
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);
        if (bsCollapse) bsCollapse.hide();
      });
    });
  }
}

/* ── Dark Mode Toggle ── */
function initDarkMode() {
  const toggle = document.getElementById('darkModeToggle');
  if (!toggle) return;

  const icon = toggle.querySelector('i');
  const savedTheme = localStorage.getItem('theme') || 'light';

  // Apply saved theme
  document.documentElement.setAttribute('data-theme', savedTheme);
  updateIcon(savedTheme);

  toggle.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
    updateIcon(next);
  });

  function updateIcon(theme) {
    if (!icon) return;
    if (theme === 'dark') {
      icon.className = 'fas fa-sun';
    } else {
      icon.className = 'fas fa-moon';
    }
  }
}

/* ── Scroll to Top ── */
function initScrollToTop() {
  const btn = document.getElementById('scrollTopBtn');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ── Hero Image Slider ── */
function initHeroSlider() {
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.hero-slider-dot');
  
  if (slides.length === 0) return;

  let currentSlide = 0;
  let autoSlideInterval;

  function showSlide(index) {
    slides.forEach(s => s.classList.remove('active'));
    dots.forEach(d => d.classList.remove('active'));
    
    currentSlide = index;
    if (currentSlide >= slides.length) currentSlide = 0;
    if (currentSlide < 0) currentSlide = slides.length - 1;
    
    slides[currentSlide].classList.add('active');
    if (dots[currentSlide]) dots[currentSlide].classList.add('active');
  }

  function nextSlide() {
    showSlide(currentSlide + 1);
  }

  // Dot navigation
  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      showSlide(i);
      resetAutoSlide();
    });
  });

  function resetAutoSlide() {
    clearInterval(autoSlideInterval);
    autoSlideInterval = setInterval(nextSlide, 5000);
  }

  // Auto slide
  autoSlideInterval = setInterval(nextSlide, 5000);
}

/* ── Animated Counters ── */
function initCounters() {
  const counters = document.querySelectorAll('.counter');
  if (counters.length === 0) return;

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const counter = entry.target;
        animateCounter(counter);
        counterObserver.unobserve(counter);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(counter => counterObserver.observe(counter));
}

function animateCounter(el) {
  const target = parseInt(el.getAttribute('data-target'), 10);
  const suffix = el.getAttribute('data-suffix') || '';
  const duration = 2000;
  const increment = target / (duration / 16);
  let current = 0;

  function update() {
    current += increment;
    if (current >= target) {
      el.textContent = target.toLocaleString() + suffix;
      return;
    }
    el.textContent = Math.floor(current).toLocaleString() + suffix;
    requestAnimationFrame(update);
  }

  requestAnimationFrame(update);
}

/* ── Gallery Filter ── */
function initGalleryFilter() {
  const filterBtns = document.querySelectorAll('.gallery-filter-btn');
  const items = document.querySelectorAll('.gallery-grid-item');
  
  if (filterBtns.length === 0 || items.length === 0) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Update active button
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      items.forEach(item => {
        if (filter === 'all' || item.getAttribute('data-category') === filter) {
          item.style.display = '';
          item.style.animation = 'fadeInUp 0.5s ease forwards';
        } else {
          item.style.display = 'none';
        }
      });
    });
  });
}

/* ── Lightbox ── */
function initLightbox() {
  const lightbox = document.getElementById('lightbox');
  if (!lightbox) return;

  const lightboxImg = lightbox.querySelector('img');
  const closeBtn = lightbox.querySelector('.lightbox-close');
  const prevBtn = lightbox.querySelector('.lightbox-prev');
  const nextBtn = lightbox.querySelector('.lightbox-next');
  
  let visibleImages = [];
  let currentIndex = 0;

  // Delegate click event to document for elements with data-lightbox
  document.body.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-lightbox]');
    if (!trigger) return;
    
    e.preventDefault();
    
    // Find all currently visible elements with data-lightbox
    const allTriggers = Array.from(document.querySelectorAll('[data-lightbox]'));
    visibleImages = allTriggers
      .filter(el => {
        // Check if parent grid item is visible
        const gridItem = el.closest('.gallery-grid-item');
        if (gridItem) {
          return gridItem.style.display !== 'none';
        }
        return el.style.display !== 'none';
      })
      .map(el => el.getAttribute('data-lightbox'));
      
    const currentSrc = trigger.getAttribute('data-lightbox');
    currentIndex = visibleImages.indexOf(currentSrc);
    
    if (currentIndex !== -1) {
      openLightbox(visibleImages[currentIndex]);
    }
  });

  function openLightbox(src) {
    lightboxImg.src = src;
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  }

  if (closeBtn) closeBtn.addEventListener('click', closeLightbox);

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      if (visibleImages.length === 0) return;
      currentIndex = (currentIndex - 1 + visibleImages.length) % visibleImages.length;
      lightboxImg.src = visibleImages[currentIndex];
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      if (visibleImages.length === 0) return;
      currentIndex = (currentIndex + 1) % visibleImages.length;
      lightboxImg.src = visibleImages[currentIndex];
    });
  }

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft' && prevBtn) prevBtn.click();
    if (e.key === 'ArrowRight' && nextBtn) nextBtn.click();
  });
}

/* ── Form Validation ── */
function initFormValidation() {
  const forms = document.querySelectorAll('.needs-validation');

  forms.forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      e.stopPropagation();

      if (form.checkValidity()) {
        showFormSuccess(form);
      }

      form.classList.add('was-validated');
    });
  });
}

function showFormSuccess(form) {
  const btn = form.querySelector('button[type="submit"]');
  const originalText = btn.innerHTML;
  
  btn.innerHTML = '<i class="fas fa-check-circle me-2"></i>Sent Successfully!';
  btn.disabled = true;
  btn.style.background = 'linear-gradient(135deg, #10B981, #34D399)';

  form.reset();
  form.classList.remove('was-validated');

  setTimeout(() => {
    btn.innerHTML = originalText;
    btn.disabled = false;
    btn.style.background = '';
  }, 3000);
}

/* ── Smooth Scroll for anchor links ── */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

/* ── Lazy Loading Images ── */
function initLazyLoading() {
  const lazyImages = document.querySelectorAll('img[data-src]');
  if (lazyImages.length === 0) return;

  if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.getAttribute('data-src');
          img.removeAttribute('data-src');
          img.classList.add('loaded');
          imageObserver.unobserve(img);
        }
      });
    }, { rootMargin: '50px 0px' });

    lazyImages.forEach(img => imageObserver.observe(img));
  } else {
    // Fallback
    lazyImages.forEach(img => {
      img.src = img.getAttribute('data-src');
      img.removeAttribute('data-src');
    });
  }
}

/* ── Initialize AOS (Animate On Scroll) ── */
function initAOS() {
  if (typeof AOS !== 'undefined') {
    AOS.init({
      duration: 800,
      easing: 'ease-out-cubic',
      once: true,
      offset: 80,
      disable: 'mobile'
    });
  }
}

/* ── Utility: Debounce ── */
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    clearTimeout(timeout);
    timeout = setTimeout(() => func.apply(this, args), wait);
  };
}
