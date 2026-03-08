/* ============================================================
   LEOPOLDINA CARNES — script.js
   ============================================================ */

// ── Navbar: muda estilo ao scrollar ──
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

// ── Menu mobile ──
const menuToggle = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');

menuToggle.addEventListener('click', () => {
  const open = mobileMenu.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', open);
});

// Fecha menu ao clicar em um link
mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

// ── Fade-in ao entrar na viewport ──
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

// ── Formulário: abre WhatsApp com dados preenchidos ──
const form = document.getElementById('contatoForm');
const WA_NUMBER = '55XXXXXXXXXXX'; // ← substituir pelo número real

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const nome      = form.nome.value.trim();
  const telefone  = form.telefone.value.trim();
  const mensagem  = form.mensagem.value.trim();

  if (!nome || !telefone || !mensagem) return;

  const texto = `Olá! Meu nome é *${nome}* (${telefone}).\n\n${mensagem}`;
  const url   = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(texto)}`;

  window.open(url, '_blank', 'noopener');
});
