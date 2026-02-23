/* =====================================================
   NEXUS ENGENHARIA - Main JavaScript
   ===================================================== */

// ---- Navbar scroll ----
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 40) navbar.classList.add('scrolled');
  else navbar.classList.remove('scrolled');
});

// ---- Mobile menu ----
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
const navCta = document.getElementById('navCta');
if (hamburger) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    if (navLinks) navLinks.classList.toggle('open');
    if (navCta) navCta.classList.toggle('open');
  });
  document.querySelectorAll('#navLinks a, #navCta a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      if (navLinks) navLinks.classList.remove('open');
      if (navCta) navCta.classList.remove('open');
    });
  });
}

// ---- Active nav link ----
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('#navLinks a').forEach(link => {
  const href = link.getAttribute('href');
  if (href === currentPage || (currentPage === '' && href === 'index.html')) {
    link.classList.add('active');
  }
});

// ---- Accordion ----
document.querySelectorAll('.accordion-header').forEach(header => {
  header.addEventListener('click', () => {
    const item = header.parentElement;
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.accordion-item').forEach(i => i.classList.remove('open'));
    if (!isOpen) item.classList.add('open');
  });
});

// ---- Portfolio filter ----
const filterBtns = document.querySelectorAll('.filter-btn');
const portfolioCards = document.querySelectorAll('.portfolio-full-card[data-category]');
if (filterBtns.length) {
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.dataset.filter;
      portfolioCards.forEach(card => {
        if (cat === 'todos' || card.dataset.category === cat) {
          card.style.display = '';
          setTimeout(() => { card.style.opacity = 1; card.style.transform = 'scale(1)'; }, 10);
        } else {
          card.style.opacity = 0;
          card.style.transform = 'scale(0.95)';
          setTimeout(() => { card.style.display = 'none'; }, 250);
        }
      });
    });
  });
}

// ---- Contact form ----
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', e => {
    e.preventDefault();
    const name = contactForm.querySelector('[name="nome"]').value.trim();
    const phone = contactForm.querySelector('[name="telefone"]').value.trim();
    const service = contactForm.querySelector('[name="servico"]').value;
    const msg = contactForm.querySelector('[name="mensagem"]').value.trim();
    const whatsappNum = '5587999745127';
    const text = `Olá! Meu nome é *${name}*.\n\nTelefone: ${phone}\nServiço de interesse: *${service}*\n\nMensagem: ${msg}\n\n_Enviado pelo site Nexus Engenharia_`;
    const url = `https://wa.me/${whatsappNum}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
    const success = document.getElementById('formSuccess');
    if (success) { success.classList.add('show'); setTimeout(() => success.classList.remove('show'), 5000); }
    contactForm.reset();
  });
}

// ---- Smooth reveal on scroll ----
const revealEls = document.querySelectorAll('.service-card, .diferencial-item, .testimonial-card, .portfolio-full-card, .blog-card, .mvv-card, .processo-step');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealEls.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = 'opacity 0.55s ease, transform 0.55s ease';
    observer.observe(el);
  });
}

// ---- Counter animation ----
function animateCounter(el) {
  const target = parseInt(el.dataset.target, 10);
  const duration = 1800;
  const start = performance.now();
  const update = (now) => {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(eased * target) + (el.dataset.suffix || '');
    if (progress < 1) requestAnimationFrame(update);
  };
  requestAnimationFrame(update);
}

const counters = document.querySelectorAll('[data-target]');
if (counters.length && 'IntersectionObserver' in window) {
  const cObs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        cObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(c => cObs.observe(c));
}
