/* ==========================================================================
   INTERAÇÕES DO ÁLBUM DIGITAL — Araguaína, TO
   ========================================================================== */

(() => {
  const STORAGE_KEY = 'nosso_album_digital_v4';

  function loadConfig() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return {
          ...structuredClone(window.DEFAULT_ALBUM_CONFIG),
          ...parsed,
          storyChurch: {
            ...window.DEFAULT_ALBUM_CONFIG.storyChurch,
            ...(parsed.storyChurch || {})
          },
          storyFirstDate: {
            ...window.DEFAULT_ALBUM_CONFIG.storyFirstDate,
            ...(parsed.storyFirstDate || {})
          },
          letter: {
            ...window.DEFAULT_ALBUM_CONFIG.letter,
            ...(parsed.letter || {})
          }
        };
      }
    } catch (_) {}
    return structuredClone(window.DEFAULT_ALBUM_CONFIG);
  }

  function saveConfig(cfg) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cfg));
    } catch (_) {}
  }

  let config = loadConfig();
  let mapAnimSeed = 1;
  let padlockStage = 'open'; // 'open' | 'locked' | 'sealed'

  /* ------------------ Helpers ------------------ */
  function getInitials(p1, p2, sep = ' · ') {
    const i1 = (p1 || 'E').trim().charAt(0).toUpperCase();
    const i2 = (p2 || 'A').trim().charAt(0).toUpperCase();
    return `${i1}${sep}${i2}`;
  }

  function formatPtDate(isoString) {
    const d = new Date(isoString);
    if (Number.isNaN(d.getTime())) return config.startDateFormatted;
    const months = [
      'janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho',
      'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'
    ];
    return `${d.getDate()} de ${months[d.getMonth()]} de ${d.getFullYear()}`;
  }

  /* "4 anos de casados". Nos 30 dias antes do aniversário de casamento já
     mostra o ano que estão completando ("completando 4 anos de casados"). */
  function weddingYearsLabel(isoString) {
    const wed = new Date(isoString);
    if (Number.isNaN(wed.getTime())) return '';
    const now = new Date();
    let years = now.getFullYear() - wed.getFullYear();
    const thisYearAnniversary = new Date(now.getFullYear(), wed.getMonth(), wed.getDate());
    if (now < thisYearAnniversary) years -= 1;
    const nextAnniversary = new Date(wed.getFullYear() + years + 1, wed.getMonth(), wed.getDate());
    const daysToNext = Math.ceil((nextAnniversary - now) / 86400000);
    const plural = (n) => `${n} ${n === 1 ? 'ano' : 'anos'} de casados`;
    if (daysToNext <= 30) return `completando ${plural(years + 1)}`;
    if (years < 1) return 'recém-casados';
    return plural(years);
  }

  function formatPtDateTime(isoString) {
    const d = new Date(isoString);
    if (Number.isNaN(d.getTime())) return config.startDateTimeFormatted;
    const hh = String(d.getHours()).padStart(2, '0');
    const mm = String(d.getMinutes()).padStart(2, '0');
    // Meia-noite significa "só a data": não mostra o horário
    if (hh === '00' && mm === '00') return `desde ${formatPtDate(isoString)}`;
    return `desde ${formatPtDate(isoString)}, às ${hh}:${mm}`;
  }

  function formatShortDate(isoString) {
    const d = new Date(isoString);
    if (Number.isNaN(d.getTime())) return config.startDateShort;
    const dd = String(d.getDate()).padStart(2, '0');
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    return `${dd}.${mm}.${d.getFullYear()}`;
  }

  function spawnHeartBurst(clientX, clientY, count = 10) {
    for (let i = 0; i < count; i++) {
      const el = document.createElement('span');
      el.className = 'floating-heart-particle';
      el.textContent = i % 3 === 0 ? '✦' : '♥';
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
      const dist = 36 + Math.random() * 68;
      el.style.left = `${clientX}px`;
      el.style.top = `${clientY}px`;
      el.style.setProperty('--dx', `${Math.cos(angle) * dist}px`);
      el.style.setProperty('--dy', `${Math.sin(angle) * dist - 22}px`);
      document.body.appendChild(el);
      setTimeout(() => el.remove(), 1350);
    }
  }

  /* ------------------ Ambient Particles & Light Motes ------------------ */
  function initAmbientParticles() {
    const container = document.getElementById('ambientParticles');
    if (container) {
      container.innerHTML = '';
      for (let i = 0; i < 18; i++) {
        const dot = document.createElement('span');
        dot.className = 'ambient-dot';
        const size = 2 + Math.random() * 3.5;
        dot.style.width = `${size}px`;
        dot.style.height = `${size}px`;
        dot.style.left = `${Math.random() * 100}%`;
        dot.style.top = `${15 + Math.random() * 75}%`;
        dot.style.setProperty('--dur', `${8 + Math.random() * 9}s`);
        dot.style.animationDelay = `${Math.random() * 8}s`;
        container.appendChild(dot);
      }
    }

    const churchMotes = document.getElementById('churchMotes');
    if (churchMotes) {
      churchMotes.innerHTML = '';
      for (let i = 0; i < 10; i++) {
        const m = document.createElement('span');
        m.className = 'firefly';
        m.style.left = `${22 + Math.random() * 58}%`;
        m.style.top = `${28 + Math.random() * 38}%`;
        m.style.setProperty('--fdur', `${4.2 + Math.random() * 4}s`);
        m.style.animationDelay = `${Math.random() * 3.5}s`;
        churchMotes.appendChild(m);
      }
    }

    const fireflies = document.getElementById('firefliesLayer');
    if (fireflies) {
      fireflies.innerHTML = '';
      for (let i = 0; i < 12; i++) {
        const f = document.createElement('span');
        f.className = 'firefly';
        f.style.left = `${14 + Math.random() * 76}%`;
        f.style.top = `${36 + Math.random() * 32}%`;
        f.style.setProperty('--fdur', `${4.5 + Math.random() * 4.5}s`);
        f.style.animationDelay = `${Math.random() * 4}s`;
        fireflies.appendChild(f);
      }
    }
  }

  /* ------------------ Render Static Artworks & Chapters ------------------ */
  function renderPhotoMedia(photo, { inModal = false } = {}) {
    if (photo.videoUrl) {
      // vídeos sempre mudos: o som da página é só a música de fundo
      if (inModal) {
        return `<video src="${photo.videoUrl}" autoplay muted loop playsinline aria-label="${photo.caption || ''}"></video>`;
      }
      // miniatura: só carrega e toca quando aparece na tela (ver updateLazyVideos)
      return `<video class="lazy-video" data-src="${photo.videoUrl}#t=0.1" muted loop playsinline preload="none" aria-label="${photo.caption || ''}"></video>`;
    }
    if (photo.imageUrl) {
      return `<img src="${photo.imageUrl}" alt="${photo.caption || ''}" loading="lazy" />`;
    }
    return window.AlbumArt.romanticPhotoSvg(photo.artTheme || 'sunset');
  }

  function renderIdentityAndArt() {
    const coupleLabel = `${config.person1} & ${config.person2}`;
    document.title = `Álbum de ${coupleLabel}`;
    document.getElementById('headerCoupleName').textContent = coupleLabel;

    // Ex Libris
    const D = window.DEFAULT_ALBUM_CONFIG;
    document.getElementById('coverPhoto').src = config.coverPhotoUrl || D.coverPhotoUrl;
    document.getElementById('coverVerse').textContent = `“${config.coverVerse || D.coverVerse}”`;
    document.getElementById('coverVerseRef').textContent = config.coverVerseRef || D.coverVerseRef;
    document.getElementById('exlibrisOwner').textContent = config.person2;
    document.getElementById('exlibrisFrom').textContent = config.person1;
    const weddingISO = config.weddingDateISO || window.DEFAULT_ALBUM_CONFIG.weddingDateISO;
    document.getElementById('exlibrisSince').textContent = `casados em ${formatPtDate(weddingISO)}`;
    document.getElementById('exlibrisYears').textContent = weddingYearsLabel(weddingISO);
    document.getElementById('exlibrisInitials').textContent = getInitials(config.person1, config.person2, ' · ');

    // Sumário
    document.getElementById('sumarioEyebrow').textContent = `O ÁLBUM DE ${coupleLabel.toUpperCase()}`;
    const sumarioList = document.getElementById('sumarioList');
    sumarioList.innerHTML = '';
    config.chapters.forEach((ch) => {
      const li = document.createElement('li');
      li.className = 'sumario-item';
      li.innerHTML = `
        <span class="sumario-roman">${ch.roman}</span>
        <span class="sumario-name">${ch.title}</span>
        <span class="sumario-dots"></span>
        <span class="sumario-pg">${ch.pageNumber}</span>
      `;
      li.addEventListener('click', () => window.AlbumBook.goToPage(ch.targetPage));
      sumarioList.appendChild(li);
    });

    // Cap I — Clock Tower
    document.getElementById('clockSceneArt').innerHTML = window.AlbumArt.clockTowerScene();
    document.getElementById('clockCoupleTag').textContent = `${config.person1.toUpperCase()} & ${config.person2.toUpperCase()}`;
    document.getElementById('clockQuote').textContent = config.clockQuote;
    document.getElementById('clockSinceDate').textContent = formatPtDateTime(config.startDateISO);

    // Cap II — O Primeiro Olhar (Igreja)
    document.getElementById('churchSceneArt').innerHTML = window.AlbumArt.churchFirstSightScene();
    document.getElementById('storyChurchText').textContent = config.storyChurch.text;
    const churchSlot = document.getElementById('storyChurchPhotoSlot');
    churchSlot.innerHTML = `
      <div class="story-polaroid-mini">
        <div class="story-polaroid-img">
          ${renderPhotoMedia({ imageUrl: config.storyChurch.imageUrl, artTheme: 'lights', caption: config.storyChurch.caption })}
        </div>
        <span>${config.storyChurch.caption}</span>
      </div>
    `;

    // Cap III — Nosso Primeiro Encontro (Shake Mix)
    document.getElementById('firstDateSceneArt').innerHTML = window.AlbumArt.firstDateMilkshakeScene();
    document.getElementById('storyDateText').textContent = config.storyFirstDate.text;
    const dateSlot = document.getElementById('storyDatePhotoSlot');
    dateSlot.innerHTML = `
      <div class="story-polaroid-mini">
        <div class="story-polaroid-img">
          ${renderPhotoMedia({ imageUrl: config.storyFirstDate.imageUrl, artTheme: 'cafe', caption: config.storyFirstDate.caption })}
        </div>
        <span>${config.storyFirstDate.caption}</span>
      </div>
    `;

    // Cap V — Letter Page
    document.getElementById('letterSceneArt').innerHTML = window.AlbumArt.letterWindowScene();
    document.getElementById('doveSvgWrap').innerHTML = window.AlbumArt.whiteDoveSvg();
    document.getElementById('envToName').textContent = config.person2;
    document.getElementById('envFromName').textContent = config.person1;
    document.getElementById('envWaxInitials').textContent = getInitials(config.person1, config.person2, '&');
    document.getElementById('envDateStamp').textContent = formatShortDate(config.startDateISO).replaceAll('.', '/');
    document.getElementById('envPhotoStamp').innerHTML = window.AlbumArt.romanticPhotoSvg('sunset');

    document.getElementById('letterSalutation').textContent = config.letter.salutation;
    const letterBody = document.getElementById('letterBody');
    letterBody.innerHTML = '';
    config.letter.body
      .split(/\n\s*\n/)
      .map((par) => par.trim())
      .filter(Boolean)
      .forEach((par) => {
        const p = document.createElement('p');
        p.textContent = par;
        letterBody.appendChild(p);
      });
    document.getElementById('letterSignature').innerHTML = config.letter.signature.replace(/\n/g, '<br />');

    // Cap VII — Padlock Bridge Page
    document.getElementById('padlockSceneArt').innerHTML = window.AlbumArt.padlockBridgeScene();
    document.getElementById('padlockSvgWrap').innerHTML = window.AlbumArt.goldenHeartPadlockSvg(
      getInitials(config.person1, config.person2, ' ♥ '),
      formatShortDate(config.startDateISO)
    );
    document.getElementById('keySvgWrap').innerHTML = window.AlbumArt.goldenKeySvg();

    const promisesList = document.getElementById('promisesList');
    promisesList.innerHTML = '';
    config.promises.forEach((text) => {
      const li = document.createElement('li');
      li.textContent = text;
      promisesList.appendChild(li);
    });
  }

  /* ------------------ Live Clock & Counter ------------------ */
  function updateClockAndCounter() {
    const now = new Date();
    const start = new Date(config.startDateISO);

    const sec = now.getSeconds();
    const min = now.getMinutes();
    const hr = now.getHours() % 12;

    document.getElementById('handSecond').style.transform = `rotate(${sec * 6}deg)`;
    document.getElementById('handMinute').style.transform = `rotate(${min * 6 + sec * 0.1}deg)`;
    document.getElementById('handHour').style.transform = `rotate(${hr * 30 + min * 0.5}deg)`;

    if (Number.isNaN(start.getTime()) || now < start) return;

    let years = now.getFullYear() - start.getFullYear();
    let months = now.getMonth() - start.getMonth();
    let days = now.getDate() - start.getDate();
    let hours = now.getHours() - start.getHours();
    let minutes = now.getMinutes() - start.getMinutes();
    let seconds = now.getSeconds() - start.getSeconds();

    if (seconds < 0) { seconds += 60; minutes -= 1; }
    if (minutes < 0) { minutes += 60; hours -= 1; }
    if (hours < 0) { hours += 24; days -= 1; }
    if (days < 0) {
      const prevMonthDays = new Date(now.getFullYear(), now.getMonth(), 0).getDate();
      days += prevMonthDays;
      months -= 1;
    }
    if (months < 0) { months += 12; years -= 1; }

    document.getElementById('cntYears').textContent = String(Math.max(0, years));
    document.getElementById('cntMonths').textContent = String(Math.max(0, months));
    document.getElementById('cntDays').textContent = String(Math.max(0, days));
    document.getElementById('cntHours').textContent = String(Math.max(0, hours)).padStart(2, '0');
    document.getElementById('cntMinutes').textContent = String(Math.max(0, minutes)).padStart(2, '0');
    document.getElementById('cntSeconds').textContent = String(Math.max(0, seconds)).padStart(2, '0');
  }

  /* ------------------ Photo Mural & 3D Flip Lightbox ------------------ */
  function openPhotoModal(photo) {
    const modal = document.getElementById('photoModal');
    const card = document.getElementById('photoFlipCard');
    card.classList.remove('is-flipped');

    document.getElementById('flipPhotoImage').innerHTML = renderPhotoMedia(photo, { inModal: true });
    const modalVideo = document.querySelector('#flipPhotoImage video');
    if (modalVideo) {
      modalVideo.addEventListener('click', (e) => e.stopPropagation());
      modalVideo.play().catch(() => {
        modalVideo.muted = true;
        modalVideo.play().catch(() => {});
      });
    }
    document.getElementById('flipPhotoCaption').textContent = photo.caption || 'nós dois';
    document.getElementById('versoDate').textContent = photo.date || '';
    document.getElementById('versoLocation').textContent = photo.location || 'Araguaína, TO';
    document.getElementById('versoNote').textContent = photo.note || '';

    modal.hidden = false;
  }

  function renderMural() {
    const board = document.getElementById('muralBoard');
    board.innerHTML = '';
    const photos = config.muralPhotos;

    const rowTop = document.createElement('div');
    rowTop.className = 'mural-row-top';
    [photos[0], photos[1]].forEach((photo, idx) => {
      if (!photo) return;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `polaroid-item ${idx === 0 ? 'tilt-left' : 'tilt-right'}`;
      btn.innerHTML = `
        ${idx === 0 ? '<span class="pushpin"></span>' : '<span class="washi-tape"></span>'}
        <div class="polaroid-photo">${renderPhotoMedia(photo)}</div>
        <p class="polaroid-caption">${photo.caption}</p>
      `;
      btn.addEventListener('click', () => openPhotoModal(photo));
      rowTop.appendChild(btn);
    });
    board.appendChild(rowTop);

    const filmRow = document.createElement('div');
    filmRow.className = 'filmstrip-row';
    filmRow.innerHTML = '<span class="film-pin-left"></span><span class="film-pin-right"></span>';
    const framesWrap = document.createElement('div');
    framesWrap.className = 'filmstrip-frames';
    [photos[2], photos[3], photos[4]].forEach((photo) => {
      if (!photo) return;
      const fBtn = document.createElement('button');
      fBtn.type = 'button';
      fBtn.className = 'filmstrip-frame';
      fBtn.title = photo.caption;
      fBtn.innerHTML = renderPhotoMedia(photo);
      fBtn.addEventListener('click', () => openPhotoModal(photo));
      framesWrap.appendChild(fBtn);
    });
    filmRow.appendChild(framesWrap);
    board.appendChild(filmRow);

    const rowBot = document.createElement('div');
    rowBot.className = 'mural-row-bottom';
    [photos[5], photos[6]].forEach((photo, idx) => {
      if (!photo) return;
      const sBtn = document.createElement('button');
      sBtn.type = 'button';
      sBtn.className = `stamp-photo-item ${idx === 0 ? 'wide' : 'tall'}`;
      sBtn.innerHTML = `
        <span class="washi-tape ${idx === 0 ? 'mint' : 'gold'}"></span>
        ${renderPhotoMedia(photo)}
      `;
      sBtn.addEventListener('click', () => openPhotoModal(photo));
      rowBot.appendChild(sBtn);
    });
    board.appendChild(rowBot);

    if (photos.length > 7) {
      const extraRow = document.createElement('div');
      extraRow.className = 'mural-row-top';
      photos.slice(7).forEach((photo, i) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `polaroid-item ${i % 2 === 0 ? 'tilt-left' : 'tilt-right'}${photo.videoUrl ? ' is-video' : ''}`;
        btn.innerHTML = `
          <span class="pushpin"></span>
          <div class="polaroid-photo">${renderPhotoMedia(photo)}</div>
          <p class="polaroid-caption">${photo.caption}</p>
        `;
        btn.addEventListener('click', () => openPhotoModal(photo));
        extraRow.appendChild(btn);
      });
      board.appendChild(extraRow);
    }
    observeLazyVideos(board);
  }

  /* ------------------ Vídeos do mural: tocam só quando visíveis ------------------ */
  const lazyVideoIO =
    'IntersectionObserver' in window
      ? new IntersectionObserver(
          (entries) => {
            entries.forEach((en) => {
              en.target._inView = en.isIntersecting;
              updateLazyVideo(en.target);
            });
          },
          { rootMargin: '120px 0px' }
        )
      : null;

  function updateLazyVideo(v) {
    const page = v.closest('.book-page');
    const onCurrentPage = !page || page.classList.contains('is-current');
    const visible = lazyVideoIO ? v._inView : true;
    if (onCurrentPage && visible) {
      if (!v.getAttribute('src')) v.src = v.dataset.src;
      v.muted = true;
      v.play().catch(() => {});
    } else if (!v.paused) {
      v.pause();
    }
  }

  function updateLazyVideos() {
    document.querySelectorAll('video.lazy-video').forEach(updateLazyVideo);
  }

  function observeLazyVideos(container) {
    container.querySelectorAll('video.lazy-video').forEach((v) => {
      if (lazyVideoIO) lazyVideoIO.observe(v);
      else updateLazyVideo(v);
    });
  }

  /* ------------------ Interactive Araguaína, TO Map ------------------ */
  function renderMap(replayAnimation = false) {
    if (replayAnimation) mapAnimSeed += 1;
    const svgHolder = document.getElementById('vintageMapSvg');
    const pinsLayer = document.getElementById('mapPinsLayer');

    svgHolder.innerHTML = window.AlbumArt.araguainaMapSvg(config.mapPlaces, mapAnimSeed);
    pinsLayer.innerHTML = '';

    config.mapPlaces.forEach((place) => {
      const pin = document.createElement('button');
      pin.type = 'button';
      pin.className = `map-pin pin-${place.type || 'visited'}`;
      pin.style.left = `${place.x}%`;
      pin.style.top = `${place.y}%`;
      pin.innerHTML = `
        <span class="map-pin-head"><span>${place.icon || '♥'}</span></span>
        <span class="map-pin-tag">${place.name}</span>
      `;
      pin.addEventListener('click', (e) => {
        showPlacePostcard(place);
        spawnHeartBurst(e.clientX, e.clientY, 6);
        window.AlbumBook.playChimeSound(622.25, 0.35);
      });
      pinsLayer.appendChild(pin);
    });
  }

  function showPlacePostcard(place) {
    const card = document.getElementById('mapPostcard');
    const badge = document.getElementById('postcardBadge');

    badge.textContent = place.badge || (place.type === 'dream' ? 'Próximo passeio' : 'Araguaína, TO');
    badge.className = `postcard-badge ${place.type || ''}`;

    document.getElementById('postcardPlace').textContent = place.name;
    document.getElementById('postcardDate').textContent = place.date || '';
    document.getElementById('postcardNote').textContent = place.note || '';
    card.hidden = false;
  }

  /* ------------------ Heart Padlock Ritual ------------------ */
  function updatePadlockUI() {
    const zone = document.getElementById('padlockZone');
    const hint = document.getElementById('padlockStepHint');
    const keyBtn = document.getElementById('goldenKeyBtn');
    const resetBtn = document.getElementById('btnResetPadlock');

    zone.dataset.stage = padlockStage;

    if (padlockStage === 'open') {
      hint.innerHTML = '<span class="step-badge">1</span> toque no cadeado para trancar';
      keyBtn.hidden = true;
      keyBtn.classList.remove('throwing');
      resetBtn.hidden = true;
    } else if (padlockStage === 'locked') {
      hint.innerHTML = '<span class="step-badge">2</span> agora, jogue a chave no rio';
      keyBtn.hidden = false;
      keyBtn.classList.remove('throwing');
      resetBtn.hidden = true;
    } else {
      hint.innerHTML = '<span class="step-badge">♥</span> promessa selada para sempre';
      keyBtn.hidden = true;
      resetBtn.hidden = false;
    }
  }

  function spawnRiverRipples() {
    const layer = document.getElementById('riverRippleLayer');
    for (let i = 0; i < 3; i++) {
      setTimeout(() => {
        const r = document.createElement('span');
        r.className = 'water-ripple';
        layer.appendChild(r);
        setTimeout(() => r.remove(), 1700);
      }, i * 240);
    }
  }

  /* ------------------ Bind All Interactions ------------------ */
  function bindInteractions() {
    // Ex Libris Wax Seal -> Open Book
    document.getElementById('exlibrisSeal').addEventListener('click', (e) => {
      spawnHeartBurst(e.clientX, e.clientY, 8);
      window.AlbumBook.goToPage(1);
    });

    // Clock Tower Bell
    const towerBell = document.getElementById('towerBell');
    towerBell.addEventListener('click', () => {
      towerBell.classList.remove('ringing');
      void towerBell.offsetWidth;
      towerBell.classList.add('ringing');
      window.AlbumBook.playChimeSound(784, 0.9);
    });

    // Story Page Photo Slots -> Open 3D Flip Lightbox
    document.getElementById('storyChurchPhotoSlot').addEventListener('click', () => {
      openPhotoModal({
        caption: config.storyChurch.caption,
        date: config.storyChurch.date,
        location: config.storyChurch.location,
        note: config.storyChurch.text,
        artTheme: 'lights',
        imageUrl: config.storyChurch.imageUrl
      });
    });

    document.getElementById('storyDatePhotoSlot').addEventListener('click', () => {
      openPhotoModal({
        caption: config.storyFirstDate.caption,
        date: config.storyFirstDate.date,
        location: config.storyFirstDate.location,
        note: config.storyFirstDate.text,
        artTheme: 'cafe',
        imageUrl: config.storyFirstDate.imageUrl
      });
    });

    // Replay Araguaína Animated Route whenever entering Page 5 (Map) or tapping "Rever o trajeto"
    window.AlbumBook.onPageChange((pageIdx) => {
      updateLazyVideos();
      if (pageIdx === 5) {
        renderMap(true);
      }
    });

    document.getElementById('btnReplayRoute').addEventListener('click', (e) => {
      document.getElementById('mapPostcard').hidden = true;
      renderMap(true);
      window.AlbumBook.playChimeSound(587.33, 0.55);
      spawnHeartBurst(e.clientX, e.clientY, 7);
    });

    document.getElementById('postcardClose').addEventListener('click', () => {
      document.getElementById('mapPostcard').hidden = true;
    });

    document.getElementById('btnAddPlace').addEventListener('click', () => {
      document.getElementById('addPlaceModal').hidden = false;
    });

    document.getElementById('addPlaceForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const type = document.getElementById('placeTypeInput').value;
      const newPlace = {
        id: `m_${Date.now()}`,
        name: document.getElementById('placeNameInput').value.trim(),
        badge: type === 'visited' ? 'Araguaína, TO · Memória' : 'Nosso próximo passeio',
        type,
        icon: type === 'visited' ? '♥' : '★',
        date: document.getElementById('placeDateInput').value.trim() || 'Araguaína, TO',
        note: document.getElementById('placeNoteInput').value.trim(),
        x: Math.round(18 + Math.random() * 64),
        y: Math.round(22 + Math.random() * 58)
      };
      config.mapPlaces.push(newPlace);
      saveConfig(config);
      renderMap(false);
      showPlacePostcard(newPlace);
      document.getElementById('addPlaceForm').reset();
      document.getElementById('addPlaceModal').hidden = true;
    });

    // Dove & Wax-Sealed Envelope
    const letterStage = document.getElementById('letterStage');
    document.getElementById('doveTrigger').addEventListener('click', (e) => {
      letterStage.dataset.state = 'delivered';
      window.AlbumBook.playChimeSound(587.33, 0.55);
      spawnHeartBurst(e.clientX, e.clientY, 7);
    });

    document.getElementById('deliveredEnvelope').addEventListener('click', (e) => {
      spawnHeartBurst(e.clientX, e.clientY, 9);
      window.AlbumBook.playChimeSound(659.25, 0.6);
      document.getElementById('letterModal').hidden = false;
    });

    // 3D Flip Photo Lightbox
    document.getElementById('photoFlipScene').addEventListener('click', () => {
      document.getElementById('photoFlipCard').classList.toggle('is-flipped');
      window.AlbumBook.playChimeSound(523.25, 0.25);
    });

    // Add Photo to Mural
    document.getElementById('btnAddPhoto').addEventListener('click', () => {
      document.getElementById('addPhotoModal').hidden = false;
    });

    document.getElementById('addPhotoForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const fileInput = document.getElementById('photoFileInput');
      const file = fileInput.files && fileInput.files[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = () => {
        const newPhoto = {
          id: `p_${Date.now()}`,
          caption: document.getElementById('photoCaptionInput').value.trim(),
          date: document.getElementById('photoDateInput').value.trim() || formatPtDate(new Date().toISOString()),
          location: 'Araguaína, TO',
          note: document.getElementById('photoNoteInput').value.trim(),
          imageUrl: reader.result
        };
        const emptySlotIdx = config.muralPhotos.findIndex((p) => !p.imageUrl);
        if (emptySlotIdx !== -1) {
          config.muralPhotos[emptySlotIdx] = {
            ...config.muralPhotos[emptySlotIdx],
            ...newPhoto
          };
        } else {
          config.muralPhotos.push(newPhoto);
        }
        saveConfig(config);
        renderMural();
        document.getElementById('addPhotoForm').reset();
        document.getElementById('addPhotoModal').hidden = true;
      };
      reader.readAsDataURL(file);
    });

    // Heart Padlock Ritual
    document.getElementById('heartPadlockBtn').addEventListener('click', (e) => {
      if (padlockStage === 'open') {
        padlockStage = 'locked';
        window.AlbumBook.playLockClickSound();
        spawnHeartBurst(e.clientX, e.clientY, 12);
        updatePadlockUI();
      } else {
        document.getElementById('promisesModal').hidden = false;
      }
    });

    const keyBtn = document.getElementById('goldenKeyBtn');
    keyBtn.addEventListener('click', () => {
      if (padlockStage !== 'locked') return;
      keyBtn.classList.add('throwing');
      setTimeout(() => {
        window.AlbumBook.playSplashSound();
        spawnRiverRipples();
      }, 760);
      setTimeout(() => {
        padlockStage = 'sealed';
        updatePadlockUI();
      }, 1050);
    });

    document.getElementById('btnOpenPromises').addEventListener('click', () => {
      document.getElementById('promisesModal').hidden = false;
    });

    document.getElementById('btnResetPadlock').addEventListener('click', () => {
      padlockStage = 'open';
      updatePadlockUI();
    });

    // Customize Album Modal
    document.getElementById('btnCustomize').addEventListener('click', () => {
      document.getElementById('cfgPerson1').value = config.person1;
      document.getElementById('cfgPerson2').value = config.person2;
      document.getElementById('cfgStartDate').value = config.startDateISO.slice(0, 16);
      document.getElementById('cfgQuote').value = config.clockQuote;
      document.getElementById('cfgLetter').value = config.letter.body;
      document.getElementById('customizeModal').hidden = false;
    });

    document.getElementById('customizeForm').addEventListener('submit', (e) => {
      e.preventDefault();
      config.person1 = document.getElementById('cfgPerson1').value.trim() || 'Felipe';
      config.person2 = document.getElementById('cfgPerson2').value.trim() || 'Maria Eduarda';
      const dt = document.getElementById('cfgStartDate').value;
      if (dt) config.startDateISO = `${dt}:00`;
      config.clockQuote = document.getElementById('cfgQuote').value.trim() || config.clockQuote;
      config.letter.salutation = `Meu amor, ${config.person2}`;
      config.letter.body = document.getElementById('cfgLetter').value.trim() || config.letter.body;
      config.letter.signature = `Para sempre seu,\n${config.person1}`;

      saveConfig(config);
      renderIdentityAndArt();
      updateClockAndCounter();
      document.getElementById('customizeModal').hidden = true;
    });

    document.getElementById('btnResetDefaults').addEventListener('click', () => {
      localStorage.removeItem(STORAGE_KEY);
      config = structuredClone(window.DEFAULT_ALBUM_CONFIG);
      renderIdentityAndArt();
      renderMural();
      renderMap(true);
      updateClockAndCounter();
      document.getElementById('customizeModal').hidden = true;
    });

    // Universal Modal Closing
    document.querySelectorAll('[data-close]').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.getElementById(btn.dataset.close).hidden = true;
      });
    });

    document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) backdrop.hidden = true;
      });
    });

    // Pausa o vídeo quando o lightbox da foto é fechado
    const photoModalEl = document.getElementById('photoModal');
    new MutationObserver(() => {
      if (photoModalEl.hidden) {
        photoModalEl.querySelectorAll('video').forEach((v) => v.pause());
      }
    }).observe(photoModalEl, { attributes: true, attributeFilter: ['hidden'] });

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        document.querySelectorAll('.modal-backdrop').forEach((m) => (m.hidden = true));
      }
    });
  }

  function init() {
    initAmbientParticles();
    renderIdentityAndArt();
    renderMural();
    renderMap(true);
    updatePadlockUI();
    updateClockAndCounter();
    setInterval(updateClockAndCounter, 1000);
    window.AlbumBook.init();
    bindInteractions();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
