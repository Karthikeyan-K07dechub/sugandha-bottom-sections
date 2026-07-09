/**
 * Sugandha Landing Page - trimmed interactions
 */

gsap.registerPlugin(ScrollTrigger);

document.addEventListener('DOMContentLoaded', () => {
  initScrollAnimations();
  initPetalDecorations();
  initParallax();
  initPlayButtons();
});

function initScrollAnimations() {
  const sections = document.querySelectorAll('.section-animate');

  sections.forEach((section) => {
    gsap.to(section, {
      scrollTrigger: {
        trigger: section,
        start: 'top 85%',
        toggleActions: 'play none none none',
        onEnter: () => section.classList.add('is-visible'),
      },
      opacity: 1,
      y: 0,
      duration: 1,
      ease: 'power2.out',
    });
  });
}

function initPetalDecorations() {
  const petals = [
    { x: '38%', y: '69%', w: 151, h: 155, r: 5 },
    { x: '59%', y: '59%', w: 84, h: 88, r: -8 },
    { x: '55%', y: '34%', w: 105, h: 111, r: 12 },
  ];

  const container = document.querySelector('[data-petals="catalogue"]');
  if (!container) return;

  petals.forEach((cfg, i) => {
    const petal = document.createElement('div');
    petal.className = 'petal';
    petal.style.cssText = `
      left: ${cfg.x};
      top: ${cfg.y};
      width: ${cfg.w}px;
      height: ${cfg.h}px;
      transform: rotate(${cfg.r}deg);
    `;
    container.appendChild(petal);

    gsap.to(petal, {
      y: `+=${8 + (i % 3) * 4}`,
      rotation: cfg.r + (i % 2 ? 6 : -6),
      duration: 2.5 + i * 0.3,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    });
  });
}

function initParallax() {
  if (!document.querySelector('.catalogue')) return;

  gsap.to('.catalogue__glow, .reels__glow', {
    scrollTrigger: {
      trigger: '.catalogue',
      start: 'top bottom',
      end: 'bottom top',
      scrub: true,
    },
    scale: 1.15,
    ease: 'none',
  });
}

function initPlayButtons() {
  document.querySelectorAll('.play-btn').forEach((btn) => {
    gsap.to(btn, {
      boxShadow: '0 0 0 8px rgba(255,255,255,0.15)',
      duration: 1.2,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    });

    btn.addEventListener('click', () => {
      gsap.fromTo(btn, { scale: 0.9 }, { scale: 1, duration: 0.3, ease: 'back.out(2)' });
    });
  });
}
