// The poster stays visible until a video frame can actually be presented.
const hero = document.querySelector('.hero');
const video = document.querySelector('#hero-video');
const play = document.querySelector('#hero-play');
const sound = document.querySelector('#hero-sound');
const replay = document.querySelector('#hero-replay');

function updateSound() {
  sound.setAttribute('aria-pressed', String(video.muted));
  sound.setAttribute('aria-label', video.muted ? '소리 켜기' : '음소거');
  sound.textContent = video.muted ? '×' : '♪';
}

async function startHero(allowMuted = false) {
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
  replay.hidden = false;
});
video.addEventListener('ended', () => {
  // Leave the same video element at its terminal frame.
  sound.hidden = true;
  play.hidden = true;
});
video.addEventListener('error', () => {
  hero.classList.remove('is-playing');
  replay.hidden = true;
  play.hidden = true;
  sound.hidden = true;
});

play.addEventListener('click', () => {
  video.muted = false;
  updateSound();
  startHero();
});
replay.addEventListener('click', () => {
  video.currentTime = 0;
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
    tabs.forEach(tab => tab.removeAttribute('aria-current'));
    hero.focus({ preventScroll: true });
    window.scrollTo({ top: 0 });
  });
});

const tabs = [...document.querySelectorAll('.site-tabs a:not(.brand-crop)')];
tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    tabs.forEach(item => item.removeAttribute('aria-current'));
    tab.setAttribute('aria-current', 'location');
  });
});

// Keep the full copy in the layout and reveal a separate visual layer.
function typeCopy(copy) {
  let totalDuration = 0;
  const overlays = [...copy.querySelectorAll('[data-type-line]')].map(line => {
    const duration = Number(line.dataset.typeLine);
    const start = totalDuration;
    totalDuration += duration;
    return {
      element: line.querySelector('.typing-reveal'),
      text: Array.from(line.firstElementChild.textContent),
      duration,
      start
    };
  });
  const started = performance.now();
  function paint(now) {
    const elapsed = now - started;
    for (const { element, text, duration, start } of overlays) {
      const count = Math.max(0, Math.floor(text.length * (elapsed - start) / duration));
      element.textContent = text.slice(0, count).join('');
    }
    if (elapsed < totalDuration) requestAnimationFrame(paint);
    else copy.classList.remove('typing-ready');
  }
  requestAnimationFrame(paint);
}

if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const typing = document.querySelectorAll('[data-motion="type"]');
  typing.forEach(copy => {
    copy.classList.add('typing-ready');
    copy.querySelectorAll('[data-type-line]').forEach(line => {
      const original = document.createElement('span');
      original.textContent = line.textContent;
      const overlay = document.createElement('span');
      overlay.className = 'typing-reveal';
      overlay.setAttribute('aria-hidden', 'true');
      line.replaceChildren(original, overlay);
    });
  });
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('entered');
      if (entry.target.dataset.motion === 'type') typeCopy(entry.target);
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.18 });
  document.querySelectorAll('[data-motion]').forEach(element => observer.observe(element));
}

// Touch screens can preview the same alternate card art with a tap.
if (matchMedia('(hover: none)').matches) {
  document.querySelectorAll('.life-card, .safety-card').forEach(card => {
    card.addEventListener('click', () => card.classList.toggle('is-flipped'));
  });
}

// Replay the boarding slide each time its section re-enters the viewport.
const boarding = document.querySelector('.boarding');
if (boarding && 'IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const slider = boarding.querySelector('.boarding-slider');
  const observer = new IntersectionObserver(([entry]) => {
    slider.classList.toggle('is-playing', entry.isIntersecting);
  }, { threshold: 0 });
  observer.observe(slider);
}


const visionVideo = document.querySelector('.vision-video');
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) visionVideo.play().catch(() => {});
    else visionVideo.pause();
  });
  observer.observe(visionVideo);
}
