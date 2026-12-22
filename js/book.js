/* ==========================================================================
   MOTOR 3D REALISTA DE FOLHEAR LIVRO COM O DEDO
   - Arraste o dedo de um lado para o outro e a página acompanha em tempo real
   - Soltou passando de 22% (ou gesto rápido): vira a página com som de papel
   - Toque nas bordas laterais, setas do teclado ou Sumário
   ========================================================================== */

window.AlbumBook = (() => {
  const pages = Array.from(document.querySelectorAll('.book-page'));
  const totalPages = pages.length;
  let currentPage = 0;
  let soundEnabled = true;
  let audioCtx = null;
  const pageChangeListeners = [];

  const btnPrev = document.getElementById('btnPrev');
  const btnNext = document.getElementById('btnNext');
  const edgePrev = document.getElementById('edgePrev');
  const edgeNext = document.getElementById('edgeNext');
  const btnSound = document.getElementById('btnSound');
  const headerSep = document.getElementById('headerSep');
  const headerChapterName = document.getElementById('headerChapterName');
  const scrubber = document.getElementById('pageScrubber');
  const swipeWhisper = document.getElementById('swipeWhisper');
  const bookWrapper = document.getElementById('bookWrapper');

  /* ------------------ Web Audio Paper & Chime Synthesizer ------------------ */
  function getAudioCtx() {
    if (!soundEnabled) return null;
    if (!audioCtx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (AudioContextClass) audioCtx = new AudioContextClass();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playPageTurnSound() {
    const ctx = getAudioCtx();
    if (!ctx) return;
    try {
      const duration = 0.25;
      const bufferSize = Math.floor(ctx.sampleRate * duration);
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        const env = Math.sin((i / bufferSize) * Math.PI);
        data[i] = (Math.random() * 2 - 1) * env * 0.14;
      }
      const noise = ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(1150, ctx.currentTime);
      filter.frequency.exponentialRampToValueAtTime(460, ctx.currentTime + duration);
      filter.Q.value = 1.25;

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.01, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.32, ctx.currentTime + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      noise.start();
    } catch (_) {}
  }

  function playChimeSound(freq = 660, duration = 0.6) {
    const ctx = getAudioCtx();
    if (!ctx) return;
    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.005, ctx.currentTime + duration);

      gain.gain.setValueAtTime(0.001, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.14, ctx.currentTime + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0008, ctx.currentTime + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch (_) {}
  }

  function playLockClickSound() {
    const ctx = getAudioCtx();
    if (!ctx) return;
    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(420, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(140, ctx.currentTime + 0.11);
      gain.gain.setValueAtTime(0.22, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.12);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.13);
      setTimeout(() => playChimeSound(880, 0.55), 80);
    } catch (_) {}
  }

  function playSplashSound() {
    const ctx = getAudioCtx();
    if (!ctx) return;
    try {
      const duration = 0.42;
      const bufferSize = Math.floor(ctx.sampleRate * duration);
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.25)) * 0.2;
      }
      const src = ctx.createBufferSource();
      src.buffer = buffer;

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1600, ctx.currentTime);
      filter.frequency.exponentialRampToValueAtTime(320, ctx.currentTime + duration);

      src.connect(filter);
      filter.connect(ctx.destination);
      src.start();
      setTimeout(() => playChimeSound(523.25, 0.8), 160);
    } catch (_) {}
  }

  /* ------------------ Scrubber Ticks ------------------ */
  function buildScrubber() {
    scrubber.innerHTML = '';
    for (let i = 0; i < totalPages; i++) {
      const tick = document.createElement('button');
      tick.className = 'scrubber-tick';
      tick.type = 'button';
      tick.title = pages[i].dataset.chapter || 'Capa';
      tick.setAttribute('aria-label', `Ir para página ${i + 1}`);
      tick.addEventListener('click', () => goToPage(i));
      scrubber.appendChild(tick);
    }
  }

  /* ------------------ Page Stack & Visual State ------------------ */
  function applyPageStates(animate = true) {
    pages.forEach((page, idx) => {
      page.style.transition = '';
      page.style.transform = '';
      page.classList.remove('dragging');

      if (idx < currentPage) {
        page.classList.add('flipped');
        page.style.zIndex = idx + 1;
      } else {
        page.classList.remove('flipped');
        page.style.zIndex = totalPages - idx + 10;
      }

      if (animate) {
        page.classList.add('turning');
        setTimeout(() => page.classList.remove('turning'), 780);
      }
    });

    const activePage = pages[currentPage];
    const chapter = activePage ? activePage.dataset.chapter : '';
    if (chapter) {
      headerSep.hidden = false;
      headerChapterName.textContent = chapter;
    } else {
      headerSep.hidden = true;
      headerChapterName.textContent = '';
    }

    btnPrev.disabled = currentPage === 0;
    btnNext.disabled = currentPage === totalPages - 1;
    edgePrev.disabled = currentPage === 0;
    edgeNext.disabled = currentPage === totalPages - 1;

    const ticks = scrubber.querySelectorAll('.scrubber-tick');
    ticks.forEach((t, i) => t.classList.toggle('active', i === currentPage));

    if (swipeWhisper) {
      if (currentPage === 0) {
        swipeWhisper.textContent = 'Deslize o dedo para abrir o livro →';
      } else if (currentPage === totalPages - 1) {
        swipeWhisper.textContent = '← Deslize para voltar às páginas';
      } else {
        swipeWhisper.textContent = `Página ${currentPage + 1} de ${totalPages} · deslize para folhear`;
      }
    }

    pageChangeListeners.forEach((fn) => fn(currentPage));
  }

  function goToPage(targetIndex, silent = false) {
    const clamped = Math.max(0, Math.min(totalPages - 1, targetIndex));
    if (clamped === currentPage) {
      applyPageStates(false);
      return;
    }
    currentPage = clamped;
    if (!silent) playPageTurnSound();
    applyPageStates(true);
  }

  function nextPage() {
    if (currentPage < totalPages - 1) goToPage(currentPage + 1);
  }

  function prevPage() {
    if (currentPage > 0) goToPage(currentPage - 1);
  }

  function onPageChange(fn) {
    pageChangeListeners.push(fn);
  }

  /* ------------------ Live Finger-Tracking 3D Page Drag ------------------ */
  function bindInteractivePageDrag() {
    let dragging = false;
    let direction = null; // 'next' | 'prev'
    let dragPage = null;
    let startX = 0;
    let startY = 0;
    let startTime = 0;
    let currentProgress = 0;
    let decidedAxis = false;

    bookWrapper.addEventListener('pointerdown', (e) => {
      if (e.button && e.button !== 0) return;
      if (e.target.closest('button, a, input, textarea, select, .map-postcard, .delivered-envelope, .sumario-item, .story-mini-photo-wrap')) {
        return;
      }
      dragging = true;
      decidedAxis = false;
      direction = null;
      dragPage = null;
      currentProgress = 0;
      startX = e.clientX;
      startY = e.clientY;
      startTime = performance.now();
    });

    bookWrapper.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;

      if (!decidedAxis) {
        if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
        if (Math.abs(dy) > Math.abs(dx) * 1.15) {
          // Vertical scroll inside mural/content — don't hijack
          dragging = false;
          return;
        }
        decidedAxis = true;

        if (dx < 0 && currentPage < totalPages - 1) {
          direction = 'next';
          dragPage = pages[currentPage];
        } else if (dx > 0 && currentPage > 0) {
          direction = 'prev';
          dragPage = pages[currentPage - 1];
        } else {
          dragging = false;
          return;
        }

        dragPage.classList.add('dragging');
        dragPage.style.transition = 'none';
        dragPage.style.zIndex = totalPages + 30;
      }

      if (!dragPage) return;
      const bookWidth = bookWrapper.clientWidth || 360;

      if (direction === 'next') {
        const progress = Math.max(0, Math.min(1, -dx / (bookWidth * 0.85)));
        currentProgress = progress;
        const angle = -progress * 176;
        dragPage.style.transform = `rotateY(${angle.toFixed(2)}deg)`;
      } else if (direction === 'prev') {
        const progress = Math.max(0, Math.min(1, dx / (bookWidth * 0.85)));
        currentProgress = progress;
        const angle = -176 + progress * 176;
        dragPage.style.transform = `rotateY(${angle.toFixed(2)}deg)`;
      }
    });

    function finishDrag() {
      if (!dragging) return;
      dragging = false;

      if (!dragPage) return;
      const elapsed = Math.max(1, performance.now() - startTime);
      const isQuickFlick = elapsed < 260 && currentProgress > 0.08;
      const shouldCommit = currentProgress > 0.22 || isQuickFlick;

      dragPage.classList.remove('dragging');
      dragPage.style.transition = '';
      dragPage.style.transform = '';

      if (shouldCommit && direction === 'next') {
        nextPage();
      } else if (shouldCommit && direction === 'prev') {
        prevPage();
      } else {
        // Spring back cleanly to current state
        applyPageStates(false);
      }

      dragPage = null;
      direction = null;
    }

    bookWrapper.addEventListener('pointerup', finishDrag);
    bookWrapper.addEventListener('pointercancel', finishDrag);
    bookWrapper.addEventListener('pointerleave', (e) => {
      if (dragging && e.pointerType === 'mouse') finishDrag();
    });
  }

  function bindNavigationEvents() {
    btnPrev.addEventListener('click', prevPage);
    btnNext.addEventListener('click', nextPage);
    edgePrev.addEventListener('click', prevPage);
    edgeNext.addEventListener('click', nextPage);

    btnSound.addEventListener('click', () => {
      soundEnabled = !soundEnabled;
      btnSound.classList.toggle('muted', !soundEnabled);
    });

    window.addEventListener('keydown', (e) => {
      if (e.target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;
      if (e.key === 'ArrowRight') nextPage();
      if (e.key === 'ArrowLeft') prevPage();
    });

    bindInteractivePageDrag();
  }

  function init() {
    buildScrubber();
    bindNavigationEvents();
    applyPageStates(false);
  }

  return {
    init,
    goToPage,
    nextPage,
    prevPage,
    onPageChange,
    playChimeSound,
    playLockClickSound,
    playSplashSound
  };
})();
