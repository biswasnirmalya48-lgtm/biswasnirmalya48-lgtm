// Build script: generates the README SVGs and the GitHub Pages site in docs/.
// Run with: node scripts/build.mjs

import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { PROJECTS } from '../src/projects.mjs';
import { sceneArt, heroSvg, footerSvg } from '../src/art.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..');
const read = (rel) => readFile(join(root, rel), 'utf8');
const write = async (rel, data) => {
  await mkdir(dirname(join(root, rel)), { recursive: true });
  await writeFile(join(root, rel), data, 'utf8');
};

const sceneCss = await read('src/scene.css');
const heroCss = await read('src/hero.css');
const studioCss = await read('src/studio.css');
const studioJs = await read('src/studio.js');

/* ---------- project marks ---------- */
const marks = {
  brandora: `<svg viewBox="0 0 48 48" fill="none" stroke="#2B201B" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
    <path d="M7 17 L24 7 L41 17 Z" fill="#C55524" stroke="#2B201B"/>
    <path d="M11 21 V35 M19 21 V35 M29 21 V35 M37 21 V35"/>
    <path d="M6 18 H42 M7 40 H41" stroke-width="3"/>
  </svg>`,
  nutridoc: `<svg viewBox="0 0 48 48" fill="none" stroke="#2B201B" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
    <path d="M24 18 C20 14 11 15 11 24 C11 33 17 40 22 40 C23 40 23.6 39.5 24 39 C24.4 39.5 25 40 26 40 C31 40 37 33 37 24 C37 15 28 14 24 18 Z" fill="#FBF7F1"/>
    <path d="M24 17 C24 12 27 9 32 8 C31 13 28 16 24 17 Z" fill="#7CA383" stroke-width="2.2"/>
    <path d="M15 27 H19.5 L22 22 L25.5 32 L28 26.5 H33.5" stroke="#C55524"/>
  </svg>`,
  abohaoa: `<svg viewBox="0 0 48 48" fill="none" stroke="#2B201B" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
    <circle class="mark-sun" cx="32" cy="15" r="7" fill="#E7A957" stroke-width="2.4"/>
    <path d="M32 3 V5 M32 25 V27 M20 15 H22 M42 15 H44 M23.5 6.5 L25 8 M39 22 L40.5 23.5 M40.5 6.5 L39 8 M25 22 L23.5 23.5" stroke-width="2.2"/>
    <path d="M9 32 C9 27 13 24 18 25 C20 19 29 19 31 25 C37 24 40 27 40 31 C40 34 38 36 35 36 H14 C11 36 9 34.5 9 32 Z" fill="#FBF7F1"/>
    <path d="M8 42 C11 40 14 40 17 42 M24 42 C27 40 30 40 33 42" stroke="#4E8CA0" stroke-width="2.4"/>
  </svg>`,
  pucho: `<svg viewBox="0 0 48 48" fill="none" stroke="#2B201B" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
    <path class="mark-float" d="M35 4 Q36 2 37 4 Q39 5 37 6 Q36 8 35 6 Q33 5 35 4 Z" fill="#E7A957" stroke="none"/>
    <path d="M9 13 C9 10 11 9 14 9 H33 C37 9 39 11 39 15 V26 C39 30 37 32 33 32 H23 L15 39 V32 H14 C11 32 9 30 9 26 Z" fill="#FBF7F1"/>
    <circle class="mark-pulse" cx="17" cy="21" r="2.2" fill="#C55524" stroke="none"/>
    <circle cx="24" cy="21" r="2.2" fill="#2B201B" stroke="none"/>
    <circle class="mark-pulse" style="animation-delay:.3s" cx="31" cy="21" r="2.2" fill="#C55524" stroke="none"/>
  </svg>`,
  khoroch: `<svg viewBox="0 0 48 48" fill="none" stroke="#2B201B" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="32" cy="18" r="10" fill="#E7A957"/>
    <path d="M32 12 V24 M28 16 H36" stroke="#2B201B" stroke-width="2.1"/>
    <circle cx="19" cy="27" r="12" fill="#FBF7F1"/>
    <path d="M19 20 V34 M14.5 23 H23.5 M14.5 28 H21.5" stroke="#C55524" stroke-width="2.3"/>
  </svg>`,
  suncove: `<svg viewBox="0 0 48 48" fill="none" stroke="#2B201B" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
    <circle class="mark-sun" cx="35" cy="13" r="7" fill="#E7A957" stroke-width="2.4"/>
    <path d="M5 32 C10 28 15 36 20 32 C25 28 30 36 35 32 C38 29.5 40 31 43 32" stroke="#3C7D8C"/>
    <path d="M5 41 C10 37 15 45 20 41 C25 37 30 45 35 41 C38 38.5 40 40 43 41" stroke="#3C7D8C" opacity=".55"/>
    <path d="M16 24 L30 28 L17 30 Z" fill="#C55524" stroke-width="2.2"/>
    <path d="M23 27 V15 L31 27 Z" fill="#FBF7F1" stroke-width="2.2"/>
  </svg>`,
};

