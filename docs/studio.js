const PROJECTS = [{"id":"brandora","num":"01","name":"Brandora","summary":"A living museum of global business history — brand journeys, founders, products, timelines and the lessons behind them.","screen":{"line1":"A living museum","line2":"of business."},"tags":["React","TypeScript","Supabase","Groq"],"live":"https://brandora-kappa-one.vercel.app","repo":"https://github.com/biswasnirmalya48-lgtm/Brandora","icon":"brandora","tint":"mark-brandora"},{"id":"nutridoc","num":"02","name":"NutriDoc","summary":"Scan packaged food for a clear nutrition score, or upload a medical report and read it in plain language.","screen":{"line1":"Scan a meal.","line2":"Know your plate."},"tags":["React","Vite","Firebase","AI"],"live":"https://nutridoc-nu.vercel.app","repo":"https://github.com/biswasnirmalya48-lgtm/NutriDoc","icon":"nutridoc","tint":"mark-nutridoc"},{"id":"abohaoa","num":"03","name":"Abohaoa","summary":"A calm weather page. Sky, light, clouds, rain, snow, wind and lightning follow the live weather, time of day and sun position.","screen":{"line1":"Weather that","line2":"follows the sky."},"tags":["React","TypeScript","Framer Motion","Zustand"],"live":"https://abohaoa.vercel.app","repo":"https://github.com/biswasnirmalya48-lgtm/Abohaoa","icon":"abohaoa","tint":"mark-abohaoa"},{"id":"pucho","num":"04","name":"Pucho","summary":"A fast AI assistant that streams answers, keeps chats and projects, reads files, and talks in English, Hindi, Bengali or Hinglish.","screen":{"line1":"Fast answers,","line2":"in your language."},"tags":["React","Express","Groq","SSE"],"live":"https://pucho-ai.vercel.app","repo":"https://github.com/biswasnirmalya48-lgtm/Pucho-web","icon":"pucho","tint":"mark-pucho"},{"id":"khoroch","num":"05","name":"Khoroch","summary":"A shared flat expense tracker for cash and online spends. It splits costs, settles balances and accepts expenses in plain language.","screen":{"line1":"Flat costs,","line2":"split simply."},"tags":["React","Vite","Cloudflare D1","Groq"],"live":"https://takamati-matitaka.vercel.app","repo":"https://github.com/biswasnirmalya48-lgtm/Khoroch","icon":"khoroch","tint":"mark-khoroch"},{"id":"suncove","num":"06","name":"Suncove","summary":"A sunlit 2D arcade game. Pilot a coral skiff through a turquoise cove, dodge enemies and collect golden doubloon combos.","screen":{"line1":"A sunlit arcade","line2":"on the cove."},"tags":["React","TypeScript","Canvas","Vite"],"live":"https://suncove-xi.vercel.app","repo":"","icon":"suncove","tint":"mark-suncove"}];

