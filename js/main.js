/**
 * Sugandha Landing Page - trimmed interactions
 */

gsap.registerPlugin(ScrollTrigger);

document.addEventListener('DOMContentLoaded', () => {
  initScrollAnimations();
  initPetalDecorations();
  initParallax();
  initPlayButtons();
  initPromiseMobileSlider();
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
  let activeVideo = null;

  const stopVideo = (video, triggerBtn) => {
    if (!video) return;
    video.pause();
    video.currentTime = 0;
    video.classList.remove('is-active');
    if (triggerBtn) {
      triggerBtn.setAttribute('aria-label', 'Play video');
      triggerBtn.hidden = false;
      gsap.to(triggerBtn, {
        autoAlpha: 1,
        duration: 0.22,
        ease: 'power2.out',
      });
    }
    if (activeVideo === video) activeVideo = null;
  };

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
      const container = btn.closest('.reels__video-card, .footer-banner');
      const video = container?.querySelector('.inline-video');
      if (!video) return;

      if (activeVideo && activeVideo !== video) {
        const activeBtn = activeVideo.closest('.reels__video-card, .footer-banner')?.querySelector('.play-btn');
        stopVideo(activeVideo, activeBtn);
      }

      if (!video.getAttribute('src')) {
        video.setAttribute('src', video.dataset.videoSrc || '');
      }

      video.classList.add('is-active');
      activeVideo = video;

      gsap.to(btn, {
        autoAlpha: 0,
        duration: 0.18,
        ease: 'power2.out',
        onComplete: () => {
          btn.hidden = true;
        },
      });

      const playPromise = video.play();
      if (playPromise?.catch) {
        playPromise.catch(() => {
          stopVideo(video, btn);
        });
      }
    });
  });

  document.querySelectorAll('.inline-video').forEach((video) => {
    video.addEventListener('click', () => {
      const btn = video.closest('.reels__video-card, .footer-banner')?.querySelector('.play-btn');
      stopVideo(video, btn);
    });

    video.addEventListener('ended', () => {
      const btn = video.closest('.reels__video-card, .footer-banner')?.querySelector('.play-btn');
      stopVideo(video, btn);
    });
  });
}

function initPromiseMobileSlider() {
  const slider = document.querySelector('.promise__mobile');
  if (!slider) return;

  const track = slider.querySelector('.promise__mobile-track');
  const viewport = slider.querySelector('.promise__mobile-viewport');
  const items = Array.from(slider.querySelectorAll('.promise__mobile-item'));
  const prevBtn = slider.querySelector('.promise__nav--prev');
  const nextBtn = slider.querySelector('.promise__nav--next');
  if (!track || !viewport || items.length <= 1 || !prevBtn || !nextBtn) return;

  let index = 0;

  const sync = () => {
    const maxOffset = Math.max(0, track.scrollWidth - viewport.clientWidth);
    const offset = Math.min(items[index]?.offsetLeft ?? 0, maxOffset);
    track.style.transform = `translateX(-${offset}px)`;
    prevBtn.disabled = index === 0;
    nextBtn.disabled = offset >= maxOffset || index >= items.length - 1;
  };

  prevBtn.addEventListener('click', () => {
    if (index === 0) return;
    index -= 1;
    sync();
  });

  nextBtn.addEventListener('click', () => {
    if (index === items.length - 1) return;
    index += 1;
    sync();
  });

  window.addEventListener('resize', sync);
  sync();
}