/* ---------- project cards ---------- */
const card = (p, i) => `
        <article class="work-card reveal" style="--i:${i % 3}">
          <div class="work-top">
            <div class="work-mark ${p.tint}" aria-hidden="true">${marks[p.icon]}</div>
            <span class="work-num">${p.num}</span>
          </div>
          <h3><a href="${p.live}" target="_blank" rel="noreferrer">${p.name} <span aria-hidden="true">↗</span></a></h3>
          <p>${p.summary}</p>
          <ul class="tags work-tags" aria-label="Built with">${p.tags.map((t) => `<li>${t}</li>`).join('')}</ul>
          <div class="work-foot">
            <a class="work-live" href="${p.live}" target="_blank" rel="noreferrer">Live <span aria-hidden="true">↗</span></a>
            ${p.repo ? `<a class="work-code" href="${p.repo}" target="_blank" rel="noreferrer">Code</a>` : ''}
            <button class="peek" type="button" data-project="${p.id}" aria-label="Show ${p.name} on the studio monitor">
              <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/></svg>
              Show in studio
            </button>
          </div>
        </article>`;

const hotspot = (object, label, x, y, aria) => `<button class="hotspot" type="button" data-object="${object}" style="--x:${x}%;--y:${y}%" aria-label="${aria}"><span class="hotspot-dot" aria-hidden="true"></span><span class="hotspot-label" aria-hidden="true">${label}</span></button>`;

const chip = (object, label) => `<button type="button" data-object="${object}">${label}</button>`;

const faviconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="18" fill="#17120F"/><text x="32" y="44" font-family="Arial, sans-serif" font-size="34" font-weight="700" text-anchor="middle" fill="#F5ECDF">N</text><circle cx="49" cy="16" r="5" fill="#E9AE62"/></svg>`;
const favicon = `data:image/svg+xml,${encodeURIComponent(faviconSvg)}`;

/* ---------- cursor companion: a small cat that pads after the pointer ---------- */
const cursorCat = `<div class="cursor-cat" id="cursorCat" aria-hidden="true">
    <svg viewBox="0 0 68 62" fill="none">
      <ellipse cx="34" cy="57" rx="22" ry="3.6" fill="#17120F" opacity=".2"/>
      <g class="cursor-cat-trot">
        <g class="cursor-cat-tail">
          <path d="M17 40 C 7 42 3 32 6 22" stroke="#2B1D16" stroke-width="8.5" stroke-linecap="round"/>
          <path d="M17 40 C 7 42 3 32 6 22" stroke="#E8D6C0" stroke-width="5.2" stroke-linecap="round"/>
        </g>
        <rect x="21" y="43" width="7" height="14" rx="3.5" fill="#E8D6C0" stroke="#2B1D16" stroke-width="2.4"/>
        <rect x="40" y="43" width="7" height="14" rx="3.5" fill="#E8D6C0" stroke="#2B1D16" stroke-width="2.4"/>
        <ellipse cx="33" cy="38" rx="21" ry="13" fill="#F0E3D1" stroke="#2B1D16" stroke-width="2.6"/>
        <ellipse cx="31" cy="42" rx="13" ry="5" fill="#F8EEE0" opacity=".75"/>
        <path d="M24 30 Q27 34 25 38 M32 29 Q35 33 33 37 M40 30 Q43 34 41 38" stroke="#D6BC9D" stroke-width="2.2" stroke-linecap="round" opacity=".85"/>
        <path d="M41 20 L39 7 L50 15 Z" fill="#F0E3D1" stroke="#2B1D16" stroke-width="2.6" stroke-linejoin="round"/>
        <path d="M42 16 L41 10 L46 14 Z" fill="#D9886A"/>
        <path d="M53 15 L61 7 L62 21 Z" fill="#F0E3D1" stroke="#2B1D16" stroke-width="2.6" stroke-linejoin="round"/>
        <path d="M55 15 L59 11 L60 17 Z" fill="#D9886A"/>
        <circle cx="51" cy="25" r="13.5" fill="#F0E3D1" stroke="#2B1D16" stroke-width="2.6"/>
        <path d="M53 11.5 Q62 14 64 25 Q57 21 53 11.5 Z" fill="#D99668" opacity=".85"/>
        <ellipse cx="46" cy="24" rx="1.9" ry="2.8" fill="#2B1D16"/>
        <ellipse cx="56" cy="24" rx="1.9" ry="2.8" fill="#2B1D16"/>
        <circle cx="46.6" cy="23" r=".7" fill="#FFF7EA"/>
        <circle cx="56.6" cy="23" r=".7" fill="#FFF7EA"/>
        <path d="M49.5 28.5 L53 28.5 L51.3 30.5 Z" fill="#C57B62"/>
        <path d="M51.3 30.5 Q49 33.5 45.5 32.5 M51.3 30.5 Q53.5 33.5 57 32.5" stroke="#6E5040" stroke-width="1.6" stroke-linecap="round"/>
        <path d="M43 29 L36 26.5 M43 31 L35 32 M57 29 L63 27.5 M58 31 L64 33" stroke="#F6EBDD" stroke-width="1.2" stroke-linecap="round" opacity=".7"/>
      </g>
    </svg>
  </div>`;

/* ---------- docs/index.html ---------- */
const html = `<!doctype html>
<html lang="en" class="no-js">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Nirmalya Biswas — Small tools. Warm ideas.</title>
  <meta name="description" content="Nirmalya Biswas builds calm, useful software. Step into Studio 48 — a quiet room you can click through — and see selected work in React, TypeScript and AI.">
  <meta name="theme-color" content="#F4EFE7">
  <meta property="og:title" content="Nirmalya Biswas — Small tools. Warm ideas.">
  <meta property="og:description" content="Step into Studio 48: a quiet, interactive room and selected work by Nirmalya Biswas.">
  <meta property="og:type" content="website">
  <link rel="icon" href="${favicon}">
  <link rel="stylesheet" href="./studio.css">
