/**
 * YogaSathi — Main JS (Animations, UI Interactions)
 * ===================================================
 * Handles: Scroll reveal, dark mode, ripple, navbar, parallax
 */

// ══════════════════════════════════════════════════════════
//  PAGE LOADER
// ══════════════════════════════════════════════════════════
function initPageLoader() {
  const loader = document.getElementById('pageLoader');
  if (!loader) return;

  window.addEventListener('load', () => {
    setTimeout(() => {
      loader.classList.add('hidden');
    }, 1800);
  });
}

// ══════════════════════════════════════════════════════════
//  NAVBAR SCROLL BEHAVIOR
// ══════════════════════════════════════════════════════════
function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const current = window.scrollY;

    if (current > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    lastScroll = current;
  }, { passive: true });
}

// ══════════════════════════════════════════════════════════
//  MOBILE MENU
// ══════════════════════════════════════════════════════════
function initMobileMenu() {
  const hamburger   = document.getElementById('hamburger');
  const mobileMenu  = document.getElementById('mobileMenu');
  const closeMenu   = document.getElementById('closeMenu');

  if (!hamburger || !mobileMenu) return;

  hamburger.addEventListener('click', () => {
    mobileMenu.classList.add('open');
    document.body.style.overflow = 'hidden';
  });

  const closeHandler = () => {
    mobileMenu.classList.remove('open');
    document.body.style.overflow = '';
  };

  if (closeMenu) closeMenu.addEventListener('click', closeHandler);

  // Close on link click
  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeHandler);
  });
}

// ══════════════════════════════════════════════════════════
//  SCROLL REVEAL (Intersection Observer)
// ══════════════════════════════════════════════════════════
function initScrollReveal() {
  const revealEls = document.querySelectorAll(
    '.reveal, .reveal-left, .reveal-right, .reveal-scale, .stagger-children'
  );

  if (!revealEls.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  revealEls.forEach(el => observer.observe(el));
}

// ══════════════════════════════════════════════════════════
//  RIPPLE EFFECT
// ══════════════════════════════════════════════════════════
function initRipple() {
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.btn, .complete-btn, .ripple-target');
    if (!btn) return;

    const rect   = btn.getBoundingClientRect();
    const size   = Math.max(rect.width, rect.height);
    const x      = e.clientX - rect.left - size / 2;
    const y      = e.clientY - rect.top  - size / 2;

    const ripple = document.createElement('span');
    ripple.className   = 'ripple';
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left  = x + 'px';
    ripple.style.top   = y + 'px';

    btn.appendChild(ripple);
    ripple.addEventListener('animationend', () => ripple.remove());
  });
}

// ══════════════════════════════════════════════════════════
//  DARK MODE TOGGLE
// ══════════════════════════════════════════════════════════
function initDarkMode() {
  const toggleBtns = document.querySelectorAll('.theme-toggle');
  const saved      = localStorage.getItem('yogasathi-theme') || 'light';

  applyTheme(saved);

  toggleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme') || 'light';
      const next    = current === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      localStorage.setItem('yogasathi-theme', next);
    });
  });
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  document.querySelectorAll('.theme-toggle').forEach(btn => {
    btn.classList.toggle('dark', theme === 'dark');
    const icon = btn.querySelector('.theme-icon');
    if (icon) icon.textContent = theme === 'dark' ? '☀️' : '🌙';
  });
}

// ══════════════════════════════════════════════════════════
//  ANIMATED COUNTERS
// ══════════════════════════════════════════════════════════
function initCounters() {
  const counterEls = document.querySelectorAll('[data-counter]');
  if (!counterEls.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el      = entry.target;
        const target  = parseInt(el.dataset.counter, 10);
        const suffix  = el.dataset.suffix || '';
        const dur     = 1800;
        const start   = Date.now();

        const tick = () => {
          const elapsed = Date.now() - start;
          const progress = Math.min(elapsed / dur, 1);
          const eased    = 1 - Math.pow(1 - progress, 3);
          el.textContent = Math.floor(eased * target) + suffix;
          if (progress < 1) requestAnimationFrame(tick);
        };

        tick();
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  counterEls.forEach(el => observer.observe(el));
}

// ══════════════════════════════════════════════════════════
//  FLOATING LEAVES GENERATOR
// ══════════════════════════════════════════════════════════
function initLeaves(containerId = 'leavesContainer') {
  const container = document.getElementById(containerId);
  if (!container) return;

  const leafSymbols = ['🍃', '🌿', '☘️', '🍀'];
  const leafCount   = 8;

  for (let i = 0; i < leafCount; i++) {
    const leaf         = document.createElement('div');
    leaf.className     = 'leaf';
    leaf.textContent   = leafSymbols[Math.floor(Math.random() * leafSymbols.length)];
    leaf.style.left    = Math.random() * 100 + '%';
    leaf.style.fontSize= (Math.random() * 1.5 + 0.8) + 'rem';
    leaf.style.animationDuration  = (Math.random() * 12 + 10) + 's';
    leaf.style.animationDelay     = (Math.random() * -20) + 's';
    container.appendChild(leaf);
  }
}

// ══════════════════════════════════════════════════════════
//  ACTIVE NAV LINK (Bottom Nav & Sidebar)
// ══════════════════════════════════════════════════════════
function initActiveNav() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks    = document.querySelectorAll(
    '.sidebar-nav-item, .bottom-nav-item, .nav-link'
  );

  navLinks.forEach(link => {
    const href = link.getAttribute('href') || '';
    if (href === currentPage || href.includes(currentPage)) {
      link.classList.add('active');
    }
  });
}