/* Studio 48 — interactions for the scene, the info panel and the page. */
(() => {
  'use strict';

  const root = document.documentElement;
  root.classList.remove('no-js');
  root.classList.add('js');

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const pad = (v) => String(v).padStart(2, '0');
  const total = pad(PROJECTS.length);
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ---------- reveal on scroll (set up first so content never stays hidden) ---------- */
  const revealEls = $$('.reveal');
  if (reduced.matches || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('in'));
  } else {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -5% 0px' });
    revealEls.forEach((el) => io.observe(el));
  }

  const scene = $('.studio');
  const svg = $('.scene-svg');
  const panel = $('#infoPanel');
  const clockEl = $('#ist-clock');
  const lampBtn = $('#lampBtn');
  const calmBtn = $('#calmBtn');
  const timeBtns = $$('.time-btn');
  const stage = $('#studio');
  const mug = $('.mug', scene);
  const plant = $('.plant', scene);
  const cat = $('.cat', scene);

  const TIME_ORDER = ['dawn', 'day', 'dusk', 'night'];
  const state = { time: 'night', lamp: 'on', project: 0, panel: 'welcome', refills: 0, watered: 0, pats: 0, calm: false };

  const TIME_COPY = {
    dawn: {
      kicker: 'THE WINDOW · MORNING',
      title: 'First light.',
      body: 'The city wakes slowly. A clear morning is a good place to begin — one small idea, one blank page.',
    },
    day: {
      kicker: 'THE WINDOW · DAY',
      title: 'High sun.',
      body: 'Windows open, room bright. This is the light for making things and shipping them.',
    },
    dusk: {
      kicker: 'THE WINDOW · DUSK',
      title: 'Golden hour.',
      body: 'The room turns amber. A good moment to step back and look at what you made today.',
    },
    night: {
      kicker: 'THE WINDOW · NIGHT',
      title: 'Quiet hours.',
      body: 'The city sleeps. The best ideas often arrive now, when nothing else is asking for attention.',
    },
  };

  /* ---------- live clock (Kolkata) ---------- */
  const clockFmt = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
  const hourFmt = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', hour: '2-digit', hourCycle: 'h23' });
  function tickClock() {
    try {
      clockEl.textContent = clockFmt.format(new Date());
    } catch (error) {
      clockEl.textContent = '--:--';
    }
  }
  function hourInKolkata() {
    try {
      return Number(hourFmt.format(new Date())) % 24;
    } catch (error) {
      return new Date().getHours();
    }
  }
  function startingTime() {
    const h = hourInKolkata();
    if (h >= 5 && h < 8) return 'dawn';
    if (h >= 8 && h < 17) return 'day';
    if (h >= 17 && h < 20) return 'dusk';
    return 'night';
  }
  tickClock();
  window.setInterval(tickClock, 15000);

  /* ---------- scene state ---------- */
  function setLamp(lamp) {
    state.lamp = lamp;
    scene.dataset.lamp = lamp;
    const on = lamp === 'on';
    lampBtn.setAttribute('aria-pressed', String(on));
    lampBtn.setAttribute('aria-label', on ? 'Turn the lamp off' : 'Turn the lamp on');
    const label = $('span', lampBtn);
    if (label) label.textContent = on ? 'Lamp on' : 'Lamp off';
  }

  function setTime(time, { autoLamp = true } = {}) {
    if (!TIME_ORDER.includes(time)) return;
    state.time = time;
    scene.dataset.time = time;
    timeBtns.forEach((btn) => btn.setAttribute('aria-pressed', String(btn.dataset.time === time)));
    if (autoLamp) {
      setLamp(time === 'day' ? 'off' : 'on');
      if (state.panel === 'lamp') showLampPanel();
    }
  }

  function toggleLamp() {
    setLamp(state.lamp === 'on' ? 'off' : 'on');
  }

  function cycleTime() {
    const next = TIME_ORDER[(TIME_ORDER.indexOf(state.time) + 1) % TIME_ORDER.length];
    setTime(next, { autoLamp: true });
    showTimePanel(next);
  }

  function setCalm(on) {
    state.calm = on;
    root.classList.toggle('calm', on);
    calmBtn.setAttribute('aria-pressed', String(on));
    const label = $('span', calmBtn);
    if (label) label.textContent = on ? 'Calm on' : 'Calm';
    if (svg && typeof svg.pauseAnimations === 'function') {
      if (on) svg.pauseAnimations();
      else svg.unpauseAnimations();
    }
  }

  /* ---------- monitor + panel ---------- */
  const screen = $('.screen-content', scene);
  const DEFAULT_SCREEN = { kicker: 'STUDIO 48 · KOLKATA', title: 'hello.', line1: 'I turn small problems into', line2: 'useful software.' };

  function setScreen(next) {
    const value = Object.assign({}, DEFAULT_SCREEN, next);
    ['kicker', 'title', 'line1', 'line2'].forEach((key) => {
      const node = $(`[data-screen="${key}"]`, screen);
      if (node) node.textContent = value[key];
    });
    screen.classList.remove('is-swapping');
    void screen.getBoundingClientRect();
    screen.classList.add('is-swapping');
  }

  function paint({ kicker, title, body, meta = '', actions = '' }) {
    panel.innerHTML = `
      <div class="panel-body">
        <p class="panel-kicker">${kicker}</p>
        <h3 class="panel-title">${title}</h3>
        <p class="panel-text">${body}</p>
        ${meta}
        ${actions ? `<div class="panel-actions">${actions}</div>` : ''}
      </div>`;
    panel.classList.remove('is-new');
    void panel.offsetWidth;
    panel.classList.add('is-new');
  }

  function showWelcome() {
    state.panel = 'welcome';
    setScreen(DEFAULT_SCREEN);
    paint({
      kicker: 'THE STUDIO · WELCOME',
      title: 'Stay a while.',
      body: 'This is where most ideas start — a quiet desk, a warm lamp and too many thoughts. Click anything in the room. Each object has a small story.',
      actions: '<button class="p-btn p-btn-primary" type="button" data-action="open-monitor">See what is on the monitor <span aria-hidden="true">→</span></button>',
    });
  }

  function showTimePanel(time) {
    const copy = TIME_COPY[time] || TIME_COPY.night;
    state.panel = 'window';
    paint({
      kicker: copy.kicker,
      title: copy.title,
      body: copy.body,
      actions: '<button class="p-btn p-btn-primary" type="button" data-action="next-light">Next light <span aria-hidden="true">→</span></button>',
    });
  }

  function showLampPanel() {
    state.panel = 'lamp';
    const on = state.lamp === 'on';
    paint({
      kicker: 'THE LAMP',
      title: on ? 'Lights on.' : 'Lights off.',
      body: on
        ? 'A warm corner helps ideas feel welcome. The city can stay dark for a while.'
        : 'A little less glare. The city still glows outside, and the monitor keeps you company.',
      actions: `<button class="p-btn p-btn-primary" type="button" data-action="lamp-toggle">Turn the lamp ${on ? 'off' : 'on'} <span aria-hidden="true">→</span></button>`,
    });
  }

  function showClockPanel() {
    state.panel = 'clock';
    paint({
      kicker: 'THE WALL CLOCK',
      title: 'A small reminder.',
      body: `It is ${clockEl.textContent} in Kolkata right now. Time is the one resource that cannot be refilled — spend it on things worth the care.`,
      actions: `<button class="p-btn p-btn-primary" type="button" data-action="open-monitor">See what is on the monitor <span aria-hidden="true">→</span></button>`,
    });
  }

  function showShelfPanel() {
    state.panel = 'shelf';
    paint({
      kicker: 'THE SHELF',
      title: 'The shelf.',
      body: 'Books on business history, design and machine learning — reminders that every good product has a story behind it. Pick one, and a project goes up on the monitor.',
      actions: '<button class="p-btn p-btn-primary" type="button" data-action="random-project">Pick a project for me <span aria-hidden="true">→</span></button>',
    });
  }

  function showMugPanel() {
    state.panel = 'mug';
    const title = state.refills ? 'Fresh cup.' : 'A small pause.';
    const body = state.refills
      ? 'Steam rises. Some problems look simpler after you step away for a minute.'
      : 'Some problems look simpler after you step away for a minute. The mug is a useful excuse.';
    paint({
      kicker: `THE MUG${state.refills ? ` · REFILL ${pad(state.refills)}` : ''}`,
      title,
      body,
      actions: `<button class="p-btn p-btn-primary" type="button" data-action="refill">${state.refills ? 'Top it up again' : 'Top it up'} <span aria-hidden="true">→</span></button>`,
    });
  }

  function showPlantPanel() {
    state.panel = 'plant';
    const title = state.watered ? 'A little water.' : 'Grow slowly.';
    const body = state.watered
      ? 'Leaf by leaf. That is how most good things grow — a line of code, a habit, a small idea that keeps showing up.'
      : 'A leaf, a line of code, a habit — small things add up when you keep showing up.';
    paint({
      kicker: `THE PLANT${state.watered ? ` · WATERED ${pad(state.watered)}` : ''}`,
      title,
      body,
      actions: `<button class="p-btn p-btn-primary" type="button" data-action="water">${state.watered ? 'Water it again' : 'Water the plant'} <span aria-hidden="true">→</span></button>`,
    });
  }

  function showCatPanel() {
    state.panel = 'cat';
    const title = state.pats ? 'Purr.' : 'On a break.';
    const body = state.pats
      ? 'A tiny break, then back to the desk. The best work has room for both.'
      : 'Even good ideas need rest. This one is curled up on the window seat, dreaming in code.';
    paint({
      kicker: 'THE CAT',
      title,
      body,
      actions: `<button class="p-btn p-btn-primary" type="button" data-action="hello">${state.pats ? 'Say hello again' : 'Say hello'} <span aria-hidden="true">→</span></button>`,
    });
  }

  function showProject(index, { scroll = false } = {}) {
    const safe = ((index % PROJECTS.length) + PROJECTS.length) % PROJECTS.length;
    const project = PROJECTS[safe];
    state.project = safe;
    state.panel = 'project';
    setScreen({
      kicker: `ON THE MONITOR · ${project.num} / ${total}`,
      title: project.name,
      line1: project.screen.line1,
      line2: project.screen.line2,
    });
    paint({
      kicker: `ON THE MONITOR · ${project.num} / ${total}`,
      title: project.name,
      body: project.summary,
      meta: `<ul class="tags" aria-label="Built with">${project.tags.map((tag) => `<li>${tag}</li>`).join('')}</ul>`,
      actions: `
        <a class="p-btn p-btn-primary" href="${project.live}" target="_blank" rel="noreferrer">Open live site <span aria-hidden="true">↗</span></a>
        <button class="p-btn" type="button" data-action="next-project">Next project <span aria-hidden="true">→</span></button>
        ${project.repo ? `<a class="p-link" href="${project.repo}" target="_blank" rel="noreferrer">Source</a>` : ''}`,
    });
    if (scroll) {
      stage.scrollIntoView({ behavior: state.calm ? 'auto' : 'smooth', block: 'center' });
      stage.classList.remove('is-lit');
      void stage.offsetWidth;
      stage.classList.add('is-lit');
      window.setTimeout(() => stage.classList.remove('is-lit'), 1900);
    }
  }

  function nextProject() {
    if (state.panel !== 'project') showProject(state.project || 0);
    else showProject((state.project + 1) % PROJECTS.length);
  }

  function randomProject() {
    if (PROJECTS.length < 2) return showProject(0);
    let index = state.project;
    while (index === state.project) index = Math.floor(Math.random() * PROJECTS.length);
    showProject(index);
  }

  /* ---------- small object animations ---------- */
  let fxTimer = 0;
  function replay(el, className, ms) {
    window.clearTimeout(fxTimer);
    el.classList.remove(className);
    void el.getBoundingClientRect();
    el.classList.add(className);
    fxTimer = window.setTimeout(() => el.classList.remove(className), ms);
  }

  function refillMug() {
    state.refills += 1;
    replay(mug, 'is-refilled', 3200);
    showMugPanel();
  }
  function waterPlant() {
    state.watered += 1;
    replay(plant, 'is-watered', 1800);
    showPlantPanel();
  }
  function petCat() {
    state.pats += 1;
    replay(cat, 'is-joy', 1800);
    showCatPanel();
  }

  /* ---------- object router ---------- */
  function openObject(name) {
    switch (name) {
      case 'window': cycleTime(); break;
      case 'monitor': nextProject(); break;
      case 'lamp': toggleLamp(); showLampPanel(); break;
      case 'mug': showMugPanel(); break;
      case 'plant': showPlantPanel(); break;
      case 'cat': showCatPanel(); break;
      case 'clock': showClockPanel(); break;
      case 'shelf': showShelfPanel(); break;
      default: break;
    }
  }

  $$('.hotspot, .object-chips button').forEach((btn) => {
    btn.addEventListener('click', () => openObject(btn.dataset.object));
  });

  timeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      setTime(btn.dataset.time, { autoLamp: true });
      if (state.panel === 'window') showTimePanel(state.time);
    });
  });

  lampBtn.addEventListener('click', () => {
    toggleLamp();
    if (state.panel === 'lamp' || state.panel === 'welcome') showLampPanel();
  });

  calmBtn.addEventListener('click', () => setCalm(!state.calm));

  panel.addEventListener('click', (event) => {
    const button = event.target.closest('button[data-action]');
    if (!button) return;
    const action = button.dataset.action;
    if (action === 'open-monitor') showProject(state.project || 0);
    else if (action === 'next-project') nextProject();
    else if (action === 'random-project') randomProject();
    else if (action === 'next-light') cycleTime();
    else if (action === 'lamp-toggle') { toggleLamp(); showLampPanel(); }
    else if (action === 'refill') refillMug();
    else if (action === 'water') waterPlant();
    else if (action === 'hello') petCat();
    const focusFor = {
      'open-monitor': '[data-action="next-project"]',
      'next-project': '[data-action="next-project"]',
      'random-project': '[data-action="next-project"]',
      'lamp-toggle': '[data-action="lamp-toggle"]',
      refill: '[data-action="refill"]',
      water: '[data-action="water"]',
      hello: '[data-action="hello"]',
      'next-light': '[data-action="next-light"]',
    };
    const nextFocus = panel.querySelector(focusFor[action] || '.panel-actions .p-btn');
    if (nextFocus) nextFocus.focus({ preventScroll: true });
  });

  $$('.peek').forEach((btn) => {
    btn.addEventListener('click', () => {
      const index = PROJECTS.findIndex((project) => project.id === btn.dataset.project);
      if (index !== -1) showProject(index, { scroll: true });
    });
  });

  /* ---------- cursor companion: a small cat that pads after the pointer ---------- */
  const cursorCat = $('#cursorCat');
  if (cursorCat && !reduced.matches && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    let tx = 0, ty = 0, cx = 0, cy = 0, raf = 0, dir = 1, placed = false;
    const OFFSET_X = 20;
    const OFFSET_Y = 18;
    const tick = () => {
      raf = 0;
      const dx = tx - cx;
      const dy = ty - cy;
      cx += dx * 0.16;
      cy += dy * 0.16;
      if (Math.abs(dx) > 1.5) dir = dx < 0 ? -1 : 1;
      cursorCat.style.setProperty('--dir', String(dir));
      cursorCat.style.transform = `translate3d(${cx.toFixed(2)}px, ${cy.toFixed(2)}px, 0) translate(-50%, -50%)`;
      if (Math.abs(dx) + Math.abs(dy) > 0.6) {
        cursorCat.classList.add('is-moving');
        raf = window.requestAnimationFrame(tick);
      } else {
        cursorCat.classList.remove('is-moving');
      }
    };
    window.addEventListener('pointermove', (event) => {
      if (event.pointerType && event.pointerType !== 'mouse' && event.pointerType !== 'pen') return;
      tx = event.clientX + OFFSET_X;
      ty = event.clientY + OFFSET_Y;
      if (!placed) {
        cx = tx;
        cy = ty;
        placed = true;
        cursorCat.style.transform = `translate3d(${cx}px, ${cy}px, 0) translate(-50%, -50%)`;
      }
      cursorCat.classList.add('is-on');
      if (!raf) raf = window.requestAnimationFrame(tick);
    }, { passive: true });
    document.documentElement.addEventListener('mouseleave', () => cursorCat.classList.remove('is-on'));
  }

  /* ---------- start ---------- */
  if (reduced.matches) setCalm(true);
  setLamp('on');
  setTime(startingTime(), { autoLamp: true });
  showWelcome();
})();
