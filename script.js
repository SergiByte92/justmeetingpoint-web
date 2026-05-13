const header = document.querySelector('[data-header]');
const nav = document.querySelector('[data-nav]');
const navToggle = document.querySelector('[data-nav-toggle]');
const toast = document.querySelector('[data-toast]');
const lightbox = document.querySelector('[data-lightbox-modal]');
const lightboxImage = lightbox?.querySelector('img');
const lightboxCaption = lightbox?.querySelector('p');
const lightboxClose = document.querySelector('[data-lightbox-close]');

function setHeaderState() {
  header?.classList.toggle('is-scrolled', window.scrollY > 8);
}

function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('is-visible');
  clearTimeout(showToast.timeout);
  showToast.timeout = setTimeout(() => toast.classList.remove('is-visible'), 2200);
}

function openLightbox(src, caption) {
  if (!lightbox || !lightboxImage || !lightboxCaption) return;
  lightboxImage.src = src;
  lightboxImage.alt = caption || 'Captura de JustMeetingPoint';
  lightboxCaption.textContent = caption || '';
  lightbox.classList.add('is-open');
  lightbox.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  if (!lightbox || !lightboxImage) return;
  lightbox.classList.remove('is-open');
  lightbox.setAttribute('aria-hidden', 'true');
  lightboxImage.src = '';
  document.body.style.overflow = '';
}

setHeaderState();
window.addEventListener('scroll', setHeaderState, { passive: true });

navToggle?.addEventListener('click', () => {
  const isOpen = nav?.classList.toggle('is-open');
  navToggle.setAttribute('aria-expanded', String(Boolean(isOpen)));
});

nav?.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('is-open');
    navToggle?.setAttribute('aria-expanded', 'false');
  });
});

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', event => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

const sections = [...document.querySelectorAll('main .section-anchor[id]')];
const navLinks = [...document.querySelectorAll('.site-nav a[href^="#"]')];

const activeObserver = new IntersectionObserver(entries => {
  const visible = entries
    .filter(entry => entry.isIntersecting)
    .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

  if (!visible) return;

  navLinks.forEach(link => {
    link.classList.toggle('is-active', link.getAttribute('href') === `#${visible.target.id}`);
  });
}, { rootMargin: '-30% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] });

sections.forEach(section => activeObserver.observe(section));

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('is-visible');
    revealObserver.unobserve(entry.target);
  });
}, { threshold: 0.16 });

document.querySelectorAll('.comparison-card, .step-card, .feature-card, .screenshot-card, .download-card, .manual-card, .arch-node, .tech-grid article, .repo-card, .video-panel')
  .forEach((element, index) => {
    element.classList.add('reveal');
    element.style.transitionDelay = `${Math.min(index % 4, 3) * 55}ms`;
    revealObserver.observe(element);
  });

document.querySelectorAll('[data-lightbox]').forEach(button => {
  button.addEventListener('click', () => {
    openLightbox(button.dataset.lightbox, button.dataset.caption);
  });
});

lightboxClose?.addEventListener('click', closeLightbox);
lightbox?.addEventListener('click', event => {
  if (event.target === lightbox) closeLightbox();
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') closeLightbox();
});

document.querySelectorAll('.copyable').forEach(element => {
  element.addEventListener('click', async () => {
    const value = element.dataset.copy || element.textContent.trim();
    try {
      await navigator.clipboard.writeText(value);
      showToast('Copiado al portapapeles');
    } catch {
      showToast(value);
    }
  });
});

document.querySelector('[data-play-demo]')?.addEventListener('click', () => {
  const video = document.querySelector('video');
  if (!video) return;
  setTimeout(() => video.play().catch(() => {}), 620);
});

document.querySelector('[data-year]').textContent = new Date().getFullYear();

console.log('%cJustMeetingPoint Web v1.0.0', 'color:#1A73E8;font-weight:800;font-size:16px;');
console.log('Repositorio web: https://github.com/SergiByte92/justmeetingpoint-web');