// ══════════════════════════════════════════════════════════
//  SMOOTH PAGE TRANSITION
// ══════════════════════════════════════════════════════════
function initPageTransition() {
  const main = document.querySelector('main, .app-content, .page-transition');
  if (main) main.classList.add('page-transition');
}

// ══════════════════════════════════════════════════════════
//  HERO PARALLAX
// ══════════════════════════════════════════════════════════
function initParallax() {
  const heroFigure = document.querySelector('.hero-figure');
  if (!heroFigure) return;

  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    heroFigure.style.transform = `translateY(${y * 0.12}px)`;
  }, { passive: true });
}

// ══════════════════════════════════════════════════════════
//  CONTACT FORM
// ══════════════════════════════════════════════════════════
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn  = form.querySelector('[type="submit"]');
    const name = document.getElementById('contactName').value.trim();
    const email= document.getElementById('contactEmail').value.trim();
    const msg  = document.getElementById('contactMessage').value.trim();

    if (!name || !email || !msg) {
      showToast('Please fill in all fields.', 'warning');
      return;
    }

    setButtonLoading(btn, true);

    try {
      // 1. Save backup to Firebase
      await db.collection('contactMessages').add({
        name, email, message: msg,
        timestamp: firebase.firestore.FieldValue.serverTimestamp()
      });
      
      showToast('✅ Redirecting to WhatsApp...', 'success');
      
      // 2. Open WhatsApp directly to your number
      const myPhoneNumber = "916303248510";
      const waMessage = `Namaste! 🙏\n\n*Name:* ${name}\n*Email:* ${email}\n\n*Message:*\n${msg}`;
      const waUrl = `https://wa.me/${myPhoneNumber}?text=${encodeURIComponent(waMessage)}`;
      
      setTimeout(() => {
        window.open(waUrl, '_blank');
        form.reset();
      }, 1000);

    } catch (err) {
      showToast('Failed to send message. Please try again.', 'error');
    } finally {
      setButtonLoading(btn, false);
    }
  });
}

// ══════════════════════════════════════════════════════════
//  QUOTE OF THE DAY
// ══════════════════════════════════════════════════════════
const yogaQuotes = [
  "Yoga is the journey of the self, through the self, to the self.",
  "The pose begins when you want to leave it.",
  "Yoga is the fountain of youth. You're only as young as your spine is flexible.",
  "Inhale the future, exhale the past.",
  "Your body is your temple. Keep it pure and clean for the soul to reside in.",
  "Take care of your body. It's the only place you have to live.",
  "Yoga does not just change the way we see things, it transforms the person who sees.",
  "Breathe deeply, until sweet air extinguishes the burn of fear in your lungs.",
  "Yoga is the art of waking up.",
  "In the midst of movement and chaos, keep stillness inside of you.",
  "True yoga is not about the shape of your body, but the shape of your life.",
  "The nature of yoga is to shine the light of awareness into the darkest corners of the body.",
  "Meditation is not a way of making your mind quiet. It's a way of entering into the quiet that's already there.",
  "Yoga is a light which, once lit, will never dim. The better your practice, the brighter your flame.",
  "Peace comes from within. Do not seek it without.",
];

function getDailyQuote() {
  const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0)) / 86400000);
  return yogaQuotes[dayOfYear % yogaQuotes.length];
}

function renderDailyQuote() {
  const el = document.getElementById('dailyQuote');
  if (el) el.textContent = '"' + getDailyQuote() + '"';
}

// ══════════════════════════════════════════════════════════
//  GREETING
// ══════════════════════════════════════════════════════════
function renderGreeting() {
  const el   = document.getElementById('greetingTime');
  const hour = new Date().getHours();

  let greeting;
  if (hour < 12)      greeting = '🌅 Good Morning';
  else if (hour < 17) greeting = '☀️ Good Afternoon';
  else if (hour < 20) greeting = '🌇 Good Evening';
  else                greeting = '🌙 Good Night';

  if (el) el.textContent = greeting;
}

// ══════════════════════════════════════════════════════════
//  INIT ALL (called on DOMContentLoaded)
// ══════════════════════════════════════════════════════════
document.addEventListener('DOMContentLoaded', () => {
  initPageLoader();
  initNavbar();
  initMobileMenu();
  initScrollReveal();
  initRipple();
  initDarkMode();
  initCounters();
  initLeaves();
  initActiveNav();
  initPageTransition();
  initParallax();
  initContactForm();
  renderDailyQuote();
  renderGreeting();
});
