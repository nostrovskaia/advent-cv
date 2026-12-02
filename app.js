/* global ym */
window.initAdventApp = function () {
  const lang = window.CURRENT_LANG || 'ru';
  const UI_TEXT = (typeof UI_DICTIONARY !== 'undefined' && UI_DICTIONARY[lang])
    ? UI_DICTIONARY[lang]
    : (typeof UI_DICTIONARY !== 'undefined' ? UI_DICTIONARY.ru : {});

    // Геометрический снегопад на фоне
    (function initSnow() {
      const snowContainer = document.getElementById('snow-canvas');
      if (!snowContainer) return;
      const count = 24;
      const fragment = document.createDocumentFragment();
      for (let i = 0; i < count; i++) {
        const flake = document.createElement('div');
        flake.className = 'snowflake';
        const size = (i % 3 === 0) ? 7 : 5;
        const left = (i * 4.3 + (i % 5) * 2) % 100;
        const duration = 13 + (i % 7) * 2.4;
        const delay = -(i * 1.4);
        const isGold = i % 4 === 0;

        flake.style.left = left + '%';
        flake.style.width = size + 'px';
        flake.style.height = size + 'px';
        flake.style.animationDuration = duration + 's';
        flake.style.animationDelay = delay + 's';
        flake.style.backgroundColor = isGold ? '#DFBE74' : '#FAF7F0';
        flake.style.transform = i % 2 === 0 ? 'rotate(45deg)' : 'none';
        if (i % 2 !== 0) flake.style.borderRadius = '50%';

        fragment.appendChild(flake);
      }
      snowContainer.appendChild(fragment);
    })();

    if (typeof ADVENT_DATA === 'undefined' || !ADVENT_DATA.days) {
      document.body.innerHTML = `<div style="padding:40px;font-family:monospace;color:#FAF7F0;">${UI_TEXT.loadError || 'Ошибка загрузки: убедитесь, что файл <b>content.js</b> лежит в одной папке с <b>index.html</b>.'}</div>`;
      return;
    }

    const settings = ADVENT_DATA.settings || {};
    const profile = ADVENT_DATA.profile || {};
    const days = Array.isArray(ADVENT_DATA.days) ? ADVENT_DATA.days : [];

    const STORAGE_OPENED_KEY = 'advent_portfolio_opened_v1';
    const STORAGE_MODE_KEY = 'advent_portfolio_unlock_all_v1';

    const storage = {
      get(key) {
        try { return localStorage.getItem(key); } catch (e) { return null; }
      },
      set(key, val) {
        try { localStorage.setItem(key, val); } catch (e) {}
      },
      remove(key) {
        try { localStorage.removeItem(key); } catch (e) {}
      }
    };

    function sanitizeUrl(rawUrl) {
      if (!rawUrl || typeof rawUrl !== 'string') return '';
      const trimmed = rawUrl.trim();
      if (/^(https?:\/\/|mailto:|tel:|\/|\.\/)/i.test(trimmed)) {
        return trimmed;
      }
      return '';
    }

    const savedMode = storage.get(STORAGE_MODE_KEY);
    let isUnlockAllMode = savedMode !== null
      ? savedMode === 'true'
      : Boolean(settings.unlockAllByDefault);

    let openedDays = [];
    try {
      const parsed = JSON.parse(storage.get(STORAGE_OPENED_KEY) || '[]');
      if (Array.isArray(parsed)) openedDays = parsed;
    } catch (e) {
      openedDays = [];
    }

    const safeName = profile.name || 'Портфолио';
    document.title = `${safeName} — Advent Portfolio`;
    document.getElementById('ui-badge').textContent = settings.badge || '';
    document.getElementById('ui-name').textContent = safeName;
    document.getElementById('ui-role').textContent = profile.role || '';
    document.getElementById('ui-bio').textContent = profile.bio || '';
    document.getElementById('ui-footer-note').textContent = [safeName, profile.footerNote].filter(Boolean).join(' · ');

    // Подстановка текстов интерфейса из i18n.js и настройка кнопки языка
    const skillsLabelEl = document.getElementById('ui-skills-label');
    if (skillsLabelEl && UI_TEXT.skillsLabel) {
      skillsLabelEl.textContent = UI_TEXT.skillsLabel;
    }

    const resetBtnEl = document.getElementById('reset-progress-btn');
    if (resetBtnEl) {
      resetBtnEl.textContent = UI_TEXT.resetBtn;
      resetBtnEl.title = UI_TEXT.resetTitle || '';
    }

    const modeBtnEl = document.getElementById('mode-toggle-btn');
    if (modeBtnEl && UI_TEXT.modeTitle) {
      modeBtnEl.title = UI_TEXT.modeTitle;
    }

    const langBtn = document.getElementById('lang-toggle-btn');
    if (langBtn) {
      langBtn.textContent = UI_TEXT.langBtnLabel || '🌐 RU / EN';
      langBtn.addEventListener('click', () => {
        const url = new URL(window.location.href);
        if (lang === 'en') {
          url.searchParams.delete('lang');
        } else {
          url.searchParams.set('lang', 'en');
        }
        window.location.href = url.toString();
      });
    }
    
    const skillsContainer = document.getElementById('ui-skills');
    (profile.skills || []).forEach(skill => {
      const span = document.createElement('span');
      span.className = 'skill-tag';
      span.textContent = skill;
      skillsContainer.appendChild(span);
    });

    const contactsContainer = document.getElementById('ui-contacts');
    (profile.contacts || []).forEach(contact => {
      const safeHref = sanitizeUrl(contact.url);
      if (!safeHref) return;
      const a = document.createElement('a');
      a.className = 'contact-link';
      a.href = safeHref;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.textContent = contact.label || safeHref;
      contactsContainer.appendChild(a);
    });

    // Осветленная новогодняя геометрия в духе конструктивизма
    function getGeometricPatternSVG(day) {
      const patterns = [
        // 0: Конструктивистская ель
        `<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <rect width="100" height="100" fill="#21453D"/>
          <polygon points="50,12 82,56 18,56" fill="#2F6F56"/>
          <polygon points="50,38 88,88 12,88" fill="#FAF7F0"/>
          <circle cx="50" cy="12" r="5" fill="#DFBE74"/>
        </svg>`,
        // 1: Рождественская полярная звезда
        `<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <rect width="100" height="100" fill="#1A3832"/>
          <polygon points="50,8 61,39 92,50 61,61 50,92 39,61 8,50 39,39" fill="#DFBE74"/>
          <circle cx="50" cy="50" r="11" fill="#C84644"/>
        </svg>`,
        // 2: Елочный шар на золотой нити
        `<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <rect width="100" height="100" fill="#FAF7F0"/>
          <line x1="50" y1="0" x2="50" y2="30" stroke="#17332D" stroke-width="2.5"/>
          <circle cx="50" cy="60" r="30" fill="#C84644"/>
          <path d="M20,60 A30,30 0 0,1 80,60 Z" fill="#DFBE74"/>
        </svg>`,
        // 3: Геометрический снежный кристалл
        `<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <rect width="100" height="100" fill="#2A634C"/>
          <line x1="15" y1="15" x2="85" y2="85" stroke="#FAF7F0" stroke-width="3"/>
          <line x1="85" y1="15" x2="15" y2="85" stroke="#FAF7F0" stroke-width="3"/>
          <line x1="50" y1="8" x2="50" y2="92" stroke="#DFBE74" stroke-width="3"/>
          <line x1="8" y1="50" x2="92" y2="50" stroke="#DFBE74" stroke-width="3"/>
          <circle cx="50" cy="50" r="10" fill="#17332D"/>
        </svg>`,
        // 4: Зимние арки и золотое солнце
        `<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <rect width="100" height="100" fill="#21453D"/>
          <path d="M0,100 A50,50 0 0,1 100,100 Z" fill="#FAF7F0"/>
          <path d="M25,100 A25,25 0 0,1 75,100 Z" fill="#C84644"/>
          <circle cx="76" cy="24" r="10" fill="#DFBE74"/>
        </svg>`,
        // 5: Подарочная лента и диагональ
        `<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <rect width="100" height="100" fill="#C84644"/>
          <polygon points="0,0 100,100 0,100" fill="#1A3832"/>
          <rect x="62" y="0" width="12" height="100" fill="#DFBE74"/>
        </svg>`
      ];

      if (day === 31) {
        return `<svg viewBox="0 0 200 100" preserveAspectRatio="none" aria-hidden="true">
          <rect width="200" height="100" fill="#1A3832"/>
          <polygon points="45,12 76,88 14,88" fill="#2F6F56"/>
          <circle cx="45" cy="14" r="6" fill="#DFBE74"/>
          <polygon points="135,10 145,38 173,48 145,58 135,86 125,58 97,48 125,38" fill="#DFBE74"/>
          <circle cx="135" cy="48" r="9" fill="#C84644"/>
        </svg>`;
      }

      return patterns[(day * 7 + Math.floor(day / 3)) % patterns.length];
    }

    const targetMonth = Number(settings.targetMonth) || 12;

    function isDayUnlockedByDate(dayNumber) {
      if (isUnlockAllMode) return true;
      const now = new Date();
      const currentMonth = now.getMonth() + 1;
      const currentDay = now.getDate();
      return currentMonth === targetMonth && dayNumber <= currentDay;
    }

    let toastTimer = null;
    const toastEl = document.getElementById('toast');
    function showToast(message) {
      toastEl.textContent = message;
      toastEl.classList.add('show');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2600);
    }

    function updateToolbar() {
      document.getElementById('ui-progress').textContent = UI_TEXT.progress(openedDays.length, days.length);
      document.getElementById('mode-toggle-btn').textContent = isUnlockAllMode ? UI_TEXT.modeAll : UI_TEXT.modeDate;
      document.getElementById('ui-hint').textContent = isUnlockAllMode ? UI_TEXT.hintAll(days.length) : UI_TEXT.hintDate;
    }

    const grid = document.getElementById('advent-grid');
    const tileElements = [];

    function buildGrid() {
      const fragment = document.createDocumentFragment();

      days.forEach(item => {
        const dayNum = Number(item.day);
        const dayLabel = String(dayNum).padStart(2, '0');

        const tile = document.createElement('div');
        tile.className = 'tile';
        tile.dataset.day = dayNum;
        tile.setAttribute('role', 'button');
        tile.setAttribute('tabindex', '0');

        const cover = document.createElement('div');
        cover.className = 'tile-cover';
        cover.innerHTML = getGeometricPatternSVG(dayNum);

        const numSpan = document.createElement('span');
        numSpan.className = 'tile-number';
        numSpan.textContent = dayLabel;
        cover.appendChild(numSpan);

        const preview = document.createElement('div');
        preview.className = 'tile-opened-preview';

        const previewTop = document.createElement('div');
        previewTop.className = 'preview-top';

        const topNum = document.createElement('span');
        topNum.textContent = `#${dayLabel}`;

        const topTag = document.createElement('span');
        topTag.className = 'preview-tag';
        topTag.textContent = item.tag || '';

        previewTop.appendChild(topNum);
        previewTop.appendChild(topTag);

        const previewTitle = document.createElement('div');
        previewTitle.className = 'preview-title';
        previewTitle.textContent = item.title || '';

        const previewMore = document.createElement('div');
        previewMore.className = 'preview-more';
        previewMore.textContent = UI_TEXT.readMore;

        preview.appendChild(previewTop);
        preview.appendChild(previewTitle);
        preview.appendChild(previewMore);

        tile.appendChild(cover);
        tile.appendChild(preview);

        const handleActivate = () => {
          if (!isDayUnlockedByDate(dayNum)) {
            const displayMonth = String(Number(settings.targetMonth) || (new Date().getMonth() + 1)).padStart(2, '0');
            const dateStr = `${dayLabel}.${displayMonth}`;
            showToast(UI_TEXT.lockedToast(dayNum, dateStr));
            return;
          }
          if (typeof ym === 'function') {
            ym(window.YM_ID, 'reachGoal', 'open_day', { day: dayNum });
          }

          if (!openedDays.includes(dayNum)) {
            openedDays.push(dayNum);
            storage.set(STORAGE_OPENED_KEY, JSON.stringify(openedDays));
            tile.classList.add('is-open');
            updateToolbar();
          }

          openModal(item);
        };

        tile.addEventListener('click', handleActivate);
        tile.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleActivate();
          }
        });

        tileElements.push({ tile, dayNum });
        fragment.appendChild(tile);
      });

      grid.appendChild(fragment);
      syncTileStates();
    }

    function syncTileStates() {
      tileElements.forEach(({ tile, dayNum }) => {
        const unlocked = isDayUnlockedByDate(dayNum);
        const isOpened = openedDays.includes(dayNum);
        tile.classList.toggle('locked', !unlocked);
        tile.classList.toggle('is-open', isOpened);
      });
      updateToolbar();
    }

    const modalBackdrop = document.getElementById('modal-backdrop');
    const modalClose = document.getElementById('modal-close');

    function openModal(item) {
      const dayLabel = String(item.day).padStart(2, '0');
      const metaParts = [`${UI_TEXT.dayPrefix} ${dayLabel}`];
      if (item.tag) metaParts.push(item.tag);

      document.getElementById('modal-meta').textContent = metaParts.join(' // ');
      document.getElementById('modal-title').textContent = item.title || '';
      document.getElementById('modal-text').textContent = item.text || '';

      const linkEl = document.getElementById('modal-link');
      const safeLink = sanitizeUrl(item.linkUrl);
      if (item.linkText && safeLink) {
        linkEl.textContent = item.linkText;
        linkEl.href = safeLink;
        linkEl.style.display = 'inline-block';
      } else {
        linkEl.style.display = 'none';
      }

      modalBackdrop.classList.add('active');
      modalClose.focus();
    }

    function closeModal() {
      modalBackdrop.classList.remove('active');
    }

    modalClose.addEventListener('click', closeModal);
    modalBackdrop.addEventListener('click', (e) => {
      if (e.target === modalBackdrop) closeModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modalBackdrop.classList.contains('active')) {
        closeModal();
      }
    });

    // 1. Кнопка переключения режима (По датам / Открыты все)
    document.getElementById('mode-toggle-btn').addEventListener('click', () => {
      isUnlockAllMode = !isUnlockAllMode;
      storage.set(STORAGE_MODE_KEY, String(isUnlockAllMode));
      syncTileStates();
      showToast(isUnlockAllMode ? UI_TEXT.modeSwitchAll : UI_TEXT.modeSwitchDate);
    });

    // 2. Кнопка сброса прогресса
    document.getElementById('reset-progress-btn').addEventListener('click', () => {
      openedDays = [];
      storage.remove(STORAGE_OPENED_KEY);
      syncTileStates();
      showToast(UI_TEXT.resetToast);
    });

    buildGrid();
};
