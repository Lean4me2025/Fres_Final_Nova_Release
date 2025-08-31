(function(){
  const audio = document.getElementById('introAudio');
  const startBtn = document.getElementById('startBtn');

  // Ensure we can play inline on iOS
  audio.setAttribute('playsinline', '');
  audio.setAttribute('webkit-playsinline', '');
  audio.preload = 'auto';
  audio.crossOrigin = 'anonymous';

  // Attempt autoplay on load
  async function tryAutoplay() {
    try {
      await audio.play();
      // Success: keep the page clean and move on when audio ends if desired
      audio.addEventListener('ended', () => {
        // TODO: Navigate to next screen, e.g. window.location.href = 'traits.html';
        console.log('Intro finished');
      });
    } catch (err) {
      // Most likely autoplay is blocked; show Start button
      startBtn.hidden = false;
      wireUserGesturePlay();
    }
  }

  function wireUserGesturePlay(){
    const playNow = async () => {
      startBtn.hidden = true;
      try {
        await audio.play();
      } catch (e) {
        console.warn('Playback error after user gesture:', e);
        startBtn.hidden = false;
      }
    };
    startBtn.addEventListener('click', playNow, { once: true });
    // Also allow tapping anywhere in case user misses the button
    document.addEventListener('click', function onAnyClick(){
      if (!audio.paused) return;
      playNow();
      document.removeEventListener('click', onAnyClick);
    }, { once: true });
  }

  // Resume if the tab becomes active after a user gesture elsewhere
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && audio.paused) {
      // Do not force play here; browsers may still require gesture. Keep UX simple.
    }
  });

  // Some browsers block autoplay until a touchend event — try again on first interaction
  window.addEventListener('touchend', async function once(){
    if (audio.paused) {
      try { await audio.play(); } catch (_) { /* ignore; button will show */ }
    }
    window.removeEventListener('touchend', once);
  }, { passive: true, once: true });

  // Kick it off
  if (document.readyState === 'complete' || document.readyState === 'interactive') {
    tryAutoplay();
  } else {
    document.addEventListener('DOMContentLoaded', tryAutoplay);
  }
})();