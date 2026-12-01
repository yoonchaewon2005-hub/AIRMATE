// The poster stays visible until a video frame can actually be presented.
const hero = document.querySelector('.hero');
const video = document.querySelector('#hero-video');
const play = document.querySelector('#hero-play');
const sound = document.querySelector('#hero-sound');

async function startHero() {
  if (video.ended) return;
  try {
    await video.play();
    play.hidden = true;
  } catch (error) {
    if (error.name === 'NotAllowedError') play.hidden = false;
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

play.addEventListener('click', startHero);
sound.addEventListener('click', () => {
  video.muted = !video.muted;
  sound.setAttribute('aria-pressed', String(video.muted));
  sound.setAttribute('aria-label', video.muted ? '소리 켜기' : '음소거');
  sound.textContent = video.muted ? '×' : '♪';
});

// The deployment includes a small manifest that enables the optional media.
fetch('./assets/video/hero.json')
  .then(response => response.ok ? response.json() : null)
  .then(media => {
    if (!media?.enabled) return;
    video.src = video.dataset.src;
    startHero();
  })
  .catch(() => { /* The poster remains visible. */ });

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
