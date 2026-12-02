(() => {
  const STORAGE_KEY = '1d_detective_v1';
  const MAX_LIVES = 4;

  const SPOON_SVG = `
    <svg class="spoon-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M15.5 2C12.9 2 11 4.4 11 7.2c0 1.8.8 3.4 2 4.2L11.8 21a1.2 1.2 0 0 0 2.4 0L13 11.4c1.2-.8 2-2.4 2-4.2C15 4.4 13.1 2 15.5 2zm0 0c2.6 0 4.5 2.4 4.5 5.2 0 1.8-.8 3.4-2 4.2l-1.2 9.6a1.2 1.2 0 0 1-2.4 0l1.2-9.6c-1.2-.8-2-2.4-2-4.2 0-2.8 1.9-5.2 4.5-5.2z" opacity="0"/>
      <path d="M12 2c-2.5 0-4.2 2.2-4.2 4.9 0 1.9.9 3.6 2.3 4.3L9.3 20.6a1.7 1.7 0 0 0 3.4 0l-.8-9.4c1.4-.7 2.3-2.4 2.3-4.3C14.2 4.2 14.5 2 12 2z"/>
    </svg>
  `;

  let state = loadState();
  let lives = MAX_LIVES;
  let toastTimer = null;

  // Estado temporal por nivel
  let zoomStep = 0;
  const ZOOM_SCALES = [4.5, 3.1, 2.0, 1.35, 1.0];

  let connCards = [];
  let connSelected = [];
  let connSolvedGroups = [];

  let timelineOrder = [];
  let dragSrcIndex = null;

  // DOM
  const eraNavEl = document.getElementById('era-nav');
  const eraYearsEl = document.getElementById('era-years');
  const eraTitleEl = document.getElementById('era-title');
  const levelTabsEl = document.getElementById('level-tabs');
  const stageEl = document.getElementById('game-stage');
  const livesEl = document.getElementById('lives-display');
  const albumCountEl = document.getElementById('album-count');
  const quoteToastEl = document.getElementById('quote-toast');

  const albumModalEl = document.getElementById('album-modal');
  const albumGridEl = document.getElementById('album-grid');
  const btnOpenAlbum = document.getElementById('btn-open-album');
  const btnCloseAlbum = document.getElementById('btn-close-album');
  const btnReset = document.getElementById('btn-reset');

  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (saved && saved.currentEraId) return saved;
    } catch (_) {}
    return {
      currentEraId: 'era1',
      currentLevelKey: 'era1_zoom',
      completedLevels: [],
      unlockedPolaroids: []
    };
  }

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  function getAllPolaroids() {
    const list = [];
    window.ERAS_DATA.forEach((era) => {
      era.levels.forEach((lvl) => {
        if (lvl.polaroid) list.push({ ...lvl.polaroid, eraName: era.shortName, levelTitle: lvl.tabLabel });
      });
    });
    return list;
  }

  function updateAlbumCounter() {
    const total = getAllPolaroids().length;
    albumCountEl.textContent = `${state.unlockedPolaroids.length}/${total}`;
  }

  function renderLives() {
    livesEl.innerHTML = '';
    for (let i = 0; i < MAX_LIVES; i++) {
      const wrapper = document.createElement('span');
      wrapper.innerHTML = SPOON_SVG.trim();
      const svg = wrapper.firstElementChild;
      if (i >= lives) svg.classList.add('lost');
      livesEl.appendChild(svg);
    }
  }

  function showQuoteToast(prefix = '') {
    const quote = window.ERROR_QUOTES[Math.floor(Math.random() * window.ERROR_QUOTES.length)];
    quoteToastEl.textContent = prefix ? `${prefix} — ${quote}` : quote;
    quoteToastEl.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => quoteToastEl.classList.add('hidden'), 3600);
  }

  function showMessageToast(msg) {
    quoteToastEl.textContent = msg;
    quoteToastEl.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => quoteToastEl.classList.add('hidden'), 2600);
  }

  function markLevelCompleted(level) {
    if (!state.completedLevels.includes(level.key)) {
      state.completedLevels.push(level.key);
    }
    if (level.polaroid && !state.unlockedPolaroids.includes(level.polaroid.id)) {
      state.unlockedPolaroids.push(level.polaroid.id);
    }
    saveState();
    updateAlbumCounter();
    renderLevelTabs();
  }

  function renderEraNav() {
    eraNavEl.innerHTML = '';
    window.ERAS_DATA.forEach((era) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `era-pill ${era.id === state.currentEraId ? 'active' : ''}`;
      btn.textContent = era.shortName;
      btn.addEventListener('click', () => {
        state.currentEraId = era.id;
        state.currentLevelKey = era.levels[0] ? era.levels[0].key : null;
        saveState();
        initScreen();
      });
      eraNavEl.appendChild(btn);
    });
  }

  function getCurrentEra() {
    return window.ERAS_DATA.find((e) => e.id === state.currentEraId) || window.ERAS_DATA[0];
  }

  function getCurrentLevel(era) {
    if (!era.levels.length) return null;
    return era.levels.find((l) => l.key === state.currentLevelKey) || era.levels[0];
  }

  function renderLevelTabs() {
    const era = getCurrentEra();
    levelTabsEl.innerHTML = '';
    era.levels.forEach((lvl) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'level-tab';
      if (lvl.key === state.currentLevelKey) btn.classList.add('active');
      if (state.completedLevels.includes(lvl.key)) btn.classList.add('done');
      btn.textContent = lvl.tabLabel;
      btn.addEventListener('click', () => {
        state.currentLevelKey = lvl.key;
        saveState();
        initLevel();
      });
      levelTabsEl.appendChild(btn);
    });
  }

  function initScreen() {
    const era = getCurrentEra();
    document.body.dataset.era = era.id;
    eraYearsEl.textContent = era.years;
    eraTitleEl.textContent = era.name;
    renderEraNav();
    renderLevelTabs();
    updateAlbumCounter();
    initLevel();
  }

  function initLevel() {
    const era = getCurrentEra();
    const level = getCurrentLevel(era);
    lives = MAX_LIVES;
    renderLives();
    renderLevelTabs();

    if (!level) {
      stageEl.innerHTML = `
        <div style="padding: 28px; border: 1.5px dashed var(--border-line); border-radius: 8px; text-align: center;">
          <p class="mono-tag">PRÓXIMAMENTE EN TU CARPETA</p>
          <h3 style="margin: 8px 0;">${era.name} todavía no tiene niveles cargados</h3>
          <p style="color: var(--ink-muted); font-size: 0.9rem;">
            La paleta visual ya está activa. Agregá los desafíos de esta etapa en el array <code>levels</code> de <code>js/data.js</code>.
          </p>
        </div>
      `;
      return;
    }

    if (level.type === 'zoom') renderZoomGame(level);
    if (level.type === 'connections') renderConnectionsGame(level);
    if (level.type === 'timeline') renderTimelineGame(level);
  }

  function createImageWithFallback(src, alt) {
    const cleanName = src.split('/').pop();
    return `
      <img src="${src}" alt="${alt}" onerror="this.parentElement.classList.add('has-fallback')" />
      <div class="img-fallback">
        <span>Falta la imagen real</span>
        <code>direction/${src}</code>
        <small style="margin-top:6px;">(${cleanName})</small>
      </div>
    `;
  }

  /* ==================== MODO 1: ZOOM REVEAL ==================== */
  function renderZoomGame(level) {
    const alreadyDone = state.completedLevels.includes(level.key);
    zoomStep = alreadyDone ? 4 : 0;

    stageEl.innerHTML = `
      <div class="zoom-layout">
        <div class="zoom-polaroid">
          <div id="zoom-viewport" class="zoom-viewport">
            ${createImageWithFallback(level.image, level.title)}
          </div>
          <p class="zoom-caption">${alreadyDone ? level.polaroid.title : 'Recorte clasificado — ¿Qué momento es?'}</p>
        </div>

        <div>
          <span class="mono-tag">PRUEBA VISUAL</span>
          <h3 style="margin: 4px 0 8px;">${level.title}</h3>
          <p style="font-size: 0.86rem; color: var(--ink-muted);">
            Cada error aleja la cámara y desbloquea una pista real.
          </p>

          <div id="clues-box" class="clues-box"></div>

          <div id="zoom-controls">
            <div class="autocomplete-wrap">
              <input id="zoom-input" class="text-input" type="text" placeholder="Escribí el nombre de la canción o momento..." autocomplete="off" />
              <div id="zoom-suggestions" class="suggestions-list" style="display:none;"></div>
            </div>
            <div class="action-row">
              <button id="btn-zoom-submit" class="btn-primary" type="button">Arriesgar</button>
              <button id="btn-zoom-retry" class="btn-secondary" type="button" style="display:none;">Reintentar nivel</button>
            </div>
          </div>

          <div id="zoom-result"></div>
        </div>
      </div>
    `;

    const imgEl = stageEl.querySelector('#zoom-viewport img');
    const cluesEl = document.getElementById('clues-box');
    const inputEl = document.getElementById('zoom-input');
    const suggEl = document.getElementById('zoom-suggestions');
    const submitBtn = document.getElementById('btn-zoom-submit');
    const retryBtn = document.getElementById('btn-zoom-retry');
    const resultEl = document.getElementById('zoom-result');

    function updateZoomView() {
      imgEl.style.transformOrigin = `${level.focusX} ${level.focusY}`;
      imgEl.style.transform = `scale(${ZOOM_SCALES[zoomStep] || 1})`;

      cluesEl.innerHTML = '';
      for (let i = 0; i < zoomStep && i < level.clues.length; i++) {
        const div = document.createElement('div');
        div.className = 'clue-item';
        div.textContent = `Pista #${i + 1}: ${level.clues[i]}`;
        cluesEl.appendChild(div);
      }
    }

    function finishZoom(won) {
      zoomStep = 4;
      updateZoomView();
      inputEl.disabled = true;
      submitBtn.disabled = true;
      stageEl.querySelector('.zoom-caption').textContent = level.polaroid.title;

      if (won) {
        markLevelCompleted(level);
        resultEl.innerHTML = `
          <div class="win-banner">
            <h3>¡Correcto! Polaroid desbloqueada</h3>
            <p style="font-size:0.86rem;">Ya podés ver "${level.polaroid.title}" en tu Álbum Polaroid.</p>
          </div>
        `;
      } else {
        retryBtn.style.display = 'inline-block';
        resultEl.innerHTML = `
          <div class="win-banner" style="border-color: var(--accent); background: rgba(196,43,49,0.08);">
            <h3 style="color: var(--accent);">Te quedaste sin cucharas</h3>
            <p style="font-size:0.86rem;">La respuesta era: <strong>${level.suggestions[0]}</strong>.</p>
          </div>
        `;
      }
    }

    if (alreadyDone) {
      updateZoomView();
      finishZoom(true);
      return;
    }

    updateZoomView();

    inputEl.addEventListener('input', () => {
      const q = inputEl.value.trim().toLowerCase();
      if (!q) {
        suggEl.style.display = 'none';
        return;
      }
      const matches = level.suggestions.filter((s) => s.toLowerCase().includes(q));
      if (!matches.length) {
        suggEl.style.display = 'none';
        return;
      }
      suggEl.innerHTML = '';
      matches.forEach((m) => {
        const opt = document.createElement('div');
        opt.className = 'suggestion-opt';
        opt.textContent = m;
        opt.addEventListener('click', () => {
          inputEl.value = m;
          suggEl.style.display = 'none';
        });
        suggEl.appendChild(opt);
      });
      suggEl.style.display = 'block';
    });

    function checkGuess() {
      const val = inputEl.value.trim().toLowerCase();
      if (!val) return;
      suggEl.style.display = 'none';

      if (level.acceptedAnswers.includes(val)) {
        finishZoom(true);
        return;
      }

      lives--;
      renderLives();
      if (lives <= 0) {
        showQuoteToast('Sin vidas');
        finishZoom(false);
      } else {
        zoomStep = Math.min(zoomStep + 1, 3);
        updateZoomView();
        showQuoteToast('Error');
      }
    }

    submitBtn.addEventListener('click', checkGuess);
    inputEl.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') checkGuess();
    });
    retryBtn.addEventListener('click', () => initLevel());
  }

  /* ==================== MODO 2: CONEXIONES 4x4 ==================== */
  function renderConnectionsGame(level) {
    const alreadyDone = state.completedLevels.includes(level.key);
    connSolvedGroups = alreadyDone ? [...level.groups] : [];
    connSelected = [];

    if (!alreadyDone) {
      connCards = [];
      level.groups.forEach((g) => {
        g.items.forEach((text) => connCards.push({ text, groupId: g.id }));
      });
      connCards = shuffleArray(connCards);
    } else {
      connCards = [];
    }

    stageEl.innerHTML = `
      <div>
        <span class="mono-tag">CONEXIONES DEL FANDOM</span>
        <h3 style="margin: 4px 0 6px;">${level.title}</h3>
        <p style="font-size: 0.85rem; color: var(--ink-muted); margin-bottom: 16px;">
          Seleccioná 4 tarjetas con un vínculo real y comprobá.
        </p>

        <div id="conn-solved" class="conn-solved-list"></div>
        <div id="conn-grid" class="conn-grid"></div>

        <div class="action-row">
          <button id="btn-conn-shuffle" class="btn-secondary" type="button">Mezclar</button>
          <button id="btn-conn-clear" class="btn-secondary" type="button">Limpiar</button>
          <button id="btn-conn-submit" class="btn-primary" type="button" disabled>Comprobar (0/4)</button>
          <button id="btn-conn-retry" class="btn-secondary" type="button" style="display:none;">Reintentar</button>
        </div>
        <div id="conn-result"></div>
      </div>
    `;

    const solvedEl = document.getElementById('conn-solved');
    const gridEl = document.getElementById('conn-grid');
    const btnShuffle = document.getElementById('btn-conn-shuffle');
    const btnClear = document.getElementById('btn-conn-clear');
    const btnSubmit = document.getElementById('btn-conn-submit');
    const btnRetry = document.getElementById('btn-conn-retry');
    const resultEl = document.getElementById('conn-result');

    function drawConnections() {
      solvedEl.innerHTML = '';
      connSolvedGroups.forEach((g) => {
        const div = document.createElement('div');
        div.className = `conn-banner tier-${g.tier}`;
        div.innerHTML = `<h4>${g.title}</h4><p>${g.items.join(' · ')}</p>`;
        solvedEl.appendChild(div);
      });

      gridEl.innerHTML = '';
      connCards.forEach((card) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `conn-card ${connSelected.includes(card.text) ? 'selected' : ''}`;
        btn.textContent = card.text;
        btn.addEventListener('click', () => {
          if (connSelected.includes(card.text)) {
            connSelected = connSelected.filter((t) => t !== card.text);
          } else if (connSelected.length < 4) {
            connSelected.push(card.text);
          }
          drawConnections();
        });
        gridEl.appendChild(btn);
      });

      btnSubmit.textContent = `Comprobar (${connSelected.length}/4)`;
      btnSubmit.disabled = connSelected.length !== 4 || lives <= 0;

      if (connSolvedGroups.length === level.groups.length) {
        btnShuffle.style.display = 'none';
        btnClear.style.display = 'none';
        btnSubmit.style.display = 'none';
        markLevelCompleted(level);
        resultEl.innerHTML = `
          <div class="win-banner">
            <h3>¡Conexiones resueltas!</h3>
            <p style="font-size:0.86rem;">Desbloqueaste la Polaroid "${level.polaroid.title}" en tu álbum.</p>
          </div>
        `;
      }
    }

    btnShuffle.addEventListener('click', () => {
      connCards = shuffleArray(connCards);
      drawConnections();
    });

    btnClear.addEventListener('click', () => {
      connSelected = [];
      drawConnections();
    });

    btnSubmit.addEventListener('click', () => {
      const selectedObjects = connCards.filter((c) => connSelected.includes(c.text));
      const counts = {};
      selectedObjects.forEach((c) => {
        counts[c.groupId] = (counts[c.groupId] || 0) + 1;
      });

      const matchedGroupId = Object.keys(counts).find((id) => counts[id] === 4);
      if (matchedGroupId) {
        const grp = level.groups.find((g) => g.id === matchedGroupId);
        connSolvedGroups.push(grp);
        connCards = connCards.filter((c) => c.groupId !== matchedGroupId);
        connSelected = [];
        drawConnections();
        return;
      }

      const oneAway = Object.values(counts).some((n) => n === 3);
      lives--;
      renderLives();
      gridEl.classList.remove('shake');
      void gridEl.offsetWidth;
      gridEl.classList.add('shake');

      if (lives <= 0) {
        connSelected = [];
        connSolvedGroups = [...level.groups];
        connCards = [];
        drawConnections();
        btnRetry.style.display = 'inline-block';
        resultEl.innerHTML = `
          <div class="win-banner" style="border-color: var(--accent); background: rgba(196,43,49,0.08);">
            <h3 style="color: var(--accent);">Se acabaron las cucharas</h3>
            <p style="font-size:0.86rem;">Acá tenés las categorías reales. Podés reintentar para desbloquear la Polaroid.</p>
          </div>
        `;
        // Quitamos auto-completado si perdió
        state.completedLevels = state.completedLevels.filter((k) => k !== level.key);
        saveState();
        renderLevelTabs();
      } else if (oneAway) {
        showMessageToast('¡A una tarjeta de acertar! (3/4 correctas)');
      } else {
        showQuoteToast('Grupo incorrecto');
      }
    });

    btnRetry.addEventListener('click', () => initLevel());
    drawConnections();
  }

  /* ==================== MODO 3: LÍNEA DE TIEMPO ==================== */
  function renderTimelineGame(level) {
    const alreadyDone = state.completedLevels.includes(level.key);
    if (alreadyDone) {
      timelineOrder = [...level.items].sort((a, b) => a.order - b.order);
    } else {
      do {
        timelineOrder = shuffleArray([...level.items]);
      } while (timelineOrder.every((item, idx) => item.order === idx + 1));
    }

    stageEl.innerHTML = `
      <div>
        <span class="mono-tag">CRONOLOGÍA EXACTA</span>
        <h3 style="margin: 4px 0 6px;">${level.title}</h3>
        <p style="font-size: 0.85rem; color: var(--ink-muted);">
          Arrastrá las tarjetas o usá las flechas para ordenar del hecho más antiguo al más reciente.
        </p>

        <div id="timeline-list" class="timeline-list"></div>

        <div class="action-row">
          <button id="btn-time-check" class="btn-primary" type="button">Verificar Orden</button>
          <button id="btn-time-retry" class="btn-secondary" type="button" style="display:none;">Reintentar</button>
        </div>
        <div id="time-result"></div>
      </div>
    `;

    const listEl = document.getElementById('timeline-list');
    const checkBtn = document.getElementById('btn-time-check');
    const retryBtn = document.getElementById('btn-time-retry');
    const resultEl = document.getElementById('time-result');

    function drawTimeline(revealDates = false) {
      listEl.innerHTML = '';
      timelineOrder.forEach((item, index) => {
        const row = document.createElement('div');
        row.className = 'timeline-item';
        row.draggable = !revealDates;
        row.dataset.index = index;

        row.innerHTML = `
          <div class="timeline-thumb">
            ${createImageWithFallback(item.image, item.title)}
          </div>
          <div class="timeline-info">
            ${revealDates ? `<span class="mono-tag" style="color:var(--accent);">${item.dateLabel}</span>` : ''}
            <h4>${item.title}</h4>
            <p>${item.subtitle}</p>
          </div>
          <div class="timeline-controls">
            <button class="btn-move" type="button" data-dir="-1" ${index === 0 || revealDates ? 'disabled' : ''}>▲</button>
            <button class="btn-move" type="button" data-dir="1" ${index === timelineOrder.length - 1 || revealDates ? 'disabled' : ''}>▼</button>
          </div>
        `;

        row.querySelectorAll('.btn-move').forEach((btn) => {
          btn.addEventListener('click', () => {
            const dir = Number(btn.dataset.dir);
            const target = index + dir;
            if (target < 0 || target >= timelineOrder.length) return;
            const temp = timelineOrder[index];
            timelineOrder[index] = timelineOrder[target];
            timelineOrder[target] = temp;
            drawTimeline(false);
          });
        });

        row.addEventListener('dragstart', () => { dragSrcIndex = index; });
        row.addEventListener('dragover', (e) => e.preventDefault());
        row.addEventListener('drop', () => {
          if (dragSrcIndex === null || dragSrcIndex === index) return;
          const [moved] = timelineOrder.splice(dragSrcIndex, 1);
          timelineOrder.splice(index, 0, moved);
          dragSrcIndex = null;
          drawTimeline(false);
        });

        listEl.appendChild(row);
      });
    }

    if (alreadyDone) {
      checkBtn.disabled = true;
      drawTimeline(true);
      resultEl.innerHTML = `
        <div class="win-banner">
          <h3>¡Cronología perfecta!</h3>
          <p style="font-size:0.86rem;">Polaroid "${level.polaroid.title}" guardada en tu álbum.</p>
        </div>
      `;
      return;
    }

    checkBtn.addEventListener('click', () => {
      const exactMatches = timelineOrder.filter((item, idx) => item.order === idx + 1).length;
      if (exactMatches === timelineOrder.length) {
        checkBtn.disabled = true;
        markLevelCompleted(level);
        drawTimeline(true);
        resultEl.innerHTML = `
          <div class="win-banner">
            <h3>¡Cronología perfecta!</h3>
            <p style="font-size:0.86rem;">Desbloqueaste la Polaroid "${level.polaroid.title}" en tu álbum.</p>
          </div>
        `;
        return;
      }

      lives--;
      renderLives();
      if (lives <= 0) {
        timelineOrder.sort((a, b) => a.order - b.order);
        checkBtn.disabled = true;
        retryBtn.style.display = 'inline-block';
        drawTimeline(true);
        resultEl.innerHTML = `
          <div class="win-banner" style="border-color: var(--accent); background: rgba(196,43,49,0.08);">
            <h3 style="color: var(--accent);">Sin cucharas</h3>
            <p style="font-size:0.86rem;">Este era el orden cronológico real. Reintentá para ganar la Polaroid.</p>
          </div>
        `;
      } else {
        showMessageToast(`Tenés ${exactMatches} de ${timelineOrder.length} en la posición exacta.`);
      }
    });

    retryBtn.addEventListener('click', () => initLevel());
    drawTimeline(false);
  }

  /* ==================== ÁLBUM POLAROID ==================== */
  function renderAlbum() {
    const all = getAllPolaroids();
    albumGridEl.innerHTML = '';

    all.forEach((pol) => {
      const unlocked = state.unlockedPolaroids.includes(pol.id);
      const slot = document.createElement('div');
      slot.className = 'polaroid-slot';

      if (!unlocked) {
        slot.innerHTML = `
          <div class="polaroid-locked">
            <strong>BLOQUEADA</strong>
            <p style="margin-top:8px;">Superá "${pol.levelTitle}" en ${pol.eraName} para revelar esta Polaroid.</p>
          </div>
        `;
      } else {
        slot.innerHTML = `
          <div class="polaroid-card">
            <div class="polaroid-face polaroid-front">
              <div class="polaroid-photo">
                ${createImageWithFallback(pol.image, pol.title)}
              </div>
              <div class="polaroid-label">${pol.title}</div>
            </div>
            <div class="polaroid-face polaroid-back">
              <div>
                <h4>${pol.title}</h4>
                <div class="meta">${pol.date}<br/>${pol.location}</div>
              </div>
              <p class="lore">${pol.lore}</p>
              <span class="mono-tag">Clic para girar ↺</span>
            </div>
          </div>
        `;
        slot.addEventListener('click', () => slot.classList.toggle('flipped'));
      }

      albumGridEl.appendChild(slot);
    });
  }

  function shuffleArray(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  // Eventos globales
  btnOpenAlbum.addEventListener('click', () => {
    renderAlbum();
    albumModalEl.classList.remove('hidden');
  });

  btnCloseAlbum.addEventListener('click', () => albumModalEl.classList.add('hidden'));
  albumModalEl.addEventListener('click', (e) => {
    if (e.target === albumModalEl) albumModalEl.classList.add('hidden');
  });

  btnReset.addEventListener('click', () => {
    if (!confirm('¿Borrar todas las Polaroids y niveles completados?')) return;
    localStorage.removeItem(STORAGE_KEY);
    state = loadState();
    initScreen();
  });

  initScreen();
})();

