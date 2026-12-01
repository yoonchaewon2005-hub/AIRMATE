// The poster stays visible until a video frame can actually be presented.
const hero = document.querySelector('.hero');
const video = document.querySelector('#hero-video');
const play = document.querySelector('#hero-play');
const sound = document.querySelector('#hero-sound');

function updateSound() {
  sound.setAttribute('aria-pressed', String(video.muted));
  sound.setAttribute('aria-label', video.muted ? '소리 켜기' : '음소거');
  sound.textContent = video.muted ? '×' : '♪';
}

async function startHero(allowMuted = false) {
  if (video.ended) return;
  try {
    await video.play();
    play.hidden = true;
  } catch (error) {
    if (error.name !== 'NotAllowedError') return;
    if (allowMuted) {
      video.muted = true;
      updateSound();
      await startHero();
    } else {
      play.hidden = false;
    }
  }
}

video.addEventListener('playing', () => {
  if (typeof video.requestVideoFrameCallback === 'function') {
    video.requestVideoFrameCallback(() => hero.classList.add('is-playing'));
  } else {
    hero.classList.add('is-playing');
  }
  sound.hidden = false;
});
video.addEventListener('ended', () => {
  // Leave the same video element at its terminal frame.
  sound.hidden = true;
  play.hidden = true;
});
video.addEventListener('error', () => {
  hero.classList.remove('is-playing');
  play.hidden = true;
  sound.hidden = true;
});

play.addEventListener('click', () => {
  video.muted = false;
  updateSound();
  startHero();
});
sound.addEventListener('click', () => {
  video.muted = !video.muted;
  updateSound();
});
startHero(true);

const floatingControls = document.querySelector('.floating-controls');
const syncControls = () => {
  floatingControls.hidden = hero.getBoundingClientRect().bottom > 0;
};
window.addEventListener('scroll', syncControls, { passive: true });
window.addEventListener('resize', syncControls);
window.addEventListener('pageshow', event => {
  if (!event.persisted) window.scrollTo({ top: 0, behavior: 'instant' });
  syncControls();
});
syncControls();

document.querySelectorAll('a[href="#opening"]').forEach(link => {
  link.addEventListener('click', event => {
    event.preventDefault();
    hero.focus({ preventScroll: true });
    window.scrollTo({ top: 0 });
  });
});

if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('entered');
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.18 });
  document.querySelectorAll('[data-motion]').forEach(element => observer.observe(element));
}

// Touch screens can preview the same alternate card art with a tap.
if (matchMedia('(hover: none)').matches) {
  document.querySelectorAll('.life-card').forEach(card => {
    card.addEventListener('click', () => card.classList.toggle('is-flipped'));
  });
}
