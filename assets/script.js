/* ══════════════════════════════════════
   PORTFOLIO — RenzVASA
   script.js — version corrigée
   ══════════════════════════════════════ */

// ─── BURGER MENU ───────────────────────────────────────────────
const burger   = document.getElementById('burger');
const navLinks = document.getElementById('navLinks');

burger.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  burger.classList.toggle('open', isOpen);
  // FIX: accessibilité — attribut aria mis à jour
  burger.setAttribute('aria-expanded', isOpen);
});

// Fermer le menu au clic sur un lien
navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    navLinks.classList.remove('open');
    burger.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
  });
});

// Fermer le menu au clic en dehors
document.addEventListener('click', (e) => {
  if (!burger.contains(e.target) && !navLinks.contains(e.target)) {
    navLinks.classList.remove('open');
    burger.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
  }
});


// ─── NAVBAR SCROLL ─────────────────────────────────────────────
const nav = document.querySelector('nav');

window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 50);
}, { passive: true });


// ─── SCROLL REVEAL ─────────────────────────────────────────────
// FIX: délai de stagger seulement entre éléments du même groupe
const reveals = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, i * 80);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

reveals.forEach(el => revealObserver.observe(el));


// ─── BARRES DE COMPÉTENCES ──────────────────────────────────────
// FIX: utilisation de la classe .animated au lieu de style.transform inline
// FIX: les barres s'animent à l'entrée dans le viewport (une seule fois)
const compBlocks = document.querySelectorAll('.comp-block');

const barObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      // Stagger sur les barres de ce bloc
      const bars = entry.target.querySelectorAll('.comp-fill');
      bars.forEach((bar, i) => {
        setTimeout(() => {
          bar.classList.add('animated');
        }, i * 120);
      });
      barObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

compBlocks.forEach(b => barObserver.observe(b));


// ─── MISE À JOUR ANNÉE FOOTER ───────────────────────────────────
// Facultatif : maintient l'année à jour automatiquement
const yearSpan = document.querySelector('footer .footer-accent');
if (yearSpan && yearSpan.textContent.match(/\d{4}/)) {
  yearSpan.textContent = new Date().getFullYear() + ' RenzVASA';
}
