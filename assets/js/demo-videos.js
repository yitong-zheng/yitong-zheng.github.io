const videos = document.querySelectorAll('video[data-demo-video]');
videos.forEach(video => {
  const figure = video.closest('figure');
  const seek = figure.querySelector('.demo-seek');
  const sound = figure.querySelector('.demo-sound-toggle');
  if (sound) {
    const syncSound = () => sound.setAttribute('aria-pressed', String(!video.muted && video.volume > 0));
    sound.addEventListener('click', () => {
      const enable = video.muted || video.volume === 0;
      if (enable && video.volume === 0) video.volume = 1;
      video.muted = !enable;
    });
    video.addEventListener('volumechange', syncSound);
    syncSound();
    sound.hidden = false;
  }

  seek.hidden = false;
  function syncDuration() {
    if (Number.isFinite(video.duration) && video.duration > 0) {
      seek.max = video.duration;
      seek.disabled = false;
    }
  }

  video.addEventListener('durationchange', syncDuration);
  syncDuration();
  video.addEventListener('timeupdate', () => { seek.value = video.currentTime; });
  seek.addEventListener('input', () => { video.currentTime = seek.valueAsNumber; });
});

if ('IntersectionObserver' in window) {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      const video = entry.target;
      if (entry.intersectionRatio < 0.25 || document.hidden) {
        video.pause();
      } else if (reducedMotion.matches) {
        video.preload = 'metadata';
      } else {
        // Native controls remain available if the browser blocks autoplay.
        video.play().catch(() => {});
      }
    }
  }, {threshold: 0.25});

  videos.forEach(video => observer.observe(video));
  document.addEventListener('visibilitychange', () => {
    videos.forEach(video => {
      if (document.hidden) {
        video.pause();
      } else {
        observer.unobserve(video);
        observer.observe(video);
      }
    });
  });
}
