// ===== PIN / LOCK (change CERT_PIN to your preferred 4-digit PIN) =====
const CERT_PIN = '5678';
let certUnlocked = false;

function handleLockToggle() {
  if (certUnlocked) {
    lockCerts();
  } else {
    openPinModal();
  }
}

function openPinModal() {
  document.getElementById('pinModal').classList.add('open');
  document.body.style.overflow = 'hidden';
  clearPinInputs();
  document.querySelectorAll('.pin-digit')[0].focus();
}

function closePinModal() {
  document.getElementById('pinModal').classList.remove('open');
  document.body.style.overflow = '';
  clearPinInputs();
  document.getElementById('pinError').textContent = '';
}

function clearPinInputs() {
  document.querySelectorAll('.pin-digit').forEach(i => {
    i.value = '';
    i.classList.remove('error');
  });
}

function verifyPin() {
  const digits = document.querySelectorAll('.pin-digit');
  const entered = Array.from(digits).map(i => i.value).join('');
  if (entered === CERT_PIN) {
    unlockCerts();
    closePinModal();
  } else {
    document.getElementById('pinError').textContent = 'Incorrect PIN. Please try again.';
    digits.forEach(d => { d.classList.add('error'); d.value = ''; });
    setTimeout(() => digits.forEach(d => d.classList.remove('error')), 600);
    digits[0].focus();
  }
}

function unlockCerts() {
  certUnlocked = true;
  document.getElementById('certGrid').classList.add('unlocked');
  document.getElementById('certFilterBar').style.display = 'flex';
  document.getElementById('lockStatusText').textContent = 'Certificates are visible';
  document.querySelector('.lock-icon').textContent = '🔓';
  document.getElementById('lockToggleBtn').textContent = '🔒 Hide Certificates';
  document.getElementById('lockToggleBtn').style.borderColor = 'var(--primary)';
}

function lockCerts() {
  certUnlocked = false;
  document.getElementById('certGrid').classList.remove('unlocked');
  document.getElementById('certFilterBar').style.display = 'none';
  document.getElementById('lockStatusText').textContent = 'Certificates are hidden';
  document.querySelector('.lock-icon').textContent = '🔒';
  document.getElementById('lockToggleBtn').textContent = '🔓 Unlock to View';
  document.getElementById('lockToggleBtn').style.borderColor = '';
}

// Auto-advance PIN digits
document.addEventListener('DOMContentLoaded', () => {
  const digits = document.querySelectorAll('.pin-digit');
  digits.forEach((digit, i) => {
    digit.addEventListener('input', () => {
      digit.value = digit.value.replace(/\D/g, '');
      if (digit.value && i < digits.length - 1) digits[i + 1].focus();
      if (i === digits.length - 1 && digit.value) verifyPin();
    });
    digit.addEventListener('keydown', (e) => {
      if (e.key === 'Backspace' && !digit.value && i > 0) digits[i - 1].focus();
    });
  });
});

// ===== LIGHTBOX =====
const lightbox = document.getElementById('lightbox');

function openLightbox(src, title, issuer, year) {
  document.getElementById('lightboxImg').src = src;
  document.getElementById('lightboxImg').alt = title;
  document.getElementById('lightboxTitle').innerHTML = title;
  document.getElementById('lightboxIssuer').textContent = issuer;
  document.getElementById('lightboxYear').textContent = year;
  lightbox.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  lightbox.classList.remove('open');
  document.body.style.overflow = '';
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeLightbox();
});

// ===== NAVBAR SCROLL =====
const navbar = document.getElementById('navbar');
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
    backToTop.classList.add('visible');
  } else {
    navbar.classList.remove('scrolled');
    backToTop.classList.remove('visible');
  }

  highlightNav();
});

// ===== HAMBURGER MENU =====
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});

navLinks.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

// ===== ACTIVE NAV HIGHLIGHT =====
function highlightNav() {
  const sections = document.querySelectorAll('section[id]');
  const navItems = document.querySelectorAll('.nav-link');
  let current = '';

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });

  navItems.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
}

// ===== CERTIFICATE FILTER =====
const filterBtns = document.querySelectorAll('.filter-btn');
const certCards = document.querySelectorAll('.cert-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.getAttribute('data-filter');

    certCards.forEach(card => {
      if (filter === 'all' || card.getAttribute('data-category') === filter) {
        card.classList.remove('hidden');
        card.style.animation = 'fadeInUp 0.4s ease forwards';
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

// ===== CONTACT FORM =====
const contactForm = document.getElementById('contactForm');
const formNote = document.getElementById('formNote');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const btn = contactForm.querySelector('button[type="submit"]');
  btn.textContent = 'Sending...';
  btn.disabled = true;

  setTimeout(() => {
    formNote.textContent = '✓ Message sent! I will get back to you soon.';
    contactForm.reset();
    btn.textContent = 'Send Message';
    btn.disabled = false;
    setTimeout(() => { formNote.textContent = ''; }, 5000);
  }, 1000);
});

// ===== SCROLL REVEAL ANIMATION =====
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -40px 0px'
};

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
      revealObserver.unobserve(entry.target);
    }
  });
}, observerOptions);

const style = document.createElement('style');
style.textContent = `
  .reveal {
    opacity: 0;
    transform: translateY(30px);
    transition: opacity 0.6s ease, transform 0.6s ease;
  }
  .reveal.revealed {
    opacity: 1;
    transform: translateY(0);
  }
  .reveal-delay-1 { transition-delay: 0.1s; }
  .reveal-delay-2 { transition-delay: 0.2s; }
  .reveal-delay-3 { transition-delay: 0.3s; }

  @keyframes fadeInUp {
    from { opacity: 0; transform: translateY(16px); }
    to   { opacity: 1; transform: translateY(0); }
  }
`;
document.head.appendChild(style);

document.querySelectorAll(
  '.skill-card, .cert-card, .timeline-item, .contact-item, .about-card, .stat'
).forEach((el, i) => {
  el.classList.add('reveal');
  if (i % 3 === 1) el.classList.add('reveal-delay-1');
  if (i % 3 === 2) el.classList.add('reveal-delay-2');
  revealObserver.observe(el);
});
