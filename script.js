/* swaysroom — script.js */
(function () {
  'use strict';

  /* ── Staggered entry ── */
  function initEntry() {
    var items = document.querySelectorAll('.brand, .mix-card, .social-btn');
    items.forEach(function (el, i) {
      el.style.opacity = '0';
      el.style.transform = 'translateY(12px)';
      el.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
      el.style.transitionDelay = (i * 60) + 'ms';
    });
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        items.forEach(function (el) {
          el.style.opacity = '';
          el.style.transform = '';
        });
      });
    });
  }

  /* ── Vibe Loader — play/pause MP3 in place ──
     Place your audio file at:  songs/vibe-loader.mp3
     Create a songs/ folder next to index.html.
  */
  function initVibeLoader() {
    var audio     = document.getElementById('vibe-audio');
    var btn       = document.getElementById('vibe-btn');
    var iconPlay  = document.getElementById('icon-play');
    var iconPause = document.getElementById('icon-pause');
    var dot       = document.querySelector('.radio-dot');
    var liveText  = document.querySelector('.radio-live-text');

    if (!audio || !btn) return;

    function setPlaying(playing) {
      iconPlay.style.display  = playing ? 'none' : '';
      iconPause.style.display = playing ? ''     : 'none';

      if (dot)      { dot.classList.toggle('on-air', playing); }
      if (liveText) {
        liveText.classList.toggle('on-air', playing);
        liveText.textContent = playing ? 'ON AIR' : 'OFF AIR';
      }

      btn.setAttribute('aria-label', playing ? 'Pause Swaysroom FM' : 'Play Swaysroom FM');
    }

    btn.addEventListener('click', function () {
      if (audio.paused) {
        audio.play().catch(function () { /* autoplay blocked — fine */ });
      } else {
        audio.pause();
      }
    });

    audio.addEventListener('play',  function () { setPlaying(true);  });
    audio.addEventListener('pause', function () { setPlaying(false); });
    audio.addEventListener('ended', function () { setPlaying(false); });
  }

  /* ── Init ── */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      initEntry();
      initVibeLoader();
    });
  } else {
    initEntry();
    initVibeLoader();
  }

})();
