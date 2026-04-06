// ===== Header Scroll Effect =====
const header = document.getElementById('siteHeader');

window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 20);
});

// ===== Mobile Toggle =====
const mobileToggle = document.getElementById('mobileToggle');
const mainNav = document.getElementById('mainNav');

mobileToggle.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  mobileToggle.classList.toggle('open');
  mobileToggle.setAttribute('aria-expanded', isOpen);
  document.body.classList.toggle('nav-open', isOpen);
});

// ===== Mega Menu Toggle =====
const megaItems = document.querySelectorAll('.nav-item.has-mega');

megaItems.forEach(item => {
  const btn = item.querySelector('.nav-link');
  const menu = item.querySelector('.mega-menu');

  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    const isActive = item.classList.contains('active');

    // Close all other menus
    megaItems.forEach(other => {
      if (other !== item) {
        other.classList.remove('active');
        other.querySelector('.nav-link').setAttribute('aria-expanded', 'false');
        other.querySelector('.mega-menu').setAttribute('aria-hidden', 'true');
      }
    });

    item.classList.toggle('active', !isActive);
    btn.setAttribute('aria-expanded', !isActive);
    menu.setAttribute('aria-hidden', isActive);
  });
});

// Close menus when clicking outside
document.addEventListener('click', (e) => {
  if (!e.target.closest('.nav-item.has-mega')) {
    megaItems.forEach(item => {
      item.classList.remove('active');
      item.querySelector('.nav-link').setAttribute('aria-expanded', 'false');
      item.querySelector('.mega-menu').setAttribute('aria-hidden', 'true');
    });
  }
});

// Close menus on Escape
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    megaItems.forEach(item => {
      item.classList.remove('active');
      item.querySelector('.nav-link').setAttribute('aria-expanded', 'false');
      item.querySelector('.mega-menu').setAttribute('aria-hidden', 'true');
    });
  }
});

// ===== Carousel =====
const track = document.getElementById('carouselTrack');
const prevBtn = document.querySelector('.carousel-prev');
const nextBtn = document.querySelector('.carousel-next');

if (track && prevBtn && nextBtn) {
  const scrollAmount = 280;

  prevBtn.addEventListener('click', () => {
    track.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
  });

  nextBtn.addEventListener('click', () => {
    track.scrollBy({ left: scrollAmount, behavior: 'smooth' });
  });
}

// ===== Scroll Animations (Intersection Observer) =====
const observerOptions = {
  threshold: 0.15,
  rootMargin: '0px 0px -50px 0px'
};

const fadeObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      fadeObserver.unobserve(entry.target);
    }
  });
}, observerOptions);

// Add fade-in class to sections
document.querySelectorAll(
  '.section-tech .tech-grid,' +
  '.section-business .bento-grid,' +
  '.section-personal .carousel-wrapper,' +
  '.section-carriers .logo-parade,' +
  '.section-stats .stats-grid,' +
  '.section-insights .insights-grid'
).forEach(el => {
  el.classList.add('fade-in');
  fadeObserver.observe(el);
});

// Also animate individual stat cards with stagger
document.querySelectorAll('.stat-card').forEach((card, i) => {
  card.classList.add('fade-in');
  card.style.transitionDelay = `${i * 250}ms`;
  fadeObserver.observe(card);
});

// Also animate individual bento cards with stagger
document.querySelectorAll('.bento-card').forEach((card, i) => {
  card.classList.add('fade-in');
  card.style.transitionDelay = `${i * 200}ms`;
  fadeObserver.observe(card);
});

// ===== Stat Counter Animation =====
const statObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const target = parseInt(el.dataset.target);
      if (!target) return;

      const duration = 3000;
      const start = performance.now();

      const animate = (now) => {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        // Ease out cubic
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(eased * target);

        el.textContent = current.toLocaleString();

        if (progress < 1) {
          requestAnimationFrame(animate);
        }
      };

      requestAnimationFrame(animate);
      statObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-number[data-target]').forEach(el => {
  statObserver.observe(el);
});

// ===== Smooth scroll for anchor links =====
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', (e) => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      e.preventDefault();
      // Close mobile nav if open
      mainNav.classList.remove('open');
      mobileToggle.classList.remove('open');
      document.body.classList.remove('nav-open');

      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});