(() => {
  const STORAGE_KEY = '1d_detective_v1';
  const MAX_LIVES = 4;

  const SPOON_SVG = `
    <svg class="spoon-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2c-2.5 0-4.2 2.2-4.2 4.9 0 1.9.9 3.6 2.3 4.3L9.3 20.6a1.7 1.7 0 0 0 3.4 0l-.8-9.4c1.4-.7 2.3-2.4 2.3-4.3C14.2 4.2 14.5 2 12 2z"/>
    </svg>
  `;

  let state = loadState();
  let lives = MAX_LIVES;
  let toastTimer = null;
  let vaultTimer = null;

  // Estado temporal por nivel
  let zoomStep = 0;
  const ZOOM_SCALES = [4.5, 3.1, 2.0, 1.35, 1.0];

  let connCards = [];
  let connSelected = [];
  let connSolvedGroups = [];

  let timelineOrder = [];
  let dragSrcIndex = null;

  // Estado temporal Bóveda
  let litMics = [];
  let confettiTriggered = false;

  // DOM
  const eraNavEl = document.getElementById('era-nav');
  const eraYearsEl = document.getElementById('era-years');
  const eraTitleEl = document.getElementById('era-title');
  const levelTabsEl = document.getElementById('level-tabs');
  const stageEl = document.getElementById('game-stage');
  const livesEl = document.getElementById('lives-display');
  const albumCountEl = document.getElementById('album-count');
  const quoteToastEl = document.getElementById('quote-toast');

  const albumModalEl = document.getElementById('album-modal');
  const albumGridEl = document.getElementById('album-grid');
  const btnOpenAlbum = document.getElementById('btn-open-album');
  const btnCloseAlbum = document.getElementById('btn-close-album');
  const btnReset = document.getElementById('btn-reset');

  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (saved && saved.currentEraId) return saved;
    } catch (_) {}
    return {
      currentEraId: 'era1',
      currentLevelKey: 'era1_zoom',
      completedLevels: [],
      unlockedPolaroids: []
    };
  }

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  function getAllPolaroids() {
    const list = [];
    window.ERAS_DATA.forEach((era) => {
      era.levels.forEach((lvl) => {
        if (lvl.polaroid) list.push({ ...lvl.polaroid, eraName: era.shortName, levelTitle: lvl.tabLabel });
      });
    });
    return list;
  }

  function isVaultUnlocked() {
    const total = getAllPolaroids().length;
    return total > 0 && state.unlockedPolaroids.length >= total;
  }

  function updateAlbumCounter() {
    const total = getAllPolaroids().length;
    albumCountEl.textContent = `${state.unlockedPolaroids.length}/${total}`;
  }

  function renderLives() {
    livesEl.innerHTML = '';
    for (let i = 0; i < MAX_LIVES; i++) {
      const wrapper = document.createElement('span');
      wrapper.innerHTML = SPOON_SVG.trim();
      const svg = wrapper.firstElementChild;
      if (i >= lives) svg.classList.add('lost');
      livesEl.appendChild(svg);
    }
  }

  function showQuoteToast(prefix = '') {
    const quote = window.ERROR_QUOTES[Math.floor(Math.random() * window.ERROR_QUOTES.length)];
    quoteToastEl.textContent = prefix ? `${prefix} — ${quote}` : quote;
    quoteToastEl.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => quoteToastEl.classList.add('hidden'), 3600);
  }

  function showMessageToast(msg) {
    quoteToastEl.textContent = msg;
    quoteToastEl.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => quoteToastEl.classList.add('hidden'), 2600);
  }

  function markLevelCompleted(level) {
    if (!state.completedLevels.includes(level.key)) {
      state.completedLevels.push(level.key);
    }
    if (level.polaroid && !state.unlockedPolaroids.includes(level.polaroid.id)) {
      state.unlockedPolaroids.push(level.polaroid.id);
    }
    saveState();
    updateAlbumCounter();
    renderLevelTabs();
    renderEraNav();

    if (isVaultUnlocked()) {
      showMessageToast('¡Completaste las 15 Polaroids! Se abrió la Bóveda Final ★');
    }
  }

  function renderEraNav() {
    eraNavEl.innerHTML = '';
    window.ERAS_DATA.forEach((era) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `era-pill ${era.id === state.currentEraId ? 'active' : ''}`;
      btn.textContent = era.shortName;
      btn.addEventListener('click', () => {
        state.currentEraId = era.id;
        state.currentLevelKey = era.levels[0] ? era.levels[0].key : null;
        saveState();
        initScreen();
      });
      eraNavEl.appendChild(btn);
    });

    // Pestaña especial Bóveda Final
    const vaultBtn = document.createElement('button');
    vaultBtn.type = 'button';
    vaultBtn.className = `era-pill vault-pill ${state.currentEraId === 'vault' ? 'active' : ''}`;
    vaultBtn.textContent = isVaultUnlocked() ? '★ Bóveda Final' : '🔒 Bóveda Final';
    vaultBtn.addEventListener('click', () => {
      state.currentEraId = 'vault';
      saveState();
      initScreen();
    });
    eraNavEl.appendChild(vaultBtn);
  }

  function getCurrentEra() {
    return window.ERAS_DATA.find((e) => e.id === state.currentEraId) || window.ERAS_DATA[0];
  }

  function getCurrentLevel(era) {
    if (!era.levels.length) return null;
    return era.levels.find((l) => l.key === state.currentLevelKey) || era.levels[0];
  }

  function renderLevelTabs() {
    levelTabsEl.innerHTML = '';
    if (state.currentEraId === 'vault') return;

    const era = getCurrentEra();
    era.levels.forEach((lvl) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'level-tab';
      if (lvl.key === state.currentLevelKey) btn.classList.add('active');
      if (state.completedLevels.includes(lvl.key)) btn.classList.add('done');
      btn.textContent = lvl.tabLabel;
      btn.addEventListener('click', () => {
        state.currentLevelKey = lvl.key;
        saveState();
        initLevel();
      });
      levelTabsEl.appendChild(btn);
    });
  }

  function initScreen() {
    if (vaultTimer) {
      clearInterval(vaultTimer);
      vaultTimer = null;
    }

    if (state.currentEraId === 'vault') {
      document.body.dataset.era = 'vault';
      eraYearsEl.textContent = '23/07/2010 — ∞';
      eraTitleEl.textContent = 'Bóveda Final: Cápsula del Tiempo';
      renderEraNav();
      renderLevelTabs();
      updateAlbumCounter();
      renderVaultScreen();
      return;
    }

    const era = getCurrentEra();
    document.body.dataset.era = era.id;
    eraYearsEl.textContent = era.years;
    eraTitleEl.textContent = era.name;
    renderEraNav();
    renderLevelTabs();
    updateAlbumCounter();
    initLevel();
  }

  function initLevel() {
    if (vaultTimer) {
      clearInterval(vaultTimer);
      vaultTimer = null;
    }

    const era = getCurrentEra();
    const level = getCurrentLevel(era);
    lives = MAX_LIVES;
    renderLives();
    renderLevelTabs();

    if (!level) {
      stageEl.innerHTML = `
        <div style="padding: 28px; border: 1.5px dashed var(--border-line); border-radius: 8px; text-align: center;">
          <p class="mono-tag">PRÓXIMAMENTE</p>
          <h3 style="margin: 8px 0;">${era.name} todavía no tiene niveles cargados</h3>
        </div>
      `;
      return;
    }

    if (level.type === 'zoom') renderZoomGame(level);
    if (level.type === 'connections') renderConnectionsGame(level);
    if (level.type === 'timeline') renderTimelineGame(level);
  }

  function createImageWithFallback(src, alt) {
    const cleanName = src.split('/').pop();
    return `
      <img src="${src}" alt="${alt}" onerror="this.parentElement.classList.add('has-fallback')" />
      <div class="img-fallback">
        <span>Falta la imagen real</span>
        <code>direction/${src}</code>
        <small style="margin-top:6px;">(${cleanName})</small>
      </div>
    `;
  }

  /* ==================== MODO 1: ZOOM REVEAL ==================== */
  function renderZoomGame(level) {
    const alreadyDone = state.completedLevels.includes(level.key);
    zoomStep = alreadyDone ? 4 : 0;

    stageEl.innerHTML = `
      <div class="zoom-layout">
        <div class="zoom-polaroid">
          <div id="zoom-viewport" class="zoom-viewport">
            ${createImageWithFallback(level.image, level.title)}
          </div>
          <p class="zoom-caption">${alreadyDone ? level.polaroid.title : 'Recorte clasificado — ¿Qué momento es?'}</p>
        </div>

        <div>
          <span class="mono-tag">PRUEBA VISUAL</span>
          <h3 style="margin: 4px 0 8px;">${level.title}</h3>
          <p style="font-size: 0.86rem; color: var(--ink-muted);">
            Cada error aleja la cámara y desbloquea una pista real.
          </p>

          <div id="clues-box" class="clues-box"></div>

          <div id="zoom-controls">
            <div class="autocomplete-wrap">
              <input id="zoom-input" class="text-input" type="text" placeholder="Escribí el nombre de la canción o momento..." autocomplete="off" />
              <div id="zoom-suggestions" class="suggestions-list" style="display:none;"></div>
            </div>
            <div class="action-row">
              <button id="btn-zoom-submit" class="btn-primary" type="button">Arriesgar</button>
              <button id="btn-zoom-retry" class="btn-secondary" type="button" style="display:none;">Reintentar nivel</button>
            </div>
          </div>

          <div id="zoom-result"></div>
        </div>
      </div>
    `;

    const imgEl = stageEl.querySelector('#zoom-viewport img');
    const cluesEl = document.getElementById('clues-box');
    const inputEl = document.getElementById('zoom-input');
    const suggEl = document.getElementById('zoom-suggestions');
    const submitBtn = document.getElementById('btn-zoom-submit');
    const retryBtn = document.getElementById('btn-zoom-retry');
    const resultEl = document.getElementById('zoom-result');

    function updateZoomView() {
      imgEl.style.transformOrigin = `${level.focusX} ${level.focusY}`;
      imgEl.style.transform = `scale(${ZOOM_SCALES[zoomStep] || 1})`;

      cluesEl.innerHTML = '';
      for (let i = 0; i < zoomStep && i < level.clues.length; i++) {
        const div = document.createElement('div');
        div.className = 'clue-item';
        div.textContent = `Pista #${i + 1}: ${level.clues[i]}`;
        cluesEl.appendChild(div);
      }
    }

    function finishZoom(won) {
      zoomStep = 4;
      updateZoomView();
      inputEl.disabled = true;
      submitBtn.disabled = true;
      stageEl.querySelector('.zoom-caption').textContent = level.polaroid.title;

      if (won) {
        markLevelCompleted(level);
        resultEl.innerHTML = `
          <div class="win-banner">
            <h3>¡Correcto! Polaroid desbloqueada</h3>
            <p style="font-size:0.86rem;">Ya podés ver "${level.polaroid.title}" en tu Álbum Polaroid.</p>
          </div>
        `;
      } else {
        retryBtn.style.display = 'inline-block';
        resultEl.innerHTML = `
          <div class="win-banner" style="border-color: var(--accent); background: rgba(196,43,49,0.08);">
            <h3 style="color: var(--accent);">Te quedaste sin cucharas</h3>
            <p style="font-size:0.86rem;">La respuesta era: <strong>${level.suggestions[0]}</strong>.</p>
          </div>
        `;
      }
    }

    if (alreadyDone) {
      updateZoomView();
      finishZoom(true);
      return;
    }

    updateZoomView();

    inputEl.addEventListener('input', () => {
      const q = inputEl.value.trim().toLowerCase();
      if (!q) {
        suggEl.style.display = 'none';
        return;
      }
      const matches = level.suggestions.filter((s) => s.toLowerCase().includes(q));
      if (!matches.length) {
        suggEl.style.display = 'none';
        return;
      }
      suggEl.innerHTML = '';
      matches.forEach((m) => {
        const opt = document.createElement('div');
        opt.className = 'suggestion-opt';
        opt.textContent = m;
        opt.addEventListener('click', () => {
          inputEl.value = m;
          suggEl.style.display = 'none';
        });
        suggEl.appendChild(opt);
      });
      suggEl.style.display = 'block';
    });

    function checkGuess() {
      const val = inputEl.value.trim().toLowerCase();
      if (!val) return;
      suggEl.style.display = 'none';

      if (level.acceptedAnswers.includes(val)) {
        finishZoom(true);
        return;
      }

      lives--;
      renderLives();
      if (lives <= 0) {
        showQuoteToast('Sin vidas');
        finishZoom(false);
      } else {
        zoomStep = Math.min(zoomStep + 1, 3);
        updateZoomView();
        showQuoteToast('Error');
      }
    }

    submitBtn.addEventListener('click', checkGuess);
    inputEl.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') checkGuess();
    });
    retryBtn.addEventListener('click', () => initLevel());
  }

  /* ==================== MODO 2: CONEXIONES 4x4 ==================== */
  function renderConnectionsGame(level) {
    const alreadyDone = state.completedLevels.includes(level.key);
    connSolvedGroups = alreadyDone ? [...level.groups] : [];
    connSelected = [];

    if (!alreadyDone) {
      connCards = [];
      level.groups.forEach((g) => {
        g.items.forEach((text) => connCards.push({ text, groupId: g.id }));
      });
      connCards = shuffleArray(connCards);
    } else {
      connCards = [];
    }

    stageEl.innerHTML = `
      <div>
        <span class="mono-tag">CONEXIONES DEL FANDOM</span>
        <h3 style="margin: 4px 0 6px;">${level.title}</h3>
        <p style="font-size: 0.85rem; color: var(--ink-muted); margin-bottom: 16px;">
          Seleccioná 4 tarjetas con un vínculo real y comprobá.
        </p>

        <div id="conn-solved" class="conn-solved-list"></div>
        <div id="conn-grid" class="conn-grid"></div>

        <div class="action-row">
          <button id="btn-conn-shuffle" class="btn-secondary" type="button">Mezclar</button>
          <button id="btn-conn-clear" class="btn-secondary" type="button">Limpiar</button>
          <button id="btn-conn-submit" class="btn-primary" type="button" disabled>Comprobar (0/4)</button>
          <button id="btn-conn-retry" class="btn-secondary" type="button" style="display:none;">Reintentar</button>
        </div>
        <div id="conn-result"></div>
      </div>
    `;

    const solvedEl = document.getElementById('conn-solved');
    const gridEl = document.getElementById('conn-grid');
    const btnShuffle = document.getElementById('btn-conn-shuffle');
    const btnClear = document.getElementById('btn-conn-clear');
    const btnSubmit = document.getElementById('btn-conn-submit');
    const btnRetry = document.getElementById('btn-conn-retry');
    const resultEl = document.getElementById('conn-result');

    function drawConnections() {
      solvedEl.innerHTML = '';
      connSolvedGroups.forEach((g) => {
        const div = document.createElement('div');
        div.className = `conn-banner tier-${g.tier}`;
        div.innerHTML = `<h4>${g.title}</h4><p>${g.items.join(' · ')}</p>`;
        solvedEl.appendChild(div);
      });

      gridEl.innerHTML = '';
      connCards.forEach((card) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `conn-card ${connSelected.includes(card.text) ? 'selected' : ''}`;
        btn.textContent = card.text;
        btn.addEventListener('click', () => {
          if (connSelected.includes(card.text)) {
            connSelected = connSelected.filter((t) => t !== card.text);
          } else if (connSelected.length < 4) {
            connSelected.push(card.text);
          }
          drawConnections();
        });
        gridEl.appendChild(btn);
      });

      btnSubmit.textContent = `Comprobar (${connSelected.length}/4)`;
      btnSubmit.disabled = connSelected.length !== 4 || lives <= 0;

      if (connSolvedGroups.length === level.groups.length) {
        btnShuffle.style.display = 'none';
        btnClear.style.display = 'none';
        btnSubmit.style.display = 'none';
        markLevelCompleted(level);
        resultEl.innerHTML = `
          <div class="win-banner">
            <h3>¡Conexiones resueltas!</h3>
            <p style="font-size:0.86rem;">Desbloqueaste la Polaroid "${level.polaroid.title}" en tu álbum.</p>
          </div>
        `;
      }
    }

    btnShuffle.addEventListener('click', () => {
      connCards = shuffleArray(connCards);
      drawConnections();
    });

    btnClear.addEventListener('click', () => {
      connSelected = [];
      drawConnections();
    });

    btnSubmit.addEventListener('click', () => {
      const selectedObjects = connCards.filter((c) => connSelected.includes(c.text));
      const counts = {};
      selectedObjects.forEach((c) => {
        counts[c.groupId] = (counts[c.groupId] || 0) + 1;
      });

      const matchedGroupId = Object.keys(counts).find((id) => counts[id] === 4);
      if (matchedGroupId) {
        const grp = level.groups.find((g) => g.id === matchedGroupId);
        connSolvedGroups.push(grp);
        connCards = connCards.filter((c) => c.groupId !== matchedGroupId);
        connSelected = [];
        drawConnections();
        return;
      }

      const oneAway = Object.values(counts).some((n) => n === 3);
      lives--;
      renderLives();
      gridEl.classList.remove('shake');
      void gridEl.offsetWidth;
      gridEl.classList.add('shake');

      if (lives <= 0) {
        connSelected = [];
        connSolvedGroups = [...level.groups];
        connCards = [];
        drawConnections();
        btnRetry.style.display = 'inline-block';
        resultEl.innerHTML = `
          <div class="win-banner" style="border-color: var(--accent); background: rgba(196,43,49,0.08);">
            <h3 style="color: var(--accent);">Se acabaron las cucharas</h3>
            <p style="font-size:0.86rem;">Acá tenés las categorías reales. Podés reintentar para desbloquear la Polaroid.</p>
          </div>
        `;
        state.completedLevels = state.completedLevels.filter((k) => k !== level.key);
        saveState();
        renderLevelTabs();
      } else if (oneAway) {
        showMessageToast('¡A una tarjeta de acertar! (3/4 correctas)');
      } else {
        showQuoteToast('Grupo incorrecto');
      }
    });

    btnRetry.addEventListener('click', () => initLevel());
    drawConnections();
  }

  /* ==================== MODO 3: LÍNEA DE TIEMPO ==================== */
  function renderTimelineGame(level) {
    const alreadyDone = state.completedLevels.includes(level.key);
    if (alreadyDone) {
      timelineOrder = [...level.items].sort((a, b) => a.order - b.order);
    } else {
      do {
        timelineOrder = shuffleArray([...level.items]);
      } while (timelineOrder.every((item, idx) => item.order === idx + 1));
    }

    stageEl.innerHTML = `
      <div>
        <span class="mono-tag">CRONOLOGÍA EXACTA</span>
        <h3 style="margin: 4px 0 6px;">${level.title}</h3>
        <p style="font-size: 0.85rem; color: var(--ink-muted);">
          Arrastrá las tarjetas o usá las flechas para ordenar del hecho más antiguo al más reciente.
        </p>

        <div id="timeline-list" class="timeline-list"></div>

        <div class="action-row">
          <button id="btn-time-check" class="btn-primary" type="button">Verificar Orden</button>
          <button id="btn-time-retry" class="btn-secondary" type="button" style="display:none;">Reintentar</button>
        </div>
        <div id="time-result"></div>
      </div>
    `;

    const listEl = document.getElementById('timeline-list');
    const checkBtn = document.getElementById('btn-time-check');
    const retryBtn = document.getElementById('btn-time-retry');
    const resultEl = document.getElementById('time-result');

    function drawTimeline(revealDates = false) {
      listEl.innerHTML = '';
      timelineOrder.forEach((item, index) => {
        const row = document.createElement('div');
        row.className = 'timeline-item';
        row.draggable = !revealDates;
        row.dataset.index = index;

        row.innerHTML = `
          <div class="timeline-thumb">
            ${createImageWithFallback(item.image, item.title)}
          </div>
          <div class="timeline-info">
            ${revealDates ? `<span class="mono-tag" style="color:var(--accent);">${item.dateLabel}</span>` : ''}
            <h4>${item.title}</h4>
            <p>${item.subtitle}</p>
          </div>
          <div class="timeline-controls">
            <button class="btn-move" type="button" data-dir="-1" ${index === 0 || revealDates ? 'disabled' : ''}>▲</button>
            <button class="btn-move" type="button" data-dir="1" ${index === timelineOrder.length - 1 || revealDates ? 'disabled' : ''}>▼</button>
          </div>
        `;

        row.querySelectorAll('.btn-move').forEach((btn) => {
          btn.addEventListener('click', () => {
            const dir = Number(btn.dataset.dir);
            const target = index + dir;
            if (target < 0 || target >= timelineOrder.length) return;
            const temp = timelineOrder[index];
            timelineOrder[index] = timelineOrder[target];
            timelineOrder[target] = temp;
            drawTimeline(false);
          });
        });

        row.addEventListener('dragstart', () => { dragSrcIndex = index; });
        row.addEventListener('dragover', (e) => e.preventDefault());
        row.addEventListener('drop', () => {
          if (dragSrcIndex === null || dragSrcIndex === index) return;
          const [moved] = timelineOrder.splice(dragSrcIndex, 1);
          timelineOrder.splice(index, 0, moved);
          dragSrcIndex = null;
          drawTimeline(false);
        });

        listEl.appendChild(row);
      });
    }

    if (alreadyDone) {
      checkBtn.disabled = true;
      drawTimeline(true);
      resultEl.innerHTML = `
        <div class="win-banner">
          <h3>¡Cronología perfecta!</h3>
          <p style="font-size:0.86rem;">Polaroid "${level.polaroid.title}" guardada en tu álbum.</p>
        </div>
      `;
      return;
    }

    checkBtn.addEventListener('click', () => {
      const exactMatches = timelineOrder.filter((item, idx) => item.order === idx + 1).length;
      if (exactMatches === timelineOrder.length) {
        checkBtn.disabled = true;
        markLevelCompleted(level);
        drawTimeline(true);
        resultEl.innerHTML = `
          <div class="win-banner">
            <h3>¡Cronología perfecta!</h3>
            <p style="font-size:0.86rem;">Desbloqueaste la Polaroid "${level.polaroid.title}" en tu álbum.</p>
          </div>
        `;
        return;
      }

      lives--;
      renderLives();
      if (lives <= 0) {
        timelineOrder.sort((a, b) => a.order - b.order);
        checkBtn.disabled = true;
        retryBtn.style.display = 'inline-block';
        drawTimeline(true);
        resultEl.innerHTML = `
          <div class="win-banner" style="border-color: var(--accent); background: rgba(196,43,49,0.08);">
            <h3 style="color: var(--accent);">Sin cucharas</h3>
            <p style="font-size:0.86rem;">Este era el orden cronológico real. Reintentá para ganar la Polaroid.</p>
          </div>
        `;
      } else {
        showMessageToast(`Tenés ${exactMatches} de ${timelineOrder.length} en la posición exacta.`);
      }
    });

    retryBtn.addEventListener('click', () => initLevel());
    drawTimeline(false);
  }

  /* ==================== BÓVEDA FINAL ==================== */
  function getElapsedBreakdown(fromISO) {
    const start = new Date(fromISO);
    const now = new Date();
    const diffMs = Math.max(0, now - start);

    const totalDays = Math.floor(diffMs / 86400000);
    const hours = String(Math.floor((diffMs / 3600000) % 24)).padStart(2, '0');
    const minutes = String(Math.floor((diffMs / 60000) % 60)).padStart(2, '0');
    const seconds = String(Math.floor((diffMs / 1000) % 60)).padStart(2, '0');
    const approxYears = (totalDays / 365.2425).toFixed(1);

    return { totalDays, hours, minutes, seconds, approxYears };
  }

  function launchMicConfetti() {
    const colors = ['#2e8b57', '#2563eb', '#dc2626', '#eab308', '#f8fafc'];
    for (let i = 0; i < 65; i++) {
      const piece = document.createElement('div');
      piece.className = 'confetti-piece';
      piece.style.left = `${Math.random() * 100}vw`;
      piece.style.background = colors[i % colors.length];
      piece.style.animationDelay = `${Math.random() * 0.7}s`;
      piece.style.animationDuration = `${2.4 + Math.random() * 1.4}s`;
      document.body.appendChild(piece);
      setTimeout(() => piece.remove(), 4200);
    }
  }

  function downloadTicketPNG({ fanName, favEra, favSong }) {
    const canvas = document.createElement('canvas');
    canvas.width = 920;
    canvas.height = 400;
    const ctx = canvas.getContext('2d');

    // Fondo crema papel
    ctx.fillStyle = '#fbf6eb';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Borde exterior
    ctx.strokeStyle = '#d6ccb8';
    ctx.lineWidth = 4;
    ctx.strokeRect(2, 2, canvas.width - 4, canvas.height - 4);

    // 5 franjas de micrófonos a la izquierda
    const micColors = ['#2e8b57', '#2563eb', '#dc2626', '#eab308', '#e2e8f0'];
    const stripeH = canvas.height / 5;
    micColors.forEach((col, i) => {
      ctx.fillStyle = col;
      ctx.fillRect(0, i * stripeH, 28, stripeH + 1);
    });

    // Talón derecho
    ctx.fillStyle = '#f2ead8';
    ctx.fillRect(720, 0, 200, canvas.height);
    ctx.setLineDash([8, 8]);
    ctx.strokeStyle = '#c8bca6';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(720, 0);
    ctx.lineTo(720, canvas.height);
    ctx.stroke();
    ctx.setLineDash([]);

    // Textos principales
    ctx.fillStyle = '#6b6257';
    ctx.font = 'bold 16px monospace';
    ctx.fillText('ARCHIVO 1D // PASE CONMEMORATIVO · ALL ACCESS', 60, 62);

    ctx.fillStyle = '#1c1917';
    ctx.font = 'bold 46px sans-serif';
    ctx.fillText((fanName || 'Directioner').slice(0, 24), 60, 128);

    ctx.fillStyle = '#b8292f';
    ctx.font = 'bold 18px monospace';
    ctx.fillText('15 / 15 POLAROIDS COMPLETADAS', 60, 172);

    ctx.fillStyle = '#78716c';
    ctx.font = '14px monospace';
    ctx.fillText('ERA FAVORITA', 60, 238);
    ctx.fillText('CANCIÓN ETERNA', 380, 238);

    ctx.fillStyle = '#1c1917';
    ctx.font = 'bold 21px sans-serif';
    ctx.fillText((favEra || 'Todas').slice(0, 26), 60, 270);
    ctx.fillText((favSong || 'History').slice(0, 26), 380, 270);

    ctx.fillStyle = '#6b6257';
    ctx.font = '14px monospace';
    ctx.fillText('HORA CERO: 23/07/2010 · 20:22', 60, 345);

    // Talón
    ctx.fillStyle = '#44403c';
    ctx.font = 'bold 15px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('ADMIT ONE', 820, 145);
    ctx.fillStyle = '#b8292f';
    ctx.font = 'bold 26px monospace';
    ctx.fillText('23·07·10', 820, 195);
    ctx.fillStyle = '#44403c';
    ctx.font = '14px monospace';
    ctx.fillText('2010 — ∞', 820, 235);
    ctx.fillText('N° 18MESES', 820, 275);

    const link = document.createElement('a');
    link.download = `pase-1d-${(fanName || 'directioner').toLowerCase().replace(/[^a-z0-9]+/g, '-')}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  }

  function renderVaultScreen() {
    const total = getAllPolaroids().length;
    const current = state.unlockedPolaroids.length;

    if (!isVaultUnlocked()) {
      const pct = total ? Math.round((current / total) * 100) : 0;
      stageEl.innerHTML = `
        <div class="vault-locked">
          <span class="mono-tag">ACCESO RESTRINGIDO</span>
          <h3 style="margin: 8px 0;">Bóveda cerrada (${current}/${total} Polaroids)</h3>
          <p style="color: var(--ink-muted); font-size: 0.9rem; max-width: 480px; margin: 0 auto;">
            Completá los 15 desafíos de las 5 eras para abrir la cápsula del tiempo, encender los 5 micrófonos y generar tu pase conmemorativo.
          </p>
          <div class="vault-progress-bar">
            <div class="vault-progress-fill" style="width: ${pct}%;"></div>
          </div>
        </div>
      `;

      document.getElementById('btn-preview-vault').addEventListener('click', () => {
        window.ERAS_DATA.forEach((era) => {
          era.levels.forEach((lvl) => {
            if (!state.completedLevels.includes(lvl.key)) state.completedLevels.push(lvl.key);
            if (lvl.polaroid && !state.unlockedPolaroids.includes(lvl.polaroid.id)) {
              state.unlockedPolaroids.push(lvl.polaroid.id);
            }
          });
        });
        saveState();
        initScreen();
      });
      return;
    }

    const vault = window.VAULT_DATA;
    litMics = [];
    confettiTriggered = false;

    stageEl.innerHTML = `
      <div class="vault-wrap">
        <!-- 1. Contadores en tiempo real -->
        <section class="vault-block">
          <span class="mono-tag">RELOJ EN VIVO</span>
          <h3>El paso del tiempo desde el 20:22</h3>
          <p class="vault-sub">Calculado al segundo exacto en tu dispositivo.</p>
          <div class="counter-grid">
            <div class="counter-card">
              <span class="mono-tag">DESDE LA FORMACIÓN (23/07/2010 · 20:22)</span>
              <span id="counter-formation" class="counter-value">...</span>
              <small id="counter-formation-years" style="color: var(--ink-muted);"></small>
            </div>
            <div class="counter-card">
              <span class="mono-tag">DESDE SU ÚLTIMA PRESENTACIÓN ("18 MESES")</span>
              <span id="counter-hiatus" class="counter-value">...</span>
              <small id="counter-hiatus-years" style="color: var(--ink-muted);"></small>
            </div>
          </div>
        </section>

        <!-- 2. Los 5 Micrófonos -->
        <section class="vault-block">
          <span class="mono-tag">DETALLE DE GIRA</span>
          <h3>Encendé los 5 micrófonos</h3>
          <p class="vault-sub">Tocá cada cinta de color para ver su ficha. Cuando prendan los cinco, pasa algo.</p>
          <div id="mics-row" class="mics-row"></div>
          <div id="mic-panel" class="mic-panel">
            <span class="mono-tag">ESPERANDO SEÑAL...</span>
            <p style="font-size: 0.88rem; margin-top: 4px; color: var(--ink-muted);">
              Elegí uno de los micrófonos arriba.
            </p>
          </div>
          <div id="mic-all-lit" class="mic-all-lit" style="display: none;">
            <strong>★ 5/5 ENCENDIDOS:</strong> ${vault.allLitMessage}
          </div>
        </section>

        <!-- 3. Ticket Conmemorativo -->
        <section class="vault-block">
          <span class="mono-tag">RECUERDO DESCARGABLE</span>
          <h3>Tu Pase VIP de Directioner</h3>
          <p class="vault-sub">Personalizalo con tu nombre y descargalo en PNG.</p>
          <div class="ticket-builder">
            <div class="ticket-form">
              <label>
                TU NOMBRE
                <input id="t-name" class="text-input" type="text" placeholder="Ej: Sofi" maxlength="24" />
              </label>
              <label>
                ERA FAVORITA
                <select id="t-era" class="text-input">
                  ${window.ERAS_DATA.map((e) => `<option value="${e.shortName}">${e.name}</option>`).join('')}
                </select>
              </label>
              <label>
                CANCIÓN ETERNA
                <input id="t-song" class="text-input" type="text" placeholder="Ej: Walking in the Wind" maxlength="26" />
              </label>
              <button id="btn-download-ticket" class="btn-primary" type="button">Descargar Ticket PNG</button>
            </div>

            <div class="vip-ticket">
              <div class="ticket-stripes">
                <span style="background:#2e8b57;"></span>
                <span style="background:#2563eb;"></span>
                <span style="background:#dc2626;"></span>
                <span style="background:#eab308;"></span>
                <span style="background:#e2e8f0;"></span>
              </div>
              <div class="ticket-main">
                <div>
                  <div class="ticket-top-meta">ARCHIVO 1D // PASE CONMEMORATIVO · ALL ACCESS</div>
                  <div id="pv-name" class="ticket-fan-name">Directioner</div>
                </div>
                <div class="ticket-details">
                  <div><span>ERA FAVORITA</span><strong id="pv-era">1. Up All Night</strong></div>
                  <div><span>CANCIÓN ETERNA</span><strong id="pv-song">History</strong></div>
                </div>
                <div class="ticket-top-meta">15/15 POLAROIDS · HORA CERO: 23/07/2010 20:22</div>
              </div>
              <div class="ticket-stub">
                <span>ADMIT ONE</span>
                <strong>23·07·10</strong>
                <span>2010 — ∞</span>
                <span style="margin-top:6px;">N° 18MESES</span>
              </div>
            </div>
          </div>
        </section>

        <!-- 4. Carta final -->
        <section class="letter-card">
          <span class="mono-tag" style="color:#78716c;">${vault.letterTitle}</span>
          <p class="letter-body">${vault.letterText}</p>
        </section>
      </div>
    `;

    // Actualizar contadores cada segundo
    function tickCounters() {
      const f = getElapsedBreakdown(vault.formationISO);
      const h = getElapsedBreakdown(vault.lastPerformanceISO);

      const fEl = document.getElementById('counter-formation');
      const fyEl = document.getElementById('counter-formation-years');
      const hEl = document.getElementById('counter-hiatus');
      const hyEl = document.getElementById('counter-hiatus-years');
      if (!fEl || !hEl) return;

      fEl.textContent = `${f.totalDays.toLocaleString('es-AR')} días · ${f.hours}:${f.minutes}:${f.seconds}`;
      fyEl.textContent = `Aprox. ${f.approxYears} años desde The X Factor`;
      hEl.textContent = `${h.totalDays.toLocaleString('es-AR')} días · ${h.hours}:${h.minutes}:${h.seconds}`;
      hyEl.textContent = `Aprox. ${h.approxYears} años de los famosos "18 meses"`;
    }

    tickCounters();
    vaultTimer = setInterval(tickCounters, 1000);

    // Render Micrófonos
    const micsRowEl = document.getElementById('mics-row');
    const micPanelEl = document.getElementById('mic-panel');
    const micAllEl = document.getElementById('mic-all-lit');

    vault.mics.forEach((mic) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'mic-btn';
      btn.style.setProperty('--mic-color', mic.color);
      btn.innerHTML = `
        <span class="mic-tape ${mic.isIreland ? 'ireland' : ''}"></span>
        <span class="mic-name">${mic.name}</span>
        <span class="mono-tag">${mic.tapeLabel}</span>
      `;
      btn.addEventListener('click', () => {
        if (!litMics.includes(mic.id)) litMics.push(mic.id);
        btn.classList.add('lit');
        micPanelEl.style.borderLeftColor = mic.color;
        micPanelEl.innerHTML = `
          <span class="mono-tag" style="color:${mic.color};">${mic.name} · ${mic.tapeLabel}</span>
          <p style="font-size: 0.9rem; margin: 4px 0 6px;">${mic.detail}</p>
          <em style="font-family:'Space Mono', monospace; font-size:0.8rem; color: var(--ink-muted);">${mic.quote}</em>
        `;

        if (litMics.length === vault.mics.length) {
          micAllEl.style.display = 'block';
          if (!confettiTriggered) {
            confettiTriggered = true;
            launchMicConfetti();
          }
        }
      });
      micsRowEl.appendChild(btn);
    });

    // Ticket en vivo + descarga
    const tName = document.getElementById('t-name');
    const tEra = document.getElementById('t-era');
    const tSong = document.getElementById('t-song');
    const pvName = document.getElementById('pv-name');
    const pvEra = document.getElementById('pv-era');
    const pvSong = document.getElementById('pv-song');

    function syncTicketPreview() {
      pvName.textContent = tName.value.trim() || 'Directioner';
      pvEra.textContent = tEra.value;
      pvSong.textContent = tSong.value.trim() || 'History';
    }

    tName.addEventListener('input', syncTicketPreview);
    tEra.addEventListener('change', syncTicketPreview);
    tSong.addEventListener('input', syncTicketPreview);

    document.getElementById('btn-download-ticket').addEventListener('click', () => {
      downloadTicketPNG({
        fanName: tName.value.trim() || 'Directioner',
        favEra: tEra.value,
        favSong: tSong.value.trim() || 'History'
      });
    });
  }

  /* ==================== ÁLBUM POLAROID ==================== */
  function renderAlbum() {
    const all = getAllPolaroids();
    albumGridEl.innerHTML = '';

    all.forEach((pol) => {
      const unlocked = state.unlockedPolaroids.includes(pol.id);
      const slot = document.createElement('div');
      slot.className = 'polaroid-slot';

      if (!unlocked) {
        slot.innerHTML = `
          <div class="polaroid-locked">
            <strong>BLOQUEADA</strong>
            <p style="margin-top:8px;">Superá "${pol.levelTitle}" en ${pol.eraName} para revelar esta Polaroid.</p>
          </div>
        `;
      } else {
        slot.innerHTML = `
          <div class="polaroid-card">
            <div class="polaroid-face polaroid-front">
              <div class="polaroid-photo">
                ${createImageWithFallback(pol.image, pol.title)}
              </div>
              <div class="polaroid-label">${pol.title}</div>
            </div>
            <div class="polaroid-face polaroid-back">
              <div>
                <h4>${pol.title}</h4>
                <div class="meta">${pol.date}<br/>${pol.location}</div>
              </div>
              <p class="lore">${pol.lore}</p>
              <span class="mono-tag">Clic para girar ↺</span>
            </div>
          </div>
        `;
        slot.addEventListener('click', () => slot.classList.toggle('flipped'));
      }

      albumGridEl.appendChild(slot);
    });
  }

  function shuffleArray(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  btnOpenAlbum.addEventListener('click', () => {
    renderAlbum();
    albumModalEl.classList.remove('hidden');
  });

  btnCloseAlbum.addEventListener('click', () => albumModalEl.classList.add('hidden'));
  albumModalEl.addEventListener('click', (e) => {
    if (e.target === albumModalEl) albumModalEl.classList.add('hidden');
  });

  btnReset.addEventListener('click', () => {
    if (!confirm('¿Borrar todas las Polaroids y niveles completados?')) return;
    localStorage.removeItem(STORAGE_KEY);
    state = loadState();
    initScreen();
  });

  initScreen();
})();