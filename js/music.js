/* ==========================================================================
   MÚSICA DE FUNDO — player do YouTube em forma de disco
   - Tenta tocar assim que a página abre.
   - Se o navegador bloquear som sem toque (iPhone, Android), começa no
     primeiro toque em qualquer lugar da página.
   - O botão de volume no topo liga/desliga (música + som de folhear).
   - Enquanto estiver ligado, a música fica tocando direto (repete sozinha
     e volta no próximo toque se o celular a pausar).
   ========================================================================== */

(() => {
  const music = (window.DEFAULT_ALBUM_CONFIG || {}).music;
  const root = document.getElementById('musicPlayer');
  if (!root) return;
  if (!music || !music.youtubeId) {
    root.remove();
    return;
  }

  const btnSound = document.getElementById('btnSound');
  document.getElementById('musicTitle').textContent = music.title || '';
  document.getElementById('musicArtist').textContent = music.artist || '';

  let player = null;
  let ready = false;
  let soundOn = !(btnSound && btnSound.classList.contains('muted'));
  let heldByVideo = false; // o vídeo do mural (com som) está tocando
  let watchdog = 0;

  const state = () => (ready && player.getPlayerState ? player.getPlayerState() : -1);
  const isPlaying = () => state() === YT.PlayerState.PLAYING;
  const shouldPlay = () => soundOn && !heldByVideo;

  function setNeedsTap(on) {
    root.classList.toggle('needs-tap', on);
  }

  /* fromGesture: chamado dentro de um toque (aí o celular deixa tocar som) */
  function play(fromGesture) {
    if (!ready || !shouldPlay()) return;
    try {
      player.unMute();
      player.setVolume(100);
      player.playVideo();
    } catch (_) {}
    clearTimeout(watchdog);
    if (fromGesture) {
      watchdog = setTimeout(() => {
        if (shouldPlay() && !isPlaying()) setNeedsTap(true);
      }, 1800);
    }
  }

  function pause() {
    clearTimeout(watchdog);
    setNeedsTap(false);
    if (ready) player.pauseVideo();
  }

  /* Botão de volume do topo */
  document.addEventListener('album:sound', (e) => {
    soundOn = !!e.detail.on;
    root.classList.toggle('is-off', !soundOn);
    if (soundOn) play(true);
    else pause();
  });

  /* Tocar no disco (ou no nome da música) faz o mesmo que o botão do topo */
  ['musicDiscBtn', 'musicToggle'].forEach((id) => {
    document.getElementById(id).addEventListener('click', (e) => {
      e.stopPropagation();
      if (btnSound) btnSound.click();
    });
  });

  /* Qualquer toque na página: se a música deveria estar tocando e não está, toca */
  function onGesture(e) {
    if (e.target && e.target.closest && e.target.closest('#musicPlayer, #btnSound')) return;
    if (!shouldPlay() || !ready) return;
    const muted = player.isMuted && player.isMuted();
    if (muted || (!isPlaying() && state() !== YT.PlayerState.BUFFERING)) play(true);
  }
  ['touchend', 'click', 'keydown'].forEach((t) => document.addEventListener(t, onGesture, true));

  /* O vídeo do mural tem som: pausa a música enquanto ele toca */
  document.addEventListener(
    'play',
    (e) => {
      const v = e.target;
      if (v.tagName !== 'VIDEO' || v.muted) return;
      heldByVideo = true;
      if (ready) player.pauseVideo();
    },
    true
  );
  const releaseVideo = (e) => {
    if (e.target.tagName !== 'VIDEO' || !heldByVideo) return;
    const loud = [...document.querySelectorAll('video')].some((v) => !v.paused && !v.muted);
    if (loud) return;
    heldByVideo = false;
    play(false);
  };
  document.addEventListener('pause', releaseVideo, true);
  document.addEventListener('ended', releaseVideo, true);

  /* Voltou para a aba: tenta retomar */
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) play(false);
  });

  /* YouTube IFrame API */
  window.onYouTubeIframeAPIReady = () => {
    player = new YT.Player('musicYT', {
      width: 200,
      height: 200,
      videoId: music.youtubeId,
      playerVars: {
        autoplay: 1,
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
          if (shouldPlay()) play(false); // tenta tocar sozinha ao abrir
          else player.pauseVideo();
        },
        onStateChange: (ev) => {
          const playing = ev.data === YT.PlayerState.PLAYING;
          root.classList.toggle('is-playing', playing);
          if (playing) {
            clearTimeout(watchdog);
            setNeedsTap(false);
            if (!shouldPlay()) player.pauseVideo();
          }
          if (ev.data === YT.PlayerState.ENDED && shouldPlay()) {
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
  document.getElementById('musicDisc').addEventListener('touchstart', (e) => e.stopPropagation(), { passive: true });
})();
