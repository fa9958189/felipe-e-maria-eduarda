/* ==========================================================================
   MÚSICA DE FUNDO — player do YouTube em forma de disco
   O navegador não deixa tocar som antes de um toque na página, então a
   música começa no primeiro toque (no selo, ao arrastar a página etc.).
   Se o iPhone recusar o play vindo da página, o disco pede um toque direto.
   ========================================================================== */

(() => {
  const music = (window.DEFAULT_ALBUM_CONFIG || {}).music;
  const root = document.getElementById('musicPlayer');
  if (!root) return;
  if (!music || !music.youtubeId) {
    root.remove();
    return;
  }

  const disc = document.getElementById('musicDisc');
  const hint = document.getElementById('musicHint');
  document.getElementById('musicTitle').textContent = music.title || '';
  document.getElementById('musicArtist').textContent = music.artist || '';

  let player = null;
  let ready = false;
  let wantPlay = false;      // pediram para tocar antes do player ficar pronto
  let userPaused = false;    // a pessoa pausou de propósito
  let resumeAfterVideo = false;
  let watchdog = 0;

  const isPlaying = () =>
    ready && player.getPlayerState && player.getPlayerState() === YT.PlayerState.PLAYING;

  function setNeedsTap(on) {
    root.classList.toggle('needs-tap', on);
  }

  function requestPlay() {
    userPaused = false;
    if (!ready) {
      wantPlay = true;
      return;
    }
    try {
      player.unMute();
      player.setVolume(100);
      player.playVideo();
    } catch (_) {}
    clearTimeout(watchdog);
    watchdog = setTimeout(() => {
      if (!isPlaying() && !userPaused) setNeedsTap(true);
    }, 1800);
  }

  function pause() {
    userPaused = true;
    clearTimeout(watchdog);
    setNeedsTap(false);
    if (ready) player.pauseVideo();
  }

  function toggle(e) {
    e.stopPropagation();
    if (isPlaying()) pause();
    else requestPlay();
  }

  ['musicDiscBtn', 'musicToggle', 'musicBtn'].forEach((id) => {
    document.getElementById(id).addEventListener('click', toggle);
  });

  /* Primeiro toque em qualquer lugar da página começa a música */
  let autoStarted = false;
  function firstGesture(e) {
    if (autoStarted) return;
    if (e.target && e.target.closest && e.target.closest('#musicPlayer')) return;
    autoStarted = true;
    ['touchend', 'pointerup', 'click', 'keydown'].forEach((t) =>
      document.removeEventListener(t, firstGesture, true)
    );
    requestPlay();
  }
  ['touchend', 'pointerup', 'click', 'keydown'].forEach((t) =>
    document.addEventListener(t, firstGesture, true)
  );

  /* O vídeo do mural tem som: pausa a música enquanto ele toca */
  document.addEventListener(
    'play',
    (e) => {
      const v = e.target;
      if (v.tagName !== 'VIDEO' || v.muted) return;
      if (isPlaying()) {
        resumeAfterVideo = true;
        player.pauseVideo();
      }
    },
    true
  );
  const resumeIfNeeded = (e) => {
    if (e.target.tagName !== 'VIDEO' || !resumeAfterVideo) return;
    const loud = [...document.querySelectorAll('video')].some((v) => !v.paused && !v.muted);
    if (loud) return;
    resumeAfterVideo = false;
    if (!userPaused && ready) player.playVideo();
  };
  document.addEventListener('pause', resumeIfNeeded, true);
  document.addEventListener('ended', resumeIfNeeded, true);

  /* YouTube IFrame API */
  window.onYouTubeIframeAPIReady = () => {
    player = new YT.Player('musicYT', {
      width: 200,
      height: 200,
      videoId: music.youtubeId,
      playerVars: {
        playsinline: 1,
        rel: 0,
        loop: 1,
        playlist: music.youtubeId,
        fs: 0,
        iv_load_policy: 3
      },
      events: {
        onReady: () => {
          ready = true;
          root.classList.add('is-ready');
          if (wantPlay) requestPlay();
        },
        onStateChange: (ev) => {
          const playing = ev.data === YT.PlayerState.PLAYING;
          root.classList.toggle('is-playing', playing);
          if (playing) {
            clearTimeout(watchdog);
            setNeedsTap(false);
          }
          if (ev.data === YT.PlayerState.ENDED && !userPaused) {
            player.seekTo(0);
            player.playVideo();
          }
        },
        onError: () => {
          root.remove();
        }
      }
    });
  };

  const tag = document.createElement('script');
  tag.src = 'https://www.youtube.com/iframe_api';
  tag.async = true;
  document.head.appendChild(tag);

  // evita que um toque no disco vire arrasto de página
  disc.addEventListener('touchstart', (e) => e.stopPropagation(), { passive: true });
  hint.addEventListener('click', (e) => e.stopPropagation());
})();
