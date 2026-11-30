/*
 * Mi bienestar, día a día — primera versión.
 * Aplicación de una sola página, sin dependencias. Los datos se guardan en
 * localStorage, solo en el navegador de la persona usuaria.
 */
(function () {
  'use strict';

  const { HABITS, MOMENTS, ACTIVITY_TYPES, SLEEP_LABELS, RECIPES, QUOTES } = window.BIENESTAR_CONTENT;
  const RECIPE_BY_ID = Object.fromEntries(RECIPES.map((r) => [r.id, r]));
  const STORAGE_KEY = 'mi-bienestar-dia-a-dia:v1';
  const MEALS = [{ id: 'comida', label: 'Comida' }, { id: 'cena', label: 'Cena' }];
  const DAY_NAMES = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];
  const DAY_INITIALS = ['L', 'M', 'X', 'J', 'V', 'S', 'D'];
  const NAV = [
    { id: 'inicio', label: 'Bienestar', icon: 'home' },
    { id: 'alimentacion', label: 'Alimentación', icon: 'bowl' },
    { id: 'suplementos', label: 'Suplementos', icon: 'pill' },
    { id: 'movimiento', label: 'Movimiento', icon: 'activity' },
    { id: 'diario', label: 'Diario', icon: 'book' }
  ];

  /* ------------------------------------------------------------------ */
  /* Iconos (trazos propios, estilo lineal)                              */
  /* ------------------------------------------------------------------ */
  const ICONS = {
    home: '<path d="M4 10.5 12 4l8 6.5V19a1 1 0 0 1-1 1h-4.5v-5.5h-5V20H5a1 1 0 0 1-1-1z"/>',
    bowl: '<path d="M3 11h18a9 9 0 0 1-18 0z"/><path d="M9 7.5c0-1.3.9-1.7.9-3M13 7.5c0-1.3.9-1.7.9-3"/>',
    pill: '<rect x="2.5" y="8.5" width="19" height="7" rx="3.5" transform="rotate(-45 12 12)"/><path d="m9.5 9.5 5 5"/>',
    activity: '<polyline points="3 12 7 12 10 5 14 19 17 12 21 12"/>',
    book: '<path d="M5 5.5A2.5 2.5 0 0 1 7.5 3H19v15H7.5A2.5 2.5 0 0 0 5 20.5z"/><path d="M5 20.5A2.5 2.5 0 0 1 7.5 18H19v3H7.5"/>',
    drop: '<path d="M12 3.5c3 3.6 6 7.2 6 10.5a6 6 0 0 1-12 0c0-3.3 3-6.9 6-10.5z"/>',
    leaf: '<path d="M5 19c0-8 5-13 14-14-1 9-6 14-14 14z"/><path d="m5 19 7-7"/>',
    sprout: '<path d="M12 20v-8"/><path d="M12 12c0-4-3-6-7-6 0 4 3 6 7 6z"/><path d="M12 14c0-4 3-7 7-7 0 4-3 7-7 7z"/>',
    heart: '<path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.2a4.3 4.3 0 0 1 7.5 2.6C19.5 15.4 12 20 12 20z"/>',
    heartFill: '<path fill="currentColor" d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.2a4.3 4.3 0 0 1 7.5 2.6C19.5 15.4 12 20 12 20z"/>',
    moon: '<path d="M19.5 14.5A7.5 7.5 0 1 1 9.5 4.5a6 6 0 0 0 10 10z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M4.6 4.6 6 6M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4"/>',
    sunrise: '<path d="M5.5 17a6.5 6.5 0 0 1 13 0"/><path d="M3 20h18M12 4v4M5.3 9.3l1.4 1.4M18.7 9.3l-1.4 1.4"/>',
    fish: '<path d="M2.5 7.5 6 12l-3.5 4.5"/><path d="M6 12c3-4.3 6.5-6 9.5-6 3 0 5 2.7 6 6-1 3.3-3 6-6 6-3 0-6.5-1.7-9.5-6z"/>',
    check: '<polyline points="5 12.5 10 17 19 7.5"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    chevL: '<polyline points="15 5 8 12 15 19"/>',
    chevR: '<polyline points="9 5 16 12 9 19"/>',
    trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
    edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><polyline points="12 7.5 12 12 15 14"/>',
    info: '<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5M12 8h.01"/>',
    sparkle: '<path d="M12 3c.6 4.4 2.6 6.4 7 7-4.4.6-6.4 2.6-7 7-.6-4.4-2.6-6.4-7-7 4.4-.6 6.4-2.6 7-7z"/>',
    download: '<path d="M12 4v11M7 10.5l5 5 5-5M5 20h14"/>',
    users: '<circle cx="12" cy="8.5" r="3.8"/><path d="M4.5 20a7.5 7.5 0 0 1 15 0"/>'
  };

  function icon(name, cls = '') {
    return `<svg class="ic ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ''}</svg>`;
  }

  /* ------------------------------------------------------------------ */
  /* Utilidades                                                          */
  /* ------------------------------------------------------------------ */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  const pad = (n) => String(n).padStart(2, '0');
  const clamp = (n, min, max) => Math.min(max, Math.max(min, n));
  const fmtNum = (n) => (Math.round(n * 10) / 10).toLocaleString('es-ES');

  const dateKey = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const parseKey = (k) => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d); };
  const todayKey = () => dateKey(new Date());
  const addDays = (d, n) => { const x = new Date(d.getFullYear(), d.getMonth(), d.getDate()); x.setDate(x.getDate() + n); return x; };
  const startOfWeek = (d) => addDays(d, -((d.getDay() + 6) % 7));
  const weekDays = (d) => Array.from({ length: 7 }, (_, i) => addDays(startOfWeek(d), i));
  const fmtLong = (k) => parseKey(k).toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' });
  const fmtDayMonth = (k) => parseKey(k).toLocaleDateString('es-ES', { day: 'numeric', month: 'long' });
  const fmtShort = (d) => d.toLocaleDateString('es-ES', { day: 'numeric', month: 'short' }).replace('.', '');
  const fmtRange = (a, b) => `${fmtShort(a)} – ${fmtShort(b)}`;
  const relativeDay = (k) => {
    const today = todayKey();
    if (k === today) return 'Hoy';
    if (k === dateKey(addDays(new Date(), -1))) return 'Ayer';
    return cap(fmtLong(k));
  };

  function greeting() {
    const h = new Date().getHours();
    if (h >= 6 && h < 14) return 'Buenos días';
    if (h >= 14 && h < 21) return 'Buenas tardes';
    return 'Buenas noches';
  }

  function currentMoment() {
    const h = new Date().getHours();
    if (h >= 5 && h < 12) return 'manana';
    if (h >= 12 && h < 17) return 'mediodia';
    return 'noche';
  }

  function quoteOfDay(k = todayKey()) {
    const d = parseKey(k);
    const dayNumber = Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000);
    return QUOTES[dayNumber % QUOTES.length];
  }

  /* ------------------------------------------------------------------ */
  /* Estado y almacenamiento                                             */
  /* ------------------------------------------------------------------ */
  function defaults() {
    return {
      version: 1,
      profile: null, // { name, since }
      habits: {}, // 'AAAA-MM-DD' -> { idHábito: true }
      weeklyTargets: { hidratacion: 7, alimentacion: 5, movimiento: 4, autocuidado: 3, descanso: 5 },
      intentions: {}, // lunes de la semana -> texto
      menus: {}, // lunes de la semana -> { índiceDía: { comida: {recipeId|text}, cena: {...} } }
      favorites: [], // ids de recetas
      supplements: [], // { id, name, dose, moments: [], times: {}, notes }
      supplementLog: {}, // fecha -> { 'idProducto|momento': true }
      activities: [], // { id, date, type, minutes, note }
      sleep: {}, // fecha -> { hours, quality, note }
      journal: {} // fecha -> { gratitude: ['', '', ''], achievements: [{ id, text }] }
    };
  }

  function load() {
    const base = defaults();
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return base;
      const data = JSON.parse(raw);
      if (!data || typeof data !== 'object') return base;
      return { ...base, ...data, weeklyTargets: { ...base.weeklyTargets, ...(data.weeklyTargets || {}) } };
    } catch (e) {
      return base;
    }
  }

  let state = load();
  let saveWarned = false;

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      if (!saveWarned) toast('No se han podido guardar los datos en este navegador.');
      saveWarned = true;
    }
  }

  let saveTimer = null;
  function saveSoon() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(save, 350);
  }

  /** Aplica un cambio y ofrece deshacerlo desde el aviso inferior. */
  function withUndo(message, mutate) {
    const snapshot = JSON.stringify(state);
    mutate();
    save();
    render();
    refreshSheet();
    toast(message, {
      label: 'Deshacer',
      run() {
        state = JSON.parse(snapshot);
        save();
        render();
        refreshSheet();
      }
    });
  }

  /* Estado de la interfaz (no se guarda) */
  const ui = {
    view: 'inicio',
    habitDate: todayKey(),
    foodTab: 'menu',
    recipeFilter: 'todas',
    menuWeekOffset: 0,
    moveTab: 'movimiento',
    journalDate: todayKey(),
    ringFrom: 0,
    sheetCtx: null,
    resetArmed: false
  };

  /* ------------------------------------------------------------------ */
  /* Ayudas de datos                                                     */
  /* ------------------------------------------------------------------ */
  const countHabits = (k) => HABITS.filter((h) => state.habits[k]?.[h.id]).length;

  function setHabit(k, id, value) {
    const rec = state.habits[k] || (state.habits[k] = {});
    if (value) rec[id] = true; else delete rec[id];
    if (!Object.keys(rec).length) delete state.habits[k];
  }

  function menuWeekKey() {
    return dateKey(addDays(startOfWeek(new Date()), ui.menuWeekOffset * 7));
  }

  function getSlot(wk, day, meal) {
    return state.menus[wk]?.[day]?.[meal] || null;
  }

  function setSlot(wk, day, meal, value) {
    const week = state.menus[wk] || (state.menus[wk] = {});
    const d = week[day] || (week[day] = {});
    if (value) d[meal] = value; else delete d[meal];
    if (!Object.keys(d).length) delete week[day];
    if (!Object.keys(week).length) delete state.menus[wk];
  }

  const slotLabel = (v) => (v?.recipeId ? RECIPE_BY_ID[v.recipeId]?.name || 'Receta' : v?.text || '');

  function journalEntry(k) {
    return state.journal[k] || { gratitude: ['', '', ''], achievements: [] };
  }

  function ensureJournal(k) {
    if (!state.journal[k]) state.journal[k] = { gratitude: ['', '', ''], achievements: [] };
    return state.journal[k];
  }

  function journalHasContent(e) {
    return e && (e.gratitude.some((g) => g.trim()) || e.achievements.length > 0);
  }

  /* ------------------------------------------------------------------ */
  /* Componentes                                                         */
  /* ------------------------------------------------------------------ */
  function segmented(action, current, options) {
    return `<div class="segmented" role="tablist">${options.map(([id, label]) =>
      `<button role="tab" class="seg ${current === id ? 'active' : ''}" aria-selected="${current === id}" data-action="${action}" data-tab="${id}">${label}</button>`
    ).join('')}</div>`;
  }

  function ring(pct) {
    const r = 42;
    const c = 2 * Math.PI * r;
    return `<div class="ring" role="img" aria-label="${Math.round(pct * 100)} % completado">
      <svg viewBox="0 0 100 100">
        <circle class="ring-bg" cx="50" cy="50" r="${r}"/>
        <circle class="ring-fg" cx="50" cy="50" r="${r}" stroke-dasharray="${c.toFixed(2)}"
          stroke-dashoffset="${(c * (1 - ui.ringFrom)).toFixed(2)}" data-to="${(c * (1 - pct)).toFixed(2)}"/>
      </svg>
      <span class="ring-label">${Math.round(pct * 100)}<small>%</small></span>
    </div>`;
  }

  function emptyState(iconName, title, text, actionHtml = '') {
    return `<div class="empty">
      <span class="empty-icon">${icon(iconName)}</span>
      <p class="empty-title">${title}</p>
      <p class="muted">${text}</p>
      ${actionHtml}
    </div>`;
  }

  function pageHeader(title, lead) {
    return `<section class="hero compact"><h1 class="title">${title}</h1><p class="lead">${lead}</p></section>`;
  }

  /* ------------------------------------------------------------------ */
  /* Pantalla de bienvenida                                              */
  /* ------------------------------------------------------------------ */
  function renderWelcome() {
    $('#app').innerHTML = `
      <div class="welcome">
        <div class="welcome-art" aria-hidden="true">
          <span class="blob b1"></span><span class="blob b2"></span><span class="blob b3"></span>
          <span class="welcome-leaf">${icon('leaf')}</span>
        </div>
        <p class="eyebrow">Te damos la bienvenida</p>
        <h1 class="welcome-title">Mi bienestar,<br><em>día a día</em></h1>
        <p class="lead">Un espacio sereno para cuidar tus hábitos, tu alimentación, tu descanso y tus pequeños logros.</p>
        <form class="welcome-form" data-form="welcome" autocomplete="on">
          <label class="field">
            <span>¿Cómo te llamas?</span>
            <input name="name" required maxlength="40" autocomplete="given-name" placeholder="Tu nombre">
          </label>
          <button class="btn primary block" type="submit">Empezar</button>
        </form>
        <p class="fine">Tus datos se guardan solo en este dispositivo.</p>
      </div>`;
  }

  /* ------------------------------------------------------------------ */
  /* 1 · Mi bienestar                                                    */
  /* ------------------------------------------------------------------ */
  function encouragement(count, isToday) {
    if (!isToday) return 'Estás consultando un día anterior. Puedes completar lo que hiciste.';
    if (count === 0) return 'Empieza por el hábito que te resulte más sencillo hoy.';
    if (count < 3) return 'Buen comienzo. Cada gesto cuenta.';
    if (count < HABITS.length) return 'Vas muy bien. Sigue a tu ritmo.';
    return 'Has completado tus cinco hábitos. Date un momento para celebrarlo.';
  }

  function viewInicio() {
    const today = todayKey();
    const sel = ui.habitDate;
    const isToday = sel === today;
    const done = state.habits[sel] || {};
    const count = countHabits(sel);
    const days = weekDays(parseKey(sel));
    const wk = dateKey(days[0]);
    const isCurrentWeek = wk === dateKey(startOfWeek(new Date()));
    const weekCount = (id) => days.filter((d) => state.habits[dateKey(d)]?.[id]).length;

    return `
      <section class="hero">
        <p class="eyebrow">${esc(cap(fmtLong(today)))}</p>
        <h1 class="title">${greeting()}, <em>${esc(state.profile.name)}</em></h1>
        <p class="lead">${encouragement(count, isToday)}</p>
      </section>

      <section class="card progress-card">
        ${ring(count / HABITS.length)}
        <div class="progress-text">
          <h2 class="card-title">${isToday ? 'Tu progreso de hoy' : `Progreso del ${esc(fmtDayMonth(sel))}`}</h2>
          <p class="muted">${count} de ${HABITS.length} hábitos completados</p>
          ${isToday ? '' : `<button class="link-btn" data-action="select-date" data-date="${today}">Volver a hoy</button>`}
        </div>
      </section>

      <section class="week" aria-label="Días de la semana">
        <div class="week-head">
          <button class="icon-btn" data-action="habit-week" data-dir="-1" aria-label="Semana anterior">${icon('chevL')}</button>
          <span class="week-range">${fmtRange(days[0], days[6])}</span>
          <button class="icon-btn" data-action="habit-week" data-dir="1" aria-label="Semana siguiente" ${isCurrentWeek ? 'disabled' : ''}>${icon('chevR')}</button>
        </div>
        <div class="week-strip">
          ${days.map((d, i) => {
            const k = dateKey(d);
            const n = countHabits(k);
            return `<button class="day ${k === sel ? 'selected' : ''} ${k === today ? 'today' : ''}" data-action="select-date" data-date="${k}"
              ${k > today ? 'disabled' : ''} aria-label="${esc(fmtLong(k))}: ${n} de 5 hábitos">
              <span class="day-name">${DAY_INITIALS[i]}</span>
              <span class="day-num">${d.getDate()}</span>
              <span class="day-meter"><span style="width:${(n / HABITS.length) * 100}%"></span></span>
            </button>`;
          }).join('')}
        </div>
      </section>

      <section>
        <h2 class="section-title">${isToday ? 'Hábitos de hoy' : `Hábitos del ${esc(fmtDayMonth(sel))}`}</h2>
        <ul class="habit-list">
          ${HABITS.map((h) => `
            <li>
              <button class="habit ${done[h.id] ? 'done' : ''}" data-action="toggle-habit" data-id="${h.id}" aria-pressed="${!!done[h.id]}">
                <span class="habit-icon tone-${h.tone}">${icon(h.icon)}</span>
                <span class="habit-text"><strong>${h.name}</strong><small>${h.hint}</small></span>
                <span class="check">${icon('check')}</span>
              </button>
            </li>`).join('')}
        </ul>
      </section>

      <section>
        <h2 class="section-title">Objetivos semanales</h2>
        <p class="muted small section-sub">Elige cuántos días por semana quieres dedicar a cada hábito.</p>
        <div class="card goals">
          ${HABITS.map((h) => {
            const target = state.weeklyTargets[h.id];
            const n = weekCount(h.id);
            const met = n >= target;
            return `
              <div class="goal">
                <div class="goal-head">
                  <span class="goal-name">${h.name}</span>
                  <div class="stepper" aria-label="Meta semanal de ${h.name}">
                    <button data-action="target" data-id="${h.id}" data-delta="-1" aria-label="Reducir meta" ${target <= 1 ? 'disabled' : ''}>−</button>
                    <span>${target} ${target === 1 ? 'día' : 'días'}</span>
                    <button data-action="target" data-id="${h.id}" data-delta="1" aria-label="Aumentar meta" ${target >= 7 ? 'disabled' : ''}>+</button>
                  </div>
                </div>
                <div class="bar ${met ? 'met' : ''}"><span style="width:${Math.min(100, (n / target) * 100)}%"></span></div>
                <p class="goal-foot">${met ? `${icon('check')} Objetivo cumplido · ${n} de ${target}` : `${n} de ${target} días esta semana`}</p>
              </div>`;
          }).join('')}
        </div>
        <label class="field intention">
          <span>Mi intención para esta semana</span>
          <textarea data-input="intention" data-week="${wk}" rows="2" maxlength="200" placeholder="Ej.: Salir a caminar después de comer">${esc(state.intentions[wk] || '')}</textarea>
        </label>
      </section>`;
  }

  /* ------------------------------------------------------------------ */
  /* 2 · Alimentación y recetas                                          */
  /* ------------------------------------------------------------------ */
  function viewAlimentacion() {
    return `
      ${pageHeader('Alimentación y recetas', 'Planifica tus comidas y cenas de la semana con calma.')}
      ${segmented('food-tab', ui.foodTab, [['menu', 'Menú semanal'], ['recetas', 'Recetas']])}
      ${ui.foodTab === 'menu' ? menuPanel() : recipesPanel()}`;
  }

  function menuPanel() {
    const wk = menuWeekKey();
    const monday = parseKey(wk);
    const today = todayKey();
    const weekLabel = ui.menuWeekOffset === 0 ? 'Esta semana' : ui.menuWeekOffset === 1 ? 'Próxima semana' : ui.menuWeekOffset === -1 ? 'Semana pasada' : '';
    const filled = Object.values(state.menus[wk] || {}).reduce((n, d) => n + Object.keys(d).length, 0);

    return `
      <div class="week-head menu-week">
        <button class="icon-btn" data-action="menu-week" data-dir="-1" aria-label="Semana anterior">${icon('chevL')}</button>
        <div class="week-title">
          <strong>${fmtRange(monday, addDays(monday, 6))}</strong>
          ${weekLabel ? `<small>${weekLabel}</small>` : ''}
        </div>
        <button class="icon-btn" data-action="menu-week" data-dir="1" aria-label="Semana siguiente">${icon('chevR')}</button>
      </div>
      <p class="muted small center">${filled} de 14 comidas planificadas</p>

      <div class="menu-days">
        ${DAY_NAMES.map((name, i) => {
          const d = addDays(monday, i);
          const isToday = dateKey(d) === today;
          return `
            <article class="card day-card ${isToday ? 'is-today' : ''}">
              <header>
                <h3>${name}</h3>
                <span class="muted small">${fmtShort(d)}${isToday ? ' · hoy' : ''}</span>
              </header>
              ${MEALS.map((m) => {
                const v = getSlot(wk, i, m.id);
                return `
                  <button class="slot ${v ? 'filled' : ''}" data-action="menu-slot" data-day="${i}" data-meal="${m.id}">
                    <span class="slot-label">${m.label}</span>
                    <span class="slot-value">${v ? esc(slotLabel(v)) : 'Añadir'}</span>
                    ${icon(v ? 'chevR' : 'plus')}
                  </button>`;
              }).join('')}
            </article>`;
        }).join('')}
      </div>

      <div class="actions-row">
        <button class="btn soft" data-action="menu-fill">${icon('sparkle')} Rellenar huecos con ideas</button>
        <button class="btn ghost" data-action="menu-copy-prev">Copiar semana anterior</button>
        ${filled ? '<button class="btn ghost danger-text" data-action="menu-clear">Vaciar semana</button>' : ''}
      </div>`;
  }

  function recipeCard(r) {
    const fav = state.favorites.includes(r.id);
    return `
      <article class="recipe-card">
        <button class="recipe-open" data-action="open-recipe" data-id="${r.id}">
          <span class="recipe-tile tone-${r.tone}">${icon(r.icon)}</span>
          <span class="recipe-info">
            <strong>${esc(r.name)}</strong>
            <small>${esc(r.kind)} · ${esc(r.time)}</small>
          </span>
        </button>
        <button class="fav-btn ${fav ? 'on' : ''}" data-action="toggle-fav" data-id="${r.id}" aria-pressed="${fav}"
          aria-label="${fav ? 'Quitar de favoritas' : 'Guardar en favoritas'}">${icon(fav ? 'heartFill' : 'heart')}</button>
      </article>`;
  }

  function recipesPanel() {
    const favCount = state.favorites.length;
    const list = ui.recipeFilter === 'favoritas' ? RECIPES.filter((r) => state.favorites.includes(r.id)) : RECIPES;
    return `
      <div class="chips">
        <button class="chip ${ui.recipeFilter === 'todas' ? 'active' : ''}" data-action="recipe-filter" data-filter="todas">Todas (${RECIPES.length})</button>
        <button class="chip ${ui.recipeFilter === 'favoritas' ? 'active' : ''}" data-action="recipe-filter" data-filter="favoritas">${icon('heart')} Favoritas (${favCount})</button>
      </div>
      ${list.length
        ? `<div class="recipe-list">${list.map(recipeCard).join('')}</div>`
        : emptyState('heart', 'Aún no tienes favoritas', 'Pulsa el corazón de una receta para guardarla aquí.')}
      <p class="fine">Recetas de inspiración mediterránea. Adapta ingredientes y cantidades a tus gustos y necesidades.</p>`;
  }

  function recipeSheet(id) {
    return () => {
      const r = RECIPE_BY_ID[id];
      const fav = state.favorites.includes(r.id);
      return `
        <div class="recipe-hero tone-${r.tone}">${icon(r.icon)}</div>
        <p class="eyebrow">${esc(r.kind)}</p>
        <h2 class="sheet-title">${esc(r.name)}</h2>
        <div class="meta-row">
          <span>${icon('clock')} ${esc(r.time)}</span>
          <span>${icon('users')} ${r.servings} ${r.servings === 1 ? 'ración' : 'raciones'}</span>
        </div>
        <div class="actions-row tight">
          <button class="btn ${fav ? 'soft-rose' : 'ghost'}" data-action="toggle-fav" data-id="${r.id}" aria-pressed="${fav}">
            ${icon(fav ? 'heartFill' : 'heart')} ${fav ? 'En favoritas' : 'Guardar en favoritas'}
          </button>
          <button class="btn soft" data-action="recipe-to-menu" data-id="${r.id}">${icon('plus')} Añadir al menú</button>
        </div>
        <h3 class="sub-title">Ingredientes</h3>
        <ul class="ingredients">${r.ingredients.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>
        <h3 class="sub-title">Preparación</h3>
        <ol class="steps">${r.steps.map((s) => `<li>${esc(s)}</li>`).join('')}</ol>`;
    };
  }

  function recipeToMenuSheet(id) {
    return () => {
      const r = RECIPE_BY_ID[id];
      const todayIdx = (new Date().getDay() + 6) % 7;
      const defaultMeal = r.meals.includes('cena') && !r.meals.includes('comida') ? 'cena' : 'comida';
      return `
        <p class="eyebrow">Añadir al menú</p>
        <h2 class="sheet-title">${esc(r.name)}</h2>
        <form class="form" data-form="recipe-to-menu">
          <input type="hidden" name="id" value="${r.id}">
          <label class="field"><span>Semana</span>
            <select name="week">
              <option value="0">Esta semana</option>
              <option value="1">Próxima semana</option>
            </select>
          </label>
          <label class="field"><span>Día</span>
            <select name="day">${DAY_NAMES.map((d, i) => `<option value="${i}" ${i === todayIdx ? 'selected' : ''}>${d}</option>`).join('')}</select>
          </label>
          <fieldset class="field"><legend>Momento</legend>
            <div class="radio-pills">
              ${MEALS.map((m) => `<label class="pill-option"><input type="radio" name="meal" value="${m.id}" ${m.id === defaultMeal ? 'checked' : ''}><span>${m.label}</span></label>`).join('')}
            </div>
          </fieldset>
          <div class="form-actions">
            <button type="button" class="btn ghost" data-action="open-recipe" data-id="${r.id}">Volver</button>
            <button type="submit" class="btn primary">Añadir</button>
          </div>
        </form>`;
    };
  }

  function slotSheet() {
    const { wk, day, meal } = ui.sheetCtx;
    const v = getSlot(wk, day, meal);
    const recipe = v?.recipeId ? RECIPE_BY_ID[v.recipeId] : null;
    const mealLabel = MEALS.find((m) => m.id === meal).label;
    const sorted = RECIPES.slice().sort((a, b) =>
      (state.favorites.includes(b.id) - state.favorites.includes(a.id)) || (b.meals.includes(meal) - a.meals.includes(meal)));
    return `
      <p class="eyebrow">${DAY_NAMES[day]} · ${fmtShort(addDays(parseKey(wk), day))}</p>
      <h2 class="sheet-title">${mealLabel}</h2>
      ${v ? `
        <div class="current card">
          <span class="muted small">Planificado</span>
          <strong>${esc(slotLabel(v))}</strong>
          <div class="actions-row tight">
            ${recipe ? `<button class="btn soft sm" data-action="open-recipe" data-id="${recipe.id}">Ver receta</button>` : ''}
            <button class="btn ghost sm danger-text" data-action="slot-clear">${icon('trash')} Quitar</button>
          </div>
        </div>` : ''}
      <h3 class="sub-title">Elige una receta</h3>
      <div class="pick-list">
        ${sorted.map((r) => `
          <button class="pick ${v?.recipeId === r.id ? 'selected' : ''}" data-action="slot-pick" data-id="${r.id}">
            <span class="recipe-tile sm tone-${r.tone}">${icon(r.icon)}</span>
            <span class="pick-text">${esc(r.name)}<small>${esc(r.kind)}</small></span>
            ${state.favorites.includes(r.id) ? `<span class="pick-fav">${icon('heartFill')}</span>` : ''}
          </button>`).join('')}
      </div>
      <h3 class="sub-title">O escribe tu propia idea</h3>
      <form class="inline-form" data-form="slot-text">
        <input name="text" maxlength="80" required placeholder="Ej.: Crema de verduras y tortilla" value="${v?.text ? esc(v.text) : ''}">
        <button type="submit" class="btn primary">Guardar</button>
      </form>`;
  }

  function fillMenu() {
    const wk = menuWeekKey();
    const shuffle = (arr) => arr.map((x) => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
    const pools = {};
    const idx = {};
    MEALS.forEach((m) => { pools[m.id] = shuffle(RECIPES.filter((r) => r.meals.includes(m.id))); idx[m.id] = 0; });
    let added = 0;
    for (let day = 0; day < 7; day++) {
      MEALS.forEach((m) => {
        if (getSlot(wk, day, m.id)) return;
        const other = getSlot(wk, day, m.id === 'comida' ? 'cena' : 'comida');
        const pool = pools[m.id];
        let pick = pool[idx[m.id]++ % pool.length];
        if (other?.recipeId === pick.id) pick = pool[idx[m.id]++ % pool.length];
        setSlot(wk, day, m.id, { recipeId: pick.id });
        added++;
      });
    }
    return added;
  }

  /* ------------------------------------------------------------------ */
  /* 3 · Mi suplementación                                               */
  /* ------------------------------------------------------------------ */
  function viewSuplementos() {
    const supps = state.supplements;
    const today = todayKey();
    const log = state.supplementLog[today] || {};
    const now = currentMoment();
    const total = supps.reduce((n, s) => n + s.moments.length, 0);
    const taken = supps.reduce((n, s) => n + s.moments.filter((m) => log[`${s.id}|${m}`]).length, 0);

    const notice = `<div class="notice">${icon('info')}<p>Esta sección solo te ayuda a recordar lo que tú anotes. No recomienda productos ni pautas: ante cualquier duda, consulta con un profesional sanitario.</p></div>`;

    if (!supps.length) {
      return `
        ${pageHeader('Mi suplementación', 'Organiza los productos y las pautas que decidas anotar.')}
        ${notice}
        ${emptyState('pill', 'Todavía no has añadido productos', 'Añade un producto con su pauta y sus horarios para ver aquí tus recordatorios de mañana, mediodía y noche.',
          `<button class="btn primary" data-action="supp-add">${icon('plus')} Añadir producto</button>`)}`;
    }

    return `
      ${pageHeader('Mi suplementación', 'Organiza los productos y las pautas que decidas anotar.')}
      ${notice}

      <section>
        <div class="section-row">
          <h2 class="section-title">Hoy</h2>
          <span class="pill-count">${taken} de ${total} tomas</span>
        </div>
        <div class="moments">
          ${MOMENTS.map((m) => {
            const items = supps.filter((s) => s.moments.includes(m.id))
              .sort((a, b) => (a.times?.[m.id] || '99').localeCompare(b.times?.[m.id] || '99'));
            const allDone = items.length && items.every((s) => log[`${s.id}|${m.id}`]);
            return `
              <article class="card moment ${now === m.id ? 'now' : ''} ${allDone ? 'complete' : ''}">
                <header>
                  <span class="moment-icon">${icon(m.icon)}</span>
                  <div><h3>${m.label}</h3><small class="muted">${m.range}</small></div>
                  ${now === m.id ? '<span class="badge">Ahora</span>' : allDone ? `<span class="badge soft">${icon('check')} Listo</span>` : ''}
                </header>
                ${items.length ? items.map((s) => {
                  const done = !!log[`${s.id}|${m.id}`];
                  const time = s.times?.[m.id];
                  const detail = [time, s.dose].filter(Boolean).join(' · ');
                  return `
                    <button class="take ${done ? 'done' : ''}" data-action="supp-toggle" data-id="${s.id}" data-moment="${m.id}" aria-pressed="${done}">
                      <span class="check">${icon('check')}</span>
                      <span class="take-text"><strong>${esc(s.name)}</strong>${detail ? `<small>${esc(detail)}</small>` : ''}</span>
                      <span class="take-state">${done ? 'Hecho' : 'Marcar'}</span>
                    </button>`;
                }).join('') : '<p class="muted small none">Nada programado</p>'}
              </article>`;
          }).join('')}
        </div>
      </section>

      <section>
        <div class="section-row">
          <h2 class="section-title">Mis productos</h2>
          <button class="btn soft sm" data-action="supp-add">${icon('plus')} Añadir</button>
        </div>
        <div class="product-list">
          ${supps.map((s) => `
            <article class="card product">
              <div class="product-main">
                <strong>${esc(s.name)}</strong>
                ${s.dose ? `<p class="muted small">${esc(s.dose)}</p>` : ''}
                <div class="tags">
                  ${MOMENTS.filter((m) => s.moments.includes(m.id)).map((m) =>
                    `<span class="tag">${m.label}${s.times?.[m.id] ? ` · ${esc(s.times[m.id])}` : ''}</span>`).join('')}
                </div>
                ${s.notes ? `<p class="small note">${esc(s.notes)}</p>` : ''}
              </div>
              <div class="product-actions">
                <button class="icon-btn" data-action="supp-edit" data-id="${s.id}" aria-label="Editar ${esc(s.name)}">${icon('edit')}</button>
                <button class="icon-btn" data-action="supp-delete" data-id="${s.id}" aria-label="Eliminar ${esc(s.name)}">${icon('trash')}</button>
              </div>
            </article>`).join('')}
        </div>
      </section>`;
  }

  function supplementSheet(id) {
    return () => {
      const s = state.supplements.find((x) => x.id === id) || { name: '', dose: '', moments: [], times: {}, notes: '' };
      return `
        <p class="eyebrow">${id ? 'Editar producto' : 'Nuevo producto'}</p>
        <h2 class="sheet-title">${id ? esc(s.name) : 'Añadir producto'}</h2>
        <form class="form" data-form="supplement" novalidate>
          <input type="hidden" name="id" value="${id || ''}">
          <label class="field"><span>Nombre del producto</span>
            <input name="name" required maxlength="60" value="${esc(s.name)}" placeholder="Tal como aparece en el envase">
          </label>
          <label class="field"><span>Pauta <em class="opt">(la que tú indiques)</em></span>
            <input name="dose" maxlength="120" value="${esc(s.dose)}" placeholder="Ej.: cantidad y forma de tomarlo">
          </label>
          <fieldset class="field"><legend>¿En qué momentos?</legend>
            <div class="moment-options">
              ${MOMENTS.map((m) => `
                <div class="moment-option">
                  <label class="check-pill">
                    <input type="checkbox" name="moment" value="${m.id}" ${s.moments.includes(m.id) ? 'checked' : ''}>
                    <span>${icon(m.icon)} ${m.label}</span>
                  </label>
                  <input type="time" name="time-${m.id}" value="${esc(s.times?.[m.id] || '')}" aria-label="Hora de ${m.label} (opcional)">
                </div>`).join('')}
            </div>
            <small class="muted">La hora es opcional.</small>
          </fieldset>
          <label class="field"><span>Notas <em class="opt">(opcional)</em></span>
            <textarea name="notes" rows="2" maxlength="200" placeholder="Ej.: con el desayuno">${esc(s.notes)}</textarea>
          </label>
          <p class="form-error" hidden></p>
          <div class="form-actions">
            <button type="button" class="btn ghost" data-action="close-sheet">Cancelar</button>
            <button type="submit" class="btn primary">Guardar</button>
          </div>
        </form>`;
    };
  }

  /* ------------------------------------------------------------------ */
  /* 4 · Movimiento y descanso                                           */
  /* ------------------------------------------------------------------ */
  function viewMovimiento() {
    return `
      ${pageHeader('Movimiento y descanso', 'Registra cómo te mueves y cómo descansas, sin presión.')}
      ${segmented('move-tab', ui.moveTab, [['movimiento', 'Movimiento'], ['descanso', 'Descanso']])}
      ${ui.moveTab === 'movimiento' ? movementPanel() : restPanel()}`;
  }

  function movementPanel() {
    const today = todayKey();
    const weekKeys = weekDays(new Date()).map(dateKey);
    const weekActs = state.activities.filter((a) => weekKeys.includes(a.date));
    const minutes = weekActs.reduce((n, a) => n + a.minutes, 0);
    const activeDays = new Set(weekActs.map((a) => a.date)).size;
    const history = state.activities.slice().sort((a, b) => b.date.localeCompare(a.date) || b.created - a.created).slice(0, 30);

    const groups = [];
    history.forEach((a) => {
      const last = groups[groups.length - 1];
      if (last && last.date === a.date) last.items.push(a); else groups.push({ date: a.date, items: [a] });
    });

    return `
      <section class="stats">
        <div class="stat"><strong>${minutes}</strong><span>minutos esta semana</span></div>
        <div class="stat"><strong>${weekActs.length}</strong><span>${weekActs.length === 1 ? 'sesión' : 'sesiones'}</span></div>
        <div class="stat"><strong>${activeDays}</strong><span>${activeDays === 1 ? 'día activo' : 'días activos'}</span></div>
      </section>

      <section class="card">
        <h2 class="card-title">Registrar actividad</h2>
        <form class="form" data-form="activity">
          <div class="grid-2">
            <label class="field"><span>Actividad</span>
              <select name="type">${ACTIVITY_TYPES.map((t) => `<option>${t}</option>`).join('')}</select>
            </label>
            <label class="field"><span>Duración (min)</span>
              <input name="minutes" type="number" inputmode="numeric" min="1" max="600" required placeholder="30">
            </label>
          </div>
          <label class="field"><span>Fecha</span>
            <input name="date" type="date" value="${today}" max="${today}" required>
          </label>
          <label class="field"><span>Nota <em class="opt">(opcional)</em></span>
            <input name="note" maxlength="100" placeholder="Ej.: Paseo por el parque con música">
          </label>
          <button type="submit" class="btn primary block">Guardar actividad</button>
        </form>
      </section>

      <section>
        <h2 class="section-title">Historial</h2>
        ${groups.length ? groups.map((g) => `
          <div class="history-group">
            <p class="history-date">${esc(relativeDay(g.date))}</p>
            ${g.items.map((a) => `
              <div class="history-item">
                <span class="hi-icon tone-rose">${icon('activity')}</span>
                <div class="hi-text"><strong>${esc(a.type)} · ${a.minutes} min</strong>${a.note ? `<small>${esc(a.note)}</small>` : ''}</div>
                <button class="icon-btn" data-action="activity-delete" data-id="${a.id}" aria-label="Eliminar actividad">${icon('trash')}</button>
              </div>`).join('')}
          </div>`).join('')
        : emptyState('activity', 'Sin actividades todavía', 'Cualquier movimiento cuenta: un paseo, estirar o bailar en casa.')}
      </section>`;
  }

  function restPanel() {
    const today = todayKey();
    const last7 = Array.from({ length: 7 }, (_, i) => dateKey(addDays(new Date(), i - 6)));
    const recent = last7.map((k) => state.sleep[k]).filter(Boolean);
    const avgHours = recent.length ? recent.reduce((n, s) => n + s.hours, 0) / recent.length : null;
    const avgQuality = recent.length ? Math.round(recent.reduce((n, s) => n + s.quality, 0) / recent.length) : null;
    const existing = state.sleep[today];
    const history = Object.keys(state.sleep).sort().reverse().slice(0, 21);
    const maxH = 10;

    return `
      <section class="card">
        <h2 class="card-title">Últimos 7 días</h2>
        <div class="sleep-summary">
          <div><strong>${avgHours !== null ? fmtNum(avgHours) + ' h' : '—'}</strong><span class="muted small">media de sueño</span></div>
          <div><strong>${avgQuality ? SLEEP_LABELS[avgQuality] : '—'}</strong><span class="muted small">valoración media</span></div>
        </div>
        <div class="sleep-chart" role="img" aria-label="Horas de sueño de los últimos 7 días">
          ${last7.map((k) => {
            const s = state.sleep[k];
            const d = parseKey(k);
            return `<div class="sc-col">
              <span class="sc-val">${s ? fmtNum(s.hours) : ''}</span>
              <span class="sc-bar ${s ? 'q' + s.quality : 'empty'}" style="height:${s ? clamp(s.hours / maxH, 0.06, 1) * 100 : 6}%"></span>
              <span class="sc-day">${DAY_INITIALS[(d.getDay() + 6) % 7]}</span>
            </div>`;
          }).join('')}
        </div>
      </section>

      <section class="card">
        <h2 class="card-title">Registrar descanso</h2>
        <form class="form" data-form="sleep" novalidate>
          <div class="grid-2">
            <label class="field"><span>Fecha <em class="opt">(al despertar)</em></span>
              <input name="date" type="date" value="${today}" max="${today}" required data-input="sleep-date">
            </label>
            <label class="field"><span>Horas de sueño</span>
              <input name="hours" type="number" inputmode="decimal" min="0" max="16" step="0.5" required placeholder="7,5" value="${existing ? existing.hours : ''}">
            </label>
          </div>
          <fieldset class="field"><legend>¿Cómo valoras tu descanso?</legend>
            <input type="hidden" name="quality" value="${existing ? existing.quality : ''}">
            <div class="quality">
              ${[1, 2, 3, 4, 5].map((q) => `
                <button type="button" class="q-btn ${existing?.quality === q ? 'active' : ''}" data-action="quality" data-value="${q}" aria-pressed="${existing?.quality === q}">
                  <span class="q-dots">${'<i></i>'.repeat(q)}</span>
                  <small>${SLEEP_LABELS[q]}</small>
                </button>`).join('')}
            </div>
          </fieldset>
          <label class="field"><span>Nota <em class="opt">(opcional)</em></span>
            <input name="note" maxlength="100" value="${esc(existing?.note || '')}" placeholder="Ej.: Me desperté una vez, pero descansé bien">
          </label>
          <p class="form-error" hidden></p>
          <button type="submit" class="btn primary block">Guardar descanso</button>
        </form>
      </section>

      <section>
        <h2 class="section-title">Historial</h2>
        ${history.length ? history.map((k) => {
          const s = state.sleep[k];
          return `
            <div class="history-item">
              <span class="hi-icon tone-sage">${icon('moon')}</span>
              <div class="hi-text">
                <strong>${esc(relativeDay(k))} · ${fmtNum(s.hours)} h</strong>
                <small>${SLEEP_LABELS[s.quality]}${s.note ? ' · ' + esc(s.note) : ''}</small>
              </div>
              <button class="icon-btn" data-action="sleep-delete" data-date="${k}" aria-label="Eliminar registro">${icon('trash')}</button>
            </div>`;
        }).join('') : emptyState('moon', 'Sin registros de descanso', 'Anota cada mañana cuántas horas has dormido y cómo te sientes.')}
      </section>
      <p class="fine">Esta valoración es personal y orientativa; no sustituye la opinión de un profesional.</p>`;
  }

  /* ------------------------------------------------------------------ */
  /* 5 · Mi diario                                                       */
  /* ------------------------------------------------------------------ */
  function viewDiario() {
    const today = todayKey();
    const k = ui.journalDate;
    const e = journalEntry(k);
    const isToday = k === today;
    const past = Object.keys(state.journal)
      .filter((d) => d !== k && journalHasContent(state.journal[d]))
      .sort().reverse().slice(0, 30);

    return `
      ${pageHeader('Mi diario', 'Un rincón para agradecer y celebrar lo que sale bien.')}

      <section class="quote-card">
        <span class="quote-icon">${icon('sparkle')}</span>
        <p class="eyebrow">Frase del día</p>
        <blockquote>${esc(quoteOfDay(k))}</blockquote>
      </section>

      <div class="week-head date-nav">
        <button class="icon-btn" data-action="journal-date" data-dir="-1" aria-label="Día anterior">${icon('chevL')}</button>
        <div class="week-title">
          <strong>${esc(relativeDay(k))}</strong>
          ${isToday ? `<small>${esc(fmtDayMonth(k))}</small>` : '<button class="link-btn" data-action="journal-goto" data-date="' + today + '">Ir a hoy</button>'}
        </div>
        <button class="icon-btn" data-action="journal-date" data-dir="1" aria-label="Día siguiente" ${isToday ? 'disabled' : ''}>${icon('chevR')}</button>
      </div>

      <section class="card">
        <h2 class="card-title">${icon('heart')} Diario de gratitud</h2>
        <p class="muted small">Tres cosas, grandes o pequeñas, por las que dar las gracias.</p>
        <div class="gratitude">
          ${[0, 1, 2].map((i) => `
            <label class="g-line"><span class="g-num">${i + 1}</span>
              <input data-input="gratitude" data-index="${i}" maxlength="140" value="${esc(e.gratitude[i] || '')}"
                placeholder="${['Hoy agradezco…', 'También agradezco…', 'Y me quedo con…'][i]}">
            </label>`).join('')}
        </div>
        <p class="saved-hint muted small" aria-live="polite">Se guarda automáticamente</p>
      </section>

      <section class="card">
        <h2 class="card-title">${icon('sparkle')} Pequeños logros</h2>
        ${e.achievements.length ? `<ul class="achievements">${e.achievements.map((a) => `
          <li><span class="a-dot">${icon('check')}</span><span class="a-text">${esc(a.text)}</span>
          <button class="icon-btn sm" data-action="achievement-delete" data-id="${a.id}" aria-label="Eliminar logro">${icon('x')}</button></li>`).join('')}</ul>`
        : '<p class="muted small">Todavía no hay logros anotados para este día.</p>'}
        <form class="inline-form" data-form="achievement">
          <input name="text" maxlength="120" required placeholder="Ej.: He salido a caminar aunque llovía">
          <button type="submit" class="btn primary" aria-label="Añadir logro">${icon('plus')}</button>
        </form>
      </section>

      <section>
        <h2 class="section-title">Días anteriores</h2>
        ${past.length ? `<div class="past-list">${past.map((d) => {
          const pe = state.journal[d];
          const first = pe.gratitude.find((g) => g.trim()) || pe.achievements[0]?.text || '';
          const nAch = pe.achievements.length;
          return `<button class="past" data-action="journal-goto" data-date="${d}">
            <span class="past-date">${esc(relativeDay(d))}</span>
            <span class="past-snippet">${esc(first)}</span>
            ${nAch ? `<span class="tag">${nAch} ${nAch === 1 ? 'logro' : 'logros'}</span>` : ''}
          </button>`;
        }).join('')}</div>` : '<p class="muted small">Cuando escribas en otros días, los verás aquí.</p>'}
      </section>`;
  }

  /* ------------------------------------------------------------------ */
  /* Perfil                                                              */
  /* ------------------------------------------------------------------ */
  function profileSheet() {
    const habitDays = Object.keys(state.habits).length;
    const journalDays = Object.values(state.journal).filter(journalHasContent).length;
    const since = state.profile?.since;
    return `
      <div class="profile-head">
        <span class="avatar lg">${esc((state.profile?.name || '?').charAt(0).toUpperCase())}</span>
        <div>
          <h2 class="sheet-title">Mi perfil</h2>
          ${since ? `<p class="muted small">Contigo desde el ${esc(fmtDayMonth(since))}</p>` : ''}
        </div>
      </div>
      <form class="inline-form" data-form="profile">
        <input name="name" required maxlength="40" value="${esc(state.profile?.name || '')}" aria-label="Tu nombre">
        <button type="submit" class="btn primary">Guardar</button>
      </form>
      <div class="stats compact">
        <div class="stat"><strong>${habitDays}</strong><span>días con hábitos</span></div>
        <div class="stat"><strong>${journalDays}</strong><span>días de diario</span></div>
        <div class="stat"><strong>${state.activities.length}</strong><span>actividades</span></div>
      </div>
      <div class="stack">
        <button class="btn ghost block" data-action="export-data">${icon('download')} Descargar copia de mis datos</button>
        <button class="btn ghost block danger-text" data-action="reset-data">${ui.resetArmed ? 'Pulsa de nuevo para borrarlo todo' : 'Borrar todos mis datos'}</button>
      </div>
      <p class="fine">Tus datos se guardan únicamente en este navegador. «Mi bienestar, día a día» es una herramienta de organización personal: no ofrece diagnósticos, tratamientos ni recomendaciones médicas, y no sustituye el consejo de profesionales sanitarios.</p>`;
  }

  /* ------------------------------------------------------------------ */
  /* Renderizado y navegación                                            */
  /* ------------------------------------------------------------------ */
  const VIEWS = {
    inicio: viewInicio,
    alimentacion: viewAlimentacion,
    suplementos: viewSuplementos,
    movimiento: viewMovimiento,
    diario: viewDiario
  };

  function renderShell() {
    $('#app').innerHTML = `
      <header class="topbar">
        <a class="brand" href="#inicio"><span class="brand-mark">${icon('leaf')}</span><span>Mi bienestar</span></a>
        <button class="avatar" data-action="open-profile" aria-label="Mi perfil"></button>
      </header>
      <main id="view" class="view" tabindex="-1"></main>
      <nav class="tabbar" aria-label="Secciones">
        ${NAV.map((n) => `<a href="#${n.id}" class="tab" data-tab="${n.id}">${icon(n.icon)}<span>${n.label}</span></a>`).join('')}
      </nav>`;
  }

  function render() {
    if (!state.profile) {
      renderWelcome();
      return;
    }
    if (!$('#view')) renderShell();
    $('.topbar .avatar').textContent = state.profile.name.charAt(0).toUpperCase();
    $('#view').innerHTML = (VIEWS[ui.view] || viewInicio)();
    $$('.tab').forEach((t) => {
      const active = t.dataset.tab === ui.view;
      t.classList.toggle('active', active);
      if (active) t.setAttribute('aria-current', 'page'); else t.removeAttribute('aria-current');
    });
    animateRing();
  }

  function animateRing() {
    const fg = $('.ring-fg');
    if (!fg) return;
    fg.getBoundingClientRect();
    requestAnimationFrame(() => { fg.style.strokeDashoffset = fg.dataset.to; });
    ui.ringFrom = countHabits(ui.habitDate) / HABITS.length;
  }

  function routeFromHash() {
    const h = location.hash.replace('#', '');
    ui.view = VIEWS[h] ? h : 'inicio';
  }

  /* Hoja inferior (modal) */
  let sheetRenderer = null;
  let lastFocus = null;

  function openSheet(renderFn) {
    const wasOpen = !!sheetRenderer;
    sheetRenderer = renderFn;
    if (wasOpen) {
      refreshSheet();
      $('.sheet').scrollTop = 0;
      return;
    }
    lastFocus = document.activeElement;
    $('#sheet-root').innerHTML = `
      <div class="sheet-backdrop" data-action="close-sheet"></div>
      <div class="sheet" role="dialog" aria-modal="true" tabindex="-1">
        <div class="sheet-handle" aria-hidden="true"></div>
        <button class="icon-btn sheet-close" data-action="close-sheet" aria-label="Cerrar">${icon('x')}</button>
        <div class="sheet-body">${sheetRenderer()}</div>
      </div>`;
    document.body.classList.add('sheet-open');
    $('.sheet').focus();
  }

  function refreshSheet() {
    if (sheetRenderer && $('.sheet-body')) $('.sheet-body').innerHTML = sheetRenderer();
  }

  function closeSheet() {
    if (!sheetRenderer) return;
    sheetRenderer = null;
    ui.sheetCtx = null;
    ui.resetArmed = false;
    $('#sheet-root').innerHTML = '';
    document.body.classList.remove('sheet-open');
    if (lastFocus && document.contains(lastFocus)) lastFocus.focus();
  }

  /* Avisos */
  let toastTimer = null;
  let toastAction = null;

  function toast(message, action) {
    const root = $('#toast-root');
    root.innerHTML = `<div class="toast" role="status"><span>${esc(message)}</span>${action ? `<button class="toast-btn" data-action="toast-action">${esc(action.label)}</button>` : ''}</div>`;
    toastAction = action ? action.run : null;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { root.innerHTML = ''; toastAction = null; }, action ? 6000 : 2800);
  }

  function hideToast() {
    clearTimeout(toastTimer);
    $('#toast-root').innerHTML = '';
    toastAction = null;
  }

  /** Ofrece marcar el hábito relacionado tras registrar algo. */
  function offerHabit(message, date, habitId) {
    if (state.habits[date]?.[habitId]) { toast(message); return; }
    const h = HABITS.find((x) => x.id === habitId);
    toast(message, {
      label: `Marcar «${h.name}»`,
      run() {
        setHabit(date, habitId, true);
        save();
        render();
        toast(`«${h.name}» marcado como hecho`);
      }
    });
  }

  /* ------------------------------------------------------------------ */
  /* Acciones                                                            */
  /* ------------------------------------------------------------------ */
  const ACTIONS = {
    'open-profile'() { openSheet(profileSheet); },
    'close-sheet'() { closeSheet(); },
    'toast-action'() { const run = toastAction; hideToast(); if (run) run(); },

    'toggle-habit'(el) {
      const id = el.dataset.id;
      const k = ui.habitDate;
      const was = !!state.habits[k]?.[id];
      setHabit(k, id, !was);
      save();
      render();
      if (!was && countHabits(k) === HABITS.length) toast('¡Cinco de cinco! Bien hecho.');
    },
    'select-date'(el) { ui.habitDate = el.dataset.date; render(); },
    'habit-week'(el) {
      const next = dateKey(addDays(parseKey(ui.habitDate), Number(el.dataset.dir) * 7));
      ui.habitDate = next > todayKey() ? todayKey() : next;
      render();
    },
    target(el) {
      const id = el.dataset.id;
      state.weeklyTargets[id] = clamp(state.weeklyTargets[id] + Number(el.dataset.delta), 1, 7);
      save();
      render();
    },

    'food-tab'(el) { ui.foodTab = el.dataset.tab; render(); },
    'recipe-filter'(el) { ui.recipeFilter = el.dataset.filter; render(); },
    'menu-week'(el) { ui.menuWeekOffset += Number(el.dataset.dir); render(); },
    'menu-slot'(el) {
      ui.sheetCtx = { wk: menuWeekKey(), day: Number(el.dataset.day), meal: el.dataset.meal };
      openSheet(slotSheet);
    },
    'slot-pick'(el) {
      const { wk, day, meal } = ui.sheetCtx;
      setSlot(wk, day, meal, { recipeId: el.dataset.id });
      save();
      closeSheet();
      render();
      toast('Añadido al menú');
    },
    'slot-clear'() {
      const { wk, day, meal } = ui.sheetCtx;
      closeSheet();
      withUndo('Comida quitada del menú', () => setSlot(wk, day, meal, null));
    },
    'menu-fill'() {
      const snapshot = JSON.stringify(state);
      const added = fillMenu();
      if (!added) { toast('Tu semana ya está completa'); return; }
      save();
      render();
      toast(`${added} ${added === 1 ? 'idea añadida' : 'ideas añadidas'} al menú`, {
        label: 'Deshacer', run() { state = JSON.parse(snapshot); save(); render(); }
      });
    },
    'menu-copy-prev'() {
      const wk = menuWeekKey();
      const prev = dateKey(addDays(parseKey(wk), -7));
      if (!state.menus[prev]) { toast('La semana anterior está vacía'); return; }
      withUndo('Menú copiado de la semana anterior', () => {
        state.menus[wk] = JSON.parse(JSON.stringify(state.menus[prev]));
      });
    },
    'menu-clear'() {
      const wk = menuWeekKey();
      withUndo('Semana vaciada', () => { delete state.menus[wk]; });
    },
    'open-recipe'(el) { openSheet(recipeSheet(el.dataset.id)); },
    'toggle-fav'(el) {
      const id = el.dataset.id;
      const isFav = state.favorites.includes(id);
      state.favorites = isFav ? state.favorites.filter((x) => x !== id) : [...state.favorites, id];
      save();
      render();
      refreshSheet();
      toast(isFav ? 'Quitada de favoritas' : 'Guardada en favoritas');
    },
    'recipe-to-menu'(el) { openSheet(recipeToMenuSheet(el.dataset.id)); },

    'supp-add'() { openSheet(supplementSheet(null)); },
    'supp-edit'(el) { openSheet(supplementSheet(el.dataset.id)); },
    'supp-delete'(el) {
      const s = state.supplements.find((x) => x.id === el.dataset.id);
      if (!s) return;
      withUndo(`«${s.name}» eliminado`, () => {
        state.supplements = state.supplements.filter((x) => x.id !== s.id);
      });
    },
    'supp-toggle'(el) {
      const today = todayKey();
      const key = `${el.dataset.id}|${el.dataset.moment}`;
      const log = state.supplementLog[today] || (state.supplementLog[today] = {});
      if (log[key]) delete log[key]; else log[key] = true;
      if (!Object.keys(log).length) delete state.supplementLog[today];
      save();
      render();
    },

    'move-tab'(el) { ui.moveTab = el.dataset.tab; render(); },
    'activity-delete'(el) {
      withUndo('Actividad eliminada', () => {
        state.activities = state.activities.filter((a) => a.id !== el.dataset.id);
      });
    },
    'sleep-delete'(el) {
      withUndo('Registro eliminado', () => { delete state.sleep[el.dataset.date]; });
    },
    quality(el) {
      const form = el.closest('form');
      form.elements.quality.value = el.dataset.value;
      $$('.q-btn', form).forEach((b) => {
        const on = b === el;
        b.classList.toggle('active', on);
        b.setAttribute('aria-pressed', on);
      });
      $('.form-error', form).hidden = true;
    },

    'journal-date'(el) {
      const next = dateKey(addDays(parseKey(ui.journalDate), Number(el.dataset.dir)));
      if (next > todayKey()) return;
      ui.journalDate = next;
      render();
    },
    'journal-goto'(el) { ui.journalDate = el.dataset.date; render(); window.scrollTo({ top: 0, behavior: 'smooth' }); },
    'achievement-delete'(el) {
      const k = ui.journalDate;
      withUndo('Logro eliminado', () => {
        const e = ensureJournal(k);
        e.achievements = e.achievements.filter((a) => a.id !== el.dataset.id);
        if (!journalHasContent(e)) delete state.journal[k];
      });
    },

    'export-data'() {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `mi-bienestar-${todayKey()}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      toast('Copia descargada');
    },
    'reset-data'() {
      if (!ui.resetArmed) {
        ui.resetArmed = true;
        refreshSheet();
        setTimeout(() => { if (ui.resetArmed) { ui.resetArmed = false; refreshSheet(); } }, 4000);
        return;
      }
      try { localStorage.removeItem(STORAGE_KEY); } catch (e) { /* sin acceso */ }
      state = defaults();
      closeSheet();
      Object.assign(ui, { habitDate: todayKey(), journalDate: todayKey(), menuWeekOffset: 0, ringFrom: 0 });
      location.hash = '';
      render();
    }
  };

  /* ------------------------------------------------------------------ */
  /* Formularios                                                         */
  /* ------------------------------------------------------------------ */
  function formError(form, message) {
    const p = $('.form-error', form);
    if (p) { p.textContent = message; p.hidden = false; } else toast(message);
  }

  const FORMS = {
    welcome(form, data) {
      const name = String(data.get('name') || '').trim();
      if (!name) return;
      state.profile = { name, since: todayKey() };
      save();
      history.replaceState(null, '', '#inicio');
      ui.view = 'inicio';
      render();
      toast(`Qué alegría tenerte aquí, ${name}`);
    },
    profile(form, data) {
      const name = String(data.get('name') || '').trim();
      if (!name) return;
      state.profile.name = name;
      save();
      render();
      refreshSheet();
      toast('Nombre actualizado');
    },
    'slot-text'(form, data) {
      const text = String(data.get('text') || '').trim();
      if (!text) return;
      const { wk, day, meal } = ui.sheetCtx;
      setSlot(wk, day, meal, { text });
      save();
      closeSheet();
      render();
      toast('Añadido al menú');
    },
    'recipe-to-menu'(form, data) {
      const offset = Number(data.get('week'));
      const day = Number(data.get('day'));
      const meal = data.get('meal');
      const wk = dateKey(addDays(startOfWeek(new Date()), offset * 7));
      setSlot(wk, day, meal, { recipeId: data.get('id') });
      save();
      closeSheet();
      render();
      toast(`Añadida a ${meal === 'comida' ? 'la comida' : 'la cena'} del ${DAY_NAMES[day].toLowerCase()}`);
    },
    supplement(form, data) {
      const name = String(data.get('name') || '').trim();
      const moments = data.getAll('moment');
      if (!name) { formError(form, 'Escribe el nombre del producto.'); form.elements.name.focus(); return; }
      if (!moments.length) { formError(form, 'Elige al menos un momento del día.'); return; }
      const times = {};
      moments.forEach((m) => { const t = data.get(`time-${m}`); if (t) times[m] = t; });
      const record = {
        name,
        dose: String(data.get('dose') || '').trim(),
        moments: MOMENTS.map((m) => m.id).filter((id) => moments.includes(id)),
        times,
        notes: String(data.get('notes') || '').trim()
      };
      const id = data.get('id');
      if (id) {
        const s = state.supplements.find((x) => x.id === id);
        Object.assign(s, record);
      } else {
        state.supplements.push({ id: uid(), ...record });
      }
      save();
      closeSheet();
      render();
      toast(id ? 'Producto actualizado' : 'Producto añadido');
    },
    activity(form, data) {
      const minutes = Math.round(Number(data.get('minutes')));
      const date = data.get('date') || todayKey();
      if (!minutes || minutes < 1) { toast('Indica la duración en minutos.'); return; }
      state.activities.push({
        id: uid(),
        created: Date.now(),
        date: date > todayKey() ? todayKey() : date,
        type: data.get('type'),
        minutes: clamp(minutes, 1, 600),
        note: String(data.get('note') || '').trim()
      });
      save();
      render();
      offerHabit('Actividad guardada', date, 'movimiento');
    },
    sleep(form, data) {
      const date = data.get('date') || todayKey();
      const hours = Number(String(data.get('hours')).replace(',', '.'));
      const quality = Number(data.get('quality'));
      if (data.get('hours') === '' || Number.isNaN(hours) || hours < 0 || hours > 16) { formError(form, 'Indica las horas de sueño (entre 0 y 16).'); return; }
      if (!quality) { formError(form, 'Elige cómo valoras tu descanso.'); return; }
      const existed = !!state.sleep[date];
      state.sleep[date] = { hours: Math.round(hours * 2) / 2, quality, note: String(data.get('note') || '').trim() };
      save();
      render();
      offerHabit(existed ? 'Registro actualizado' : 'Descanso guardado', date, 'descanso');
    },
    achievement(form, data) {
      const text = String(data.get('text') || '').trim();
      if (!text) return;
      ensureJournal(ui.journalDate).achievements.push({ id: uid(), text });
      save();
      render();
      const input = $('form[data-form="achievement"] input');
      if (input) input.focus();
      toast('Logro anotado. ¡Enhorabuena!');
    }
  };

  /* ------------------------------------------------------------------ */
  /* Eventos                                                             */
  /* ------------------------------------------------------------------ */
  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-action]');
    if (!el || el.disabled) return;
    const fn = ACTIONS[el.dataset.action];
    if (!fn) return;
    e.preventDefault();
    fn(el, e);
  });

  document.addEventListener('submit', (e) => {
    const form = e.target.closest('form[data-form]');
    if (!form) return;
    e.preventDefault();
    const fn = FORMS[form.dataset.form];
    if (fn) fn(form, new FormData(form));
  });

  document.addEventListener('input', (e) => {
    const t = e.target;
    const kind = t.dataset.input;
    if (kind === 'gratitude') {
      const entry = ensureJournal(ui.journalDate);
      entry.gratitude[Number(t.dataset.index)] = t.value;
      if (!journalHasContent(entry)) delete state.journal[ui.journalDate];
      saveSoon();
      const hint = $('.saved-hint');
      if (hint) hint.textContent = 'Guardado';
    } else if (kind === 'intention') {
      const wk = t.dataset.week;
      if (t.value.trim()) state.intentions[wk] = t.value; else delete state.intentions[wk];
      saveSoon();
    } else if (kind === 'sleep-date') {
      // Al cambiar la fecha, carga el registro existente de ese día (si lo hay).
      const s = state.sleep[t.value];
      const form = t.closest('form');
      form.elements.hours.value = s ? s.hours : '';
      form.elements.note.value = s ? s.note : '';
      form.elements.quality.value = s ? s.quality : '';
      $$('.q-btn', form).forEach((b) => {
        const on = s && Number(b.dataset.value) === s.quality;
        b.classList.toggle('active', !!on);
        b.setAttribute('aria-pressed', !!on);
      });
    }
    const err = t.closest('form')?.querySelector('.form-error');
    if (err) err.hidden = true;
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && sheetRenderer) closeSheet();
  });

  // Guarda lo pendiente si se cierra la pestaña mientras se escribe.
  window.addEventListener('pagehide', () => { if (saveTimer) { clearTimeout(saveTimer); save(); } });

  window.addEventListener('hashchange', () => {
    routeFromHash();
    closeSheet();
    hideToast();
    render();
    window.scrollTo(0, 0);
  });

  // Si la app sigue abierta al cambiar de día, vuelve a "hoy".
  let lastDay = todayKey();
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState !== 'visible' || !state.profile) return;
    const now = todayKey();
    if (now !== lastDay) {
      if (ui.habitDate === lastDay) ui.habitDate = now;
      if (ui.journalDate === lastDay) ui.journalDate = now;
      lastDay = now;
      render();
    }
  });

  routeFromHash();
  render();
})();