</head>
<body>
  <a class="skip" href="#work">Skip to selected work</a>

  <header class="site-header" id="top">
    <div class="wrap header-in">
      <a class="brand" href="#top" aria-label="Nirmalya Biswas — home">
        <span class="brand-mark" aria-hidden="true">N</span>
        <span class="brand-name">Nirmalya Biswas</span>
      </a>
      <nav class="nav" aria-label="Primary">
        <a href="#studio">The studio</a>
        <a href="#work">Work</a>
        <a href="#about">About</a>
        <a class="nav-out" href="https://nirmalya-biswas.vercel.app" target="_blank" rel="noreferrer">Portfolio <span aria-hidden="true">↗</span></a>
      </nav>
    </div>
  </header>

  <main>
    <section class="hero wrap" aria-labelledby="hero-title">
      <div class="hero-copy">
        <p class="eyebrow reveal"><span class="status-dot" aria-hidden="true"></span>Kolkata, India <span class="sep">·</span> <span id="ist-clock">--:--</span> IST</p>
        <h1 id="hero-title" class="reveal" style="--i:1"><span class="h1-top">Small tools.</span><span class="serif">Warm ideas.</span></h1>
        <p class="lede reveal" style="--i:2">I'm <strong>Nirmalya Biswas</strong> — a B.Tech CSE (AIML) student at IEM Kolkata. I turn small problems into finished apps, with care in every detail.</p>
        <div class="hero-actions reveal" style="--i:3">
          <a class="btn btn-ink" href="#work">See selected work <span class="btn-arrow" aria-hidden="true">↓</span></a>
          <a class="btn btn-line" href="https://nirmalya-biswas.vercel.app" target="_blank" rel="noreferrer">Portfolio <span class="btn-arrow" aria-hidden="true">↗</span></a>
        </div>
      </div>

      <div class="stage-col reveal" style="--i:2">
        <div class="stage" id="studio">
          <div class="stage-scene" id="stageScene">
            <svg class="scene-svg" viewBox="0 0 1600 1040" preserveAspectRatio="xMidYMid slice" role="img" aria-label="A quiet studio at night: a window over the city, a desk with a monitor, lamp, mug and plant, a wall clock, a shelf of books and a sleeping cat.">
              ${sceneArt('')}
            </svg>
            <div class="hotspots" role="group" aria-label="Things to explore in the studio">
              ${hotspot('window', 'Window', 24.4, 33.7, 'Window: change the time of day')}
              ${hotspot('monitor', 'Monitor', 70.6, 65.7, 'Monitor: see selected work')}
              ${hotspot('lamp', 'Lamp', 88.6, 38.5, 'Lamp: switch the lamp on or off')}
              ${hotspot('mug', 'Mug', 55.8, 63.3, 'Mug: take a small pause')}
              ${hotspot('plant', 'Plant', 50.7, 53.9, 'Plant: water it')}
              ${hotspot('cat', 'Cat', 35.4, 70.2, 'Cat: say hello')}
              ${hotspot('clock', 'Clock', 54.1, 17.3, 'Clock: read a small reminder')}
              ${hotspot('shelf', 'Shelf', 77.8, 22.7, 'Shelf: pick a project')}
            </div>
          </div>
          <div class="stage-bar">
            <div class="time-group" role="group" aria-label="Time of day">
              <button class="time-btn" type="button" data-time="dawn" aria-pressed="false">Dawn</button>
              <button class="time-btn" type="button" data-time="day" aria-pressed="false">Day</button>
              <button class="time-btn" type="button" data-time="dusk" aria-pressed="false">Dusk</button>
              <button class="time-btn" type="button" data-time="night" aria-pressed="true">Night</button>
            </div>
            <div class="stage-tools">
              <button class="tool-btn" type="button" id="lampBtn" aria-pressed="true" aria-label="Turn the lamp off">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.7.6 1.1 1.3 1.1 2.2h5c0-.9.4-1.6 1.1-2.2A6 6 0 0 0 12 3Z"/></svg>
                <span>Lamp on</span>
              </button>
              <button class="tool-btn" type="button" id="calmBtn" aria-pressed="false" aria-label="Pause or resume ambient motion">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2M4 15c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2"/></svg>
                <span>Calm</span>
              </button>
            </div>
          </div>
        </div>

        <div class="object-chips" role="group" aria-label="Explore the studio">
          <span class="chips-label">Explore</span>
          ${chip('monitor', 'Monitor')}${chip('window', 'Window')}${chip('lamp', 'Lamp')}${chip('mug', 'Mug')}${chip('plant', 'Plant')}${chip('cat', 'Cat')}${chip('clock', 'Clock')}${chip('shelf', 'Shelf')}
        </div>

        <p class="stage-caption reveal" style="--i:4"><span class="caption-line" aria-hidden="true"></span>One room, six projects, four moods. Click anything in the scene — the dots are doors.</p>
      </div>

      <div class="panel-wrap reveal" style="--i:4">
        <aside class="info-panel" id="infoPanel" aria-live="polite" aria-atomic="true">
          <div class="panel-body">
            <p class="panel-kicker">THE STUDIO · WELCOME</p>
            <h3 class="panel-title">Stay a while.</h3>
            <p class="panel-text">This is where most ideas start — a quiet desk, a warm lamp and too many thoughts. Click anything in the room. Each object has a small story.</p>
            <div class="panel-actions">
              <button class="p-btn p-btn-primary" type="button" data-action="open-monitor">See what is on the monitor <span aria-hidden="true">→</span></button>
            </div>
          </div>
        </aside>
      </div>
    </section>

    <section class="work wrap" id="work" aria-labelledby="work-title">
      <div class="section-head reveal">
        <p class="eyebrow">Selected work</p>
        <h2 id="work-title">Built to be <span class="serif">useful.</span></h2>
        <p class="section-note">Six small products, each made to answer a real question. Open a live site, read the code, or watch it appear on the studio monitor.</p>
      </div>
      <div class="work-grid">${PROJECTS.map(card).join('')}
      </div>
    </section>

    <section class="about wrap" id="about" aria-labelledby="about-title">
      <div class="about-head reveal">
        <p class="eyebrow">About</p>
        <h2 id="about-title">Curious by default.<br><span class="serif">Calm by design.</span></h2>
      </div>
      <div class="about-body reveal" style="--i:1">
        <p class="about-lead">I study B.Tech CSE (AIML) at IEM Kolkata and learn by building. I turn small problems I hit myself into finished apps — each with a live link and a README a stranger can follow.</p>
        <p>I work mostly with React, TypeScript, Vite and Tailwind, add AI only where it helps, and ship on Vercel with Firebase or Supabase. Good software, to me, feels quiet: it does one job well and stays out of the way.</p>
        <div class="facts">
          <div class="fact"><span>Based in</span><strong>Kolkata, India</strong></div>
          <div class="fact"><span>Studying</span><strong>B.Tech CSE (AIML), IEM Kolkata</strong></div>
          <div class="fact"><span>Daily tools</span><strong>React · TypeScript · Vite · Tailwind</strong></div>
          <div class="fact"><span>Also works with</span><strong>Express · Firebase · Supabase · Python</strong></div>
        </div>
        <div class="about-links">
          <a href="mailto:biswasnirmalya48@gmail.com">Email me <span aria-hidden="true">↗</span></a>
          <a href="https://www.linkedin.com/in/nirmalya-biswas-13bbba42a" target="_blank" rel="noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
          <a href="https://github.com/biswasnirmalya48-lgtm" target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </section>

    <section class="contact wrap reveal" aria-labelledby="contact-title">
      <div class="contact-card">
        <div>
          <p class="eyebrow eyebrow-light">Say hello</p>
          <h2 id="contact-title">Have a small problem<br><span class="serif">worth solving?</span></h2>
        </div>
        <div class="contact-cta">
          <a class="btn btn-cream" href="mailto:biswasnirmalya48@gmail.com">biswasnirmalya48@gmail.com <span class="btn-arrow" aria-hidden="true">↗</span></a>
          <p>Always glad to talk about ideas, projects and things worth building.</p>
        </div>
      </div>
    </section>
  </main>

  <footer class="site-footer wrap">
    <p>© 2026 Nirmalya Biswas. Built with care in Kolkata.</p>
    <div><a href="#top">Back to top ↑</a> <span class="sep">·</span> <a href="https://github.com/biswasnirmalya48-lgtm/biswasnirmalya48-lgtm" target="_blank" rel="noreferrer">Source</a></div>
  </footer>

  ${cursorCat}

  <script src="./studio.js" defer></script>
</body>
</html>
`;

/* ---------- write outputs ---------- */
await write('assets/hero.svg', heroSvg(sceneCss, heroCss));
await write('assets/footer.svg', footerSvg());
await write('docs/index.html', html);
await write('docs/studio.css', `${sceneCss}\n${studioCss}`);
await write('docs/studio.js', `const PROJECTS = ${JSON.stringify(PROJECTS)};\n\n${studioJs}`);
await write('docs/.nojekyll', '');

console.log('Built assets/hero.svg, assets/footer.svg, docs/index.html, docs/studio.css, docs/studio.js');
