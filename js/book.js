/* ==========================================================================
   MOTOR 3D REALISTA DE FOLHEAR LIVRO COM O DEDO
   - Arraste o dedo de um lado para o outro e a página acompanha em tempo real
   - Soltou passando de 30% (ou gesto rápido): vira a página com som de papel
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

  /* ------------------ Page Stack & Visual State ------------------
     Só a página atual fica visível. Durante uma virada aparecem apenas
     duas: a que está girando (por cima) e a que está embaixo. Cada página
     que gira usa a própria perspectiva, sem contexto 3D compartilhado, o
     que evita o bug do Safari no iPhone que desenhava a página errada ou
     deixava tudo vazio.
     ------------------------------------------------------------------ */
  const MAX_ANGLE = 180;
  let turn = null; // { turning, under, direction, target, progress, goal, raf }

  function decoratePages() {
    pages.forEach((page) => {
      if (!page.querySelector(':scope > .page-turn-light')) {
        const light = document.createElement('div');
        light.className = 'page-turn-light';
        page.appendChild(light);
      }
      if (!page.querySelector(':scope > .page-turn-back')) {
        const back = document.createElement('div');
        back.className = 'page-turn-back';
        page.appendChild(back);
      }
      if (!page.querySelector(':scope > .page-under-shade')) {
        const shade = document.createElement('div');
        shade.className = 'page-under-shade';
        page.appendChild(shade);
      }
    });
  }

  function resetPageStyles(page) {
    page.classList.remove('is-current', 'is-turning', 'is-under', 'show-back');
    page.style.transform = '';
    const light = page.querySelector(':scope > .page-turn-light');
    const shade = page.querySelector(':scope > .page-under-shade');
    if (light) light.style.opacity = '';
    if (shade) shade.style.opacity = '';
  }

  function syncMedia() {
    pages.forEach((page, idx) => {
      page.querySelectorAll('video').forEach((v) => {
        if (idx === currentPage && v.autoplay) {
          v.play().catch(() => {});
        } else {
          v.pause();
        }
      });
    });
  }

  function applyPageStates() {
    pages.forEach((page, idx) => {
      resetPageStyles(page);
      if (idx === currentPage) page.classList.add('is-current');
      page.setAttribute('aria-hidden', idx === currentPage ? 'false' : 'true');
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

    syncMedia();
  }

  /* progress: 0 = página ainda deitada à direita, 1 = virada por completo.
     A cada quadro só mudam transform e opacidade, que o celular anima na
     placa de vídeo sem redesenhar o conteúdo da página. */
  function renderTurn(progress) {
    if (!turn) return;
    turn.progress = Math.max(0, Math.min(1, progress));
    // Para "próxima", a página atual gira de 0 a -180.
    // Para "anterior", a página anterior volta de -180 a 0.
    const t = turn.direction === 'next' ? turn.progress : 1 - turn.progress;
    const angle = -t * MAX_ANGLE;
    const lift = Math.sin(t * Math.PI); // 0 nas pontas, 1 no meio do giro
    turn.turning.style.transform = `perspective(1700px) rotateY(${angle.toFixed(2)}deg)`;
    turn.light.style.opacity = lift.toFixed(3);
    turn.shade.style.opacity = (1 - t).toFixed(3);
    const back = t > 0.5;
    if (back !== turn.back) {
      turn.back = back;
      turn.turning.classList.toggle('show-back', back);
    }
  }

  function beginTurn(direction, targetIndex) {
    const turning = direction === 'next' ? pages[currentPage] : pages[targetIndex];
    const under = direction === 'next' ? pages[targetIndex] : pages[currentPage];

    pages.forEach((page) => {
      if (page !== turning && page !== under) resetPageStyles(page);
    });
    resetPageStyles(turning);
    resetPageStyles(under);
    under.classList.add('is-under');
    turning.classList.add('is-turning');

    turn = {
      turning,
      under,
      light: turning.querySelector(':scope > .page-turn-light'),
      shade: under.querySelector(':scope > .page-under-shade'),
      back: false,
      direction,
      target: targetIndex,
      progress: 0,
      goal: null,
      raf: 0
    };
    renderTurn(0);
  }

  function finishTurn(committed) {
    if (!turn) return;
    cancelAnimationFrame(turn.raf);
    const { target } = turn;
    turn = null;
    if (committed) {
      currentPage = target;
      applyPageStates();
      pageChangeListeners.forEach((fn) => fn(currentPage));
    } else {
      applyPageStates();
    }
  }

  function animateTurnTo(goal, onDone) {
    if (!turn) return;
    cancelAnimationFrame(turn.raf);
    turn.goal = goal;
    const from = turn.progress;
    const distance = Math.abs(goal - from);
    const duration = Math.max(160, 620 * distance);
    const startTs = performance.now();
    const ease = (x) => 1 - Math.pow(1 - x, 3);

    const step = (now) => {
      if (!turn) return;
      const k = Math.min(1, (now - startTs) / duration);
      renderTurn(from + (goal - from) * ease(k));
      if (k < 1) {
        turn.raf = requestAnimationFrame(step);
      } else {
        onDone();
      }
    };
    turn.raf = requestAnimationFrame(step);
  }

  // Conclui na hora uma virada em andamento, respeitando para onde ela ia
  function settleTurn() {
    if (!turn) return;
    const committed = turn.goal === null ? turn.progress >= 0.5 : turn.goal === 1;
    finishTurn(committed);
  }

  function goToPage(targetIndex, silent = false) {
    settleTurn();
    const clamped = Math.max(0, Math.min(totalPages - 1, targetIndex));
    if (clamped === currentPage) {
      applyPageStates();
      return;
    }
    const direction = clamped > currentPage ? 'next' : 'prev';
    beginTurn(direction, clamped);
    if (!silent) playPageTurnSound();
    animateTurnTo(1, () => finishTurn(true));
  }

  function nextPage() {
    settleTurn();
    if (currentPage < totalPages - 1) goToPage(currentPage + 1);
  }

  function prevPage() {
    settleTurn();
    if (currentPage > 0) goToPage(currentPage - 1);
  }

  function onPageChange(fn) {
    pageChangeListeners.push(fn);
  }

  /* ------------------ Folhear com o dedo (acompanha em tempo real) ------------------
     No iPhone o Safari "rouba" o arrasto horizontal e cancela os eventos de
     ponteiro (pointercancel), por isso a página voltava sozinha. No toque
     usamos touchstart/touchmove com preventDefault assim que o gesto é
     horizontal; o mouse continua com eventos de ponteiro.
     ------------------------------------------------------------------ */
  function bindInteractivePageDrag() {
    let tracking = false;
    let decidedAxis = false;
    let startX = 0;
    let startY = 0;
    let lastX = 0;
    let lastTime = 0;
    let velocity = 0; // px/ms, positivo = para a esquerda
    let suppressClickUntil = 0;

    // O arrasto pode começar em qualquer lugar (inclusive em botões e itens
    // do sumário); só vira página se o dedo andar na horizontal. Um toque
    // parado continua funcionando como clique normal.
    const NON_DRAG = 'input, textarea, select, video, .modal-backdrop';

    function dragStart(x, y, target) {
      if (target && target.closest && target.closest(NON_DRAG)) return false;
      settleTurn();
      tracking = true;
      decidedAxis = false;
      startX = lastX = x;
      startY = y;
      lastTime = performance.now();
      velocity = 0;
      return true;
    }

    // Retorna true quando o gesto é do livro (horizontal) e o navegador não deve rolar
    function dragMove(x, y) {
      if (!tracking) return false;
      const dx = x - startX;
      const dy = y - startY;

      if (!decidedAxis) {
        if (Math.abs(dx) < 6 && Math.abs(dy) < 6) {
          // Ainda indefinido: segura o navegador se parece horizontal
          return Math.abs(dx) >= Math.abs(dy) && dx !== 0;
        }
        if (Math.abs(dy) > Math.abs(dx)) {
          tracking = false; // gesto vertical: deixa a página rolar
          return false;
        }
        decidedAxis = true;
        if (dx < 0 && currentPage < totalPages - 1) {
          beginTurn('next', currentPage + 1);
        } else if (dx > 0 && currentPage > 0) {
          beginTurn('prev', currentPage - 1);
        } else {
          tracking = false;
          return true;
        }
      }

      const now = performance.now();
      const dt = Math.max(1, now - lastTime);
      velocity = velocity * 0.6 + ((lastX - x) / dt) * 0.4;
      lastX = x;
      lastTime = now;

      const width = bookWrapper.clientWidth || 360;
      const progress = turn.direction === 'next' ? -dx / (width * 0.9) : dx / (width * 0.9);
      renderTurn(progress);
      return true;
    }

    function dragEnd() {
      if (!tracking) return;
      tracking = false;
      if (!decidedAxis || !turn) return;

      suppressClickUntil = performance.now() + 350;
      const flick = turn.direction === 'next' ? velocity > 0.35 : velocity < -0.35;
      const flickBack = turn.direction === 'next' ? velocity < -0.35 : velocity > 0.35;
      const commit = !flickBack && (turn.progress > 0.3 || (flick && turn.progress > 0.03));

      if (commit) {
        playPageTurnSound();
        animateTurnTo(1, () => finishTurn(true));
      } else {
        animateTurnTo(0, () => finishTurn(false));
      }
    }

    /* --- Toque (iPhone / Android) --- */
    let touchId = null;
    bookWrapper.addEventListener(
      'touchstart',
      (e) => {
        if (e.touches.length > 1) {
          // Dois dedos: cancela o folhear (zoom/pinça)
          if (tracking) dragEnd();
          touchId = null;
          return;
        }
        const t = e.changedTouches[0];
        if (dragStart(t.clientX, t.clientY, e.target)) touchId = t.identifier;
      },
      { passive: true }
    );

    bookWrapper.addEventListener(
      'touchmove',
      (e) => {
        if (touchId === null) return;
        const t = Array.from(e.changedTouches).find((c) => c.identifier === touchId);
        if (!t) return;
        if (dragMove(t.clientX, t.clientY) && e.cancelable) e.preventDefault();
      },
      { passive: false }
    );

    const touchFinish = (e) => {
      if (touchId === null) return;
      if (!Array.from(e.changedTouches).some((c) => c.identifier === touchId)) return;
      touchId = null;
      dragEnd();
    };
    bookWrapper.addEventListener('touchend', touchFinish);
    bookWrapper.addEventListener('touchcancel', touchFinish);

    /* --- Mouse / caneta (computador) --- */
    let pointerId = null;
    bookWrapper.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'touch') return; // tratado pelos eventos de toque
      if (e.button && e.button !== 0) return;
      if (dragStart(e.clientX, e.clientY, e.target)) pointerId = e.pointerId;
    });

    bookWrapper.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch' || e.pointerId !== pointerId) return;
      const wasDecided = decidedAxis;
      dragMove(e.clientX, e.clientY);
      if (!wasDecided && decidedAxis) {
        try { bookWrapper.setPointerCapture(pointerId); } catch (_) {}
      }
    });

    const pointerFinish = (e) => {
      if (e.pointerType === 'touch' || e.pointerId !== pointerId) return;
      pointerId = null;
      try { bookWrapper.releasePointerCapture(e.pointerId); } catch (_) {}
      dragEnd();
    };
    bookWrapper.addEventListener('pointerup', pointerFinish);
    bookWrapper.addEventListener('pointercancel', pointerFinish);

    // Arrastar com o mouse não deve selecionar texto nem arrastar imagens (Safari)
    const allowSelect = (t) => t && t.closest && t.closest('input, textarea, [contenteditable]');
    bookWrapper.addEventListener('selectstart', (e) => {
      if (!allowSelect(e.target)) e.preventDefault();
    });
    bookWrapper.addEventListener('dragstart', (e) => e.preventDefault());

    // Um arrasto não deve virar um "toque" acidental na borda ou em botões
    bookWrapper.addEventListener(
      'click',
      (e) => {
        if (performance.now() < suppressClickUntil) {
          e.stopPropagation();
          e.preventDefault();
        }
      },
      true
    );
  }

  function bindNavigationEvents() {
    btnPrev.addEventListener('click', prevPage);
    btnNext.addEventListener('click', nextPage);
    edgePrev.addEventListener('click', prevPage);
    edgeNext.addEventListener('click', nextPage);

    btnSound.addEventListener('click', () => {
      soundEnabled = !soundEnabled;
      btnSound.classList.toggle('muted', !soundEnabled);
      btnSound.setAttribute('aria-pressed', String(!soundEnabled));
      // a música de fundo (music.js) escuta este aviso
      document.dispatchEvent(new CustomEvent('album:sound', { detail: { on: soundEnabled } }));
    });

    window.addEventListener('keydown', (e) => {
      if (e.target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;
      if (e.key === 'ArrowRight') nextPage();
      if (e.key === 'ArrowLeft') prevPage();
    });

    bindInteractivePageDrag();
  }

  function init() {
    decoratePages();
    buildScrubber();
    bindNavigationEvents();
    applyPageStates();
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
