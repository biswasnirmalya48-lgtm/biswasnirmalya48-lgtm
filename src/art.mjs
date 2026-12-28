// Shared vector artwork for the README hero and the interactive studio page.
// The scene is drawn in a 1600 x 1040 coordinate space. Every colour is flat:
// no WebGL, no meshes, no fake depth.

const n = (v) => Number(v.toFixed(1));

const buildingRects = [
  [104, 516, 46, 92],
  [156, 488, 36, 120],
  [198, 540, 48, 68],
  [252, 502, 32, 106],
  [290, 470, 46, 138],
  [342, 530, 40, 78],
  [392, 546, 30, 62],
  [432, 506, 38, 102],
  [476, 480, 52, 128],
  [534, 532, 36, 76],
  [576, 506, 42, 102],
  [624, 540, 46, 68],
];

const starDots = [
  [128, 168, 3, 3.4, 0],
  [196, 232, 2.2, 2.8, -1.2],
  [262, 156, 2.8, 4.1, -2.1],
  [320, 208, 2, 3.1, -0.6],
  [452, 170, 2.5, 3.8, -2.8],
  [494, 272, 2, 2.6, -1.7],
  [626, 302, 2.4, 4.4, -0.3],
  [154, 302, 1.8, 3.3, -2.4],
  [356, 290, 1.8, 3.7, -1.1],
  [648, 166, 2, 2.9, -2.0],
];

const twinkles = [
  [146, 196, 10, 2.4, 0],
  [332, 168, 8, 3.1, -1.5],
  [650, 240, 9, 2.7, -0.8],
];

const twinkleStar = ([x, y, r, dur, delay]) => `
        <path class="sigma" d="M${x} ${y - r} Q${x + 1.5} ${y - 1.5} ${x + r} ${y} Q${x + 1.5} ${y + 1.5} ${x} ${y + r} Q${x - 1.5} ${y + 1.5} ${x - r} ${y} Q${x - 1.5} ${y - 1.5} ${x} ${y - r} Z" fill="#F4D8A5" style="animation-duration:${dur}s;animation-delay:${delay}s"/>`;

const starDot = ([x, y, r, dur, delay]) =>
  `<circle class="twinkle" cx="${x}" cy="${y}" r="${r}" fill="#F6E3BE" style="animation-duration:${dur}s;animation-delay:${delay}s"/>`;

const clockTicks = Array.from({ length: 12 }, (_, i) => {
  const a = (i * Math.PI) / 6;
  const major = i % 3 === 0;
  const r1 = major ? 32 : 37;
  const r2 = 43;
  return `<line x1="${n(866 + Math.sin(a) * r1)}" y1="${n(180 - Math.cos(a) * r1)}" x2="${n(866 + Math.sin(a) * r2)}" y2="${n(180 - Math.cos(a) * r2)}" stroke="#3C2C23" stroke-width="${major ? 5 : 2.5}" stroke-linecap="round" opacity="${major ? 0.85 : 0.45}"/>`;
}).join('');

const cloud = (x, y, scale, fill, opacity, dur, delay, cls = '') => `
        <g transform="translate(${x} ${y}) scale(${scale})">
          <g class="cloud ${cls}" style="animation-duration:${dur}s;animation-delay:${delay}s">
            <path d="M-48 10 C-48 -2 -36 -10 -24 -7 C-18 -22 4 -26 15 -12 C30 -16 43 -7 43 3 C52 3 56 8 56 10 Z" fill="${fill}" opacity="${opacity}"/>
          </g>
        </g>`;

const skyGroup = (name, fillUrl, extra) => `
      <g class="sky sky-${name}">
        <rect x="90" y="122" width="600" height="486" fill="url(#${fillUrl})"/>
        ${extra}
      </g>`;

const sunRays = (cx, cy, color) => {
  const rays = Array.from({ length: 12 }, (_, i) => {
    const a = (i * Math.PI) / 6;
    return `<line x1="${n(cx + Math.cos(a) * 54)}" y1="${n(cy + Math.sin(a) * 54)}" x2="${n(cx + Math.cos(a) * 70)}" y2="${n(cy + Math.sin(a) * 70)}"/>`;
  }).join('');
  return `<g class="sun-rays" style="transform-origin:${cx}px ${cy}px" stroke="${color}" stroke-width="4.5" stroke-linecap="round" opacity=".7">${rays}</g>`;
};

const birds = (items) => items
  .map(([cls, stroke]) => `<g class="bird ${cls}"><g class="bird-wings"><path d="M-17 0 Q-8 -9 0 0 Q8 -9 17 0" fill="none" stroke="${stroke}" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></g></g>`)
  .join('');

const shootingStar = (x, y, dur, delay) => `
          <g transform="translate(${x} ${y})">
            <g class="shooting" style="animation-duration:${dur}s;animation-delay:${delay}s">
              <path d="M0 0 L48 -22" stroke="#F8E8C8" stroke-width="4" stroke-linecap="round" opacity=".8"/>
              <circle cx="0" cy="0" r="3.4" fill="#FFF4DA"/>
            </g>
          </g>`;

export function sceneArt(p = 's', { cycle = false } = {}) {
  const buildings = buildingRects
    .map(([x, y, w, h]) => {
      let extra = '';
      if (x === 290) extra += `<rect x="${x + 10}" y="${y - 14}" width="22" height="14" rx="2"/><line x1="${x + 21}" y1="${y - 14}" x2="${x + 21}" y2="${y - 30}" stroke="#0B1724" stroke-width="3"/>`;
      if (x === 476) extra += `<rect x="${x + 15}" y="${y - 10}" width="20" height="10" rx="2"/>`;
      if (x === 156) extra += `<line x1="${x + 9}" y1="${y}" x2="${x + 9}" y2="${y - 16}" stroke="#0B1724" stroke-width="3"/>`;
      return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2"/>${extra}`;
    })
    .join('');

  const windowDots = buildingRects
    .map(([x, y, w, h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2"/>`)
    .join('');

  const clock = `
    <g class="wall-clock">
      <circle cx="866" cy="180" r="50" fill="#E9DAC6"/>
      <circle cx="866" cy="180" r="50" fill="none" stroke="#5B4030" stroke-width="9"/>
      <circle cx="866" cy="180" r="42" fill="none" stroke="#2B2019" stroke-width="1.5" opacity=".25"/>
      ${clockTicks}
      <g class="clock-hour"><line x1="866" y1="180" x2="836" y2="158" stroke="#2A211C" stroke-width="7" stroke-linecap="round"/></g>
      <g class="clock-minute"><line x1="866" y1="180" x2="896" y2="143" stroke="#2A211C" stroke-width="5" stroke-linecap="round"/></g>
      <g class="clock-second"><line x1="866" y1="196" x2="866" y2="138" stroke="#C85624" stroke-width="3" stroke-linecap="round"/></g>
      <circle cx="866" cy="180" r="6" fill="#C85624"/>
      <circle cx="866" cy="180" r="2.4" fill="#F2E5D3"/>
    </g>`;

  const rootAttrs = cycle ? 'class="scene-art studio hero-cycle"' : 'class="scene-art studio" data-time="night"';
  return `
  <g ${rootAttrs} data-lamp="on">
    <defs>
      <clipPath id="${p}sky-clip"><rect x="90" y="122" width="600" height="486" rx="16"/></clipPath>
      <clipPath id="${p}screen-clip"><rect x="912" y="362" width="436" height="268" rx="14"/></clipPath>

      <linearGradient id="${p}sky-night" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#07131F"/><stop offset="0.56" stop-color="#10283D"/><stop offset="1" stop-color="#24465B"/>
      </linearGradient>
      <linearGradient id="${p}sky-dawn" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#5D4D73"/><stop offset="0.5" stop-color="#D27C73"/><stop offset="1" stop-color="#F6BE8A"/>
      </linearGradient>
      <linearGradient id="${p}sky-day" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#4E9EC7"/><stop offset="0.62" stop-color="#91C9E0"/><stop offset="1" stop-color="#CBE5EC"/>
      </linearGradient>
      <linearGradient id="${p}sky-afternoon" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#3E7FAF"/><stop offset="0.52" stop-color="#8AB6C7"/><stop offset="1" stop-color="#F3D2A2"/>
      </linearGradient>
      <linearGradient id="${p}sky-dusk" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#262856"/><stop offset="0.5" stop-color="#8E4873"/><stop offset="1" stop-color="#F19B63"/>
      </linearGradient>

      <radialGradient id="${p}lamp-ambient" cx="50%" cy="50%" r="50%">
        <stop offset="0" stop-color="#F4B45C" stop-opacity="0.3"/><stop offset="0.55" stop-color="#F0A24A" stop-opacity="0.1"/><stop offset="1" stop-color="#F0A24A" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="${p}lamp-cone" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#F8C26B" stop-opacity="0.5"/><stop offset="1" stop-color="#F5B15A" stop-opacity="0.03"/>
      </linearGradient>
      <radialGradient id="${p}desk-pool" cx="50%" cy="50%" r="50%">
        <stop offset="0" stop-color="#FFD48E" stop-opacity="0.5"/><stop offset="1" stop-color="#FFD48E" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="${p}screen-bloom" cx="50%" cy="50%" r="50%">
        <stop offset="0" stop-color="#F08B4F" stop-opacity="0.26"/><stop offset="1" stop-color="#F08B4F" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="${p}vignette" cx="50%" cy="46%" r="74%">
        <stop offset="0.58" stop-color="#060403" stop-opacity="0"/><stop offset="1" stop-color="#060403" stop-opacity="0.44"/>
      </radialGradient>

      <pattern id="${p}city-win" width="16" height="20" patternUnits="userSpaceOnUse">
        <rect x="3" y="4" width="5" height="7" rx="1" fill="#F5C16B"/>
      </pattern>
    </defs>

    <!-- ROOM -->
    <rect class="room-base" width="1600" height="1040" fill="#1C1612"/>
    <g stroke="#F6E9D8" stroke-width="2" opacity="0.035">
      <line x1="120" y1="52" x2="120" y2="918"/><line x1="320" y1="52" x2="320" y2="918"/>
      <line x1="520" y1="52" x2="520" y2="918"/><line x1="720" y1="52" x2="720" y2="918"/>
      <line x1="920" y1="52" x2="920" y2="918"/><line x1="1120" y1="52" x2="1120" y2="918"/>
      <line x1="1320" y1="52" x2="1320" y2="918"/><line x1="1520" y1="52" x2="1520" y2="918"/>
    </g>
    <g class="lamp-glow">
      <ellipse cx="1402" cy="430" rx="530" ry="440" fill="url(#${p}lamp-ambient)"/>
    </g>
    <rect class="baseboard" x="0" y="918" width="1600" height="16" fill="#2A201A"/>
    <rect class="floor" x="0" y="932" width="1600" height="108" fill="#110D0A"/>
    <ellipse class="rug" cx="1090" cy="994" rx="500" ry="38" fill="#30211A"/>
    <ellipse cx="1090" cy="994" rx="430" ry="27" fill="none" stroke="#C85624" stroke-width="2" opacity=".22"/>

    <!-- WINDOW -->
    <g class="window">
      <rect x="64" y="96" width="652" height="544" rx="34" fill="#2C211A" stroke="#513C2E" stroke-width="4"/>
      <g clip-path="url(#${p}sky-clip)">
        ${skyGroup(
          'night',
          `${p}sky-night`,
          `
          <circle class="moon-halo" cx="574" cy="214" r="84" fill="#F6D9A5" opacity=".1"/>
          <circle cx="574" cy="214" r="44" fill="#F8E8C8"/>
          <circle cx="560" cy="200" r="8" fill="#E8D3AC" opacity=".7"/>
          <circle cx="588" cy="228" r="5" fill="#E8D3AC" opacity=".6"/>
          <circle cx="556" cy="226" r="3" fill="#E8D3AC" opacity=".5"/>
          ${starDots.map(starDot).join('')}
          ${twinkles.map(twinkleStar).join('')}
          ${cloud(206, 246, 0.8, '#7B8EA6', 0.28, 48, -8)}
          ${cloud(432, 322, 0.6, '#7B8EA6', 0.2, 38, -21)}
          ${cycle ? shootingStar(606, 168, 4.2, 0.4) + shootingStar(470, 250, 4.9, 2.6) : ''}`
        )}
        ${skyGroup(
          'dawn',
          `${p}sky-dawn`,
          `
          <circle class="sun-halo" cx="548" cy="500" r="86" fill="#FFD9A6" opacity=".22"/>
          <circle cx="548" cy="500" r="44" fill="#FFE4BA"/>
          ${cloud(204, 262, 0.9, '#F8C7B2', 0.72, 50, -10)}
          ${cloud(486, 196, 0.64, '#FAD6C4', 0.58, 42, -24)}
          ${cycle ? birds([['b1', '#5C3B54'], ['b2', '#6E4A5E']]) : ''}`
        )}
        ${skyGroup(
          'day',
          `${p}sky-day`,
          `
          <circle class="sun-halo" cx="560" cy="200" r="72" fill="#FFF1C8" opacity=".35"/>
          <circle cx="560" cy="200" r="38" fill="#FFE9B5"/>
          ${cloud(180, 258, 0.95, '#FFFFFF', 0.9, 46, -4)}
          ${cloud(474, 210, 0.7, '#FFFFFF', 0.86, 36, -18)}
          ${cloud(598, 326, 0.52, '#FFFFFF', 0.72, 54, -30)}
          ${cycle ? sunRays(560, 200, '#FFF6D8') + birds([['b1', '#274A60'], ['b2', '#31586E'], ['b3', '#274A60']]) : ''}`
        )}
        ${skyGroup(
          'afternoon',
          `${p}sky-afternoon`,
          `
          ${cycle ? sunRays(530, 380, '#FFF1D0') : ''}
          <circle class="sun-halo" cx="530" cy="380" r="86" fill="#FFE2AA" opacity=".28"/>
          <circle cx="530" cy="380" r="44" fill="#FFE6B8"/>
          ${cloud(186, 238, 1.0, '#FFF2E0', 0.85, 50, -6)}
          ${cloud(438, 272, 0.78, '#FFF1DD', 0.78, 39, -20)}
          ${cloud(590, 206, 0.55, '#FFF6EA', 0.65, 56, -31)}
          ${cycle ? birds([['b1', '#544859'], ['b3', '#5E5062']]) : ''}`
        )}
        ${skyGroup(
          'dusk',
          `${p}sky-dusk`,
          `
          <circle class="sun-halo" cx="532" cy="492" r="88" fill="#FFD08A" opacity=".24"/>
          <circle cx="532" cy="492" r="48" fill="#FFD18B"/>
          ${cloud(228, 272, 0.88, '#DE9AA0', 0.55, 48, -12)}
          ${cloud(500, 192, 0.68, '#E9AEA8', 0.48, 40, -26)}
          ${cycle ? birds([['b1', '#33264B'], ['b2', '#46345F']]) : ''}
          <circle class="twinkle" cx="150" cy="176" r="2.4" fill="#F6E3BE" style="animation-duration:3.6s;animation-delay:-1.4s"/>
          <circle class="twinkle" cx="340" cy="200" r="2" fill="#F6E3BE" style="animation-duration:4.2s;animation-delay:-0.6s"/>`
        )}

        <!-- far ridge + city -->
        <path class="ridge" d="M90 592 C160 562 232 584 300 568 C382 550 468 582 558 562 C620 550 660 568 690 560 V608 H90 Z" fill="#0B1724" opacity=".5"/>
        <g class="city-shape" fill="#0B1724">
          ${buildings}
        </g>
        <g class="city-windows" fill="url(#${p}city-win)" opacity=".68">
          ${windowDots}
        </g>
        <g class="city-lights">
          <circle class="flicker" cx="178" cy="558" r="2.4" fill="#FFD48E" style="animation-delay:-0.4s"/>
          <circle class="flicker" cx="306" cy="530" r="2.4" fill="#FFD48E" style="animation-delay:-2.2s"/>
          <circle class="flicker" cx="496" cy="542" r="2.4" fill="#FFD48E" style="animation-delay:-3.6s"/>
          <circle class="flicker" cx="596" cy="562" r="2.2" fill="#FFD48E" style="animation-delay:-1.4s"/>
        </g>

        <!-- paper plane -->
        <g class="plane">
          <animateMotion dur="18s" repeatCount="indefinite" rotate="auto" keyPoints="0;1;1" keyTimes="0;0.5;1" calcMode="linear" path="M 108 286 C 250 204 430 188 690 252"/>
          <animate attributeName="opacity" values="0;1;1;0;0" keyTimes="0;0.06;0.46;0.5;1" dur="18s" repeatCount="indefinite"/>
          <path d="M0 0 L34 8 L12 13 L8 24 L5 14 L0 0 Z" fill="#F5EBDD"/>
          <path d="M12 13 L34 8" stroke="#B9AA95" stroke-width="1.6" fill="none"/>
        </g>

        <!-- glass sheen -->
        <g fill="#FFFFFF" opacity="0.05">
          <path d="M96 122 H212 L120 608 H90 V290 Z"/>
          <path d="M264 122 H296 L204 608 H172 Z"/>
        </g>
      </g>

      <!-- mullions -->
      <rect x="383" y="122" width="14" height="486" fill="#2C211A"/>
      <rect x="90" y="356" width="600" height="14" fill="#2C211A"/>
      <rect x="90" y="122" width="600" height="486" rx="16" fill="none" stroke="#0B0806" stroke-width="4" opacity=".55"/>
      <rect x="52" y="632" width="676" height="24" rx="12" fill="#3B2B22"/>
      <rect x="64" y="634" width="652" height="4" rx="2" fill="#FFFFFF" opacity=".09"/>
    </g>

    <!-- BENCH + CAT -->
    <g class="bench">
      <ellipse cx="390" cy="956" rx="300" ry="20" fill="#080605" opacity=".35"/>
      <rect x="86" y="780" width="600" height="46" rx="22" fill="#95482F"/>
      <path d="M110 790 H662" stroke="#F1B48F" stroke-width="3" stroke-linecap="round" opacity=".25"/>
      <circle cx="160" cy="800" r="4" fill="#713321" opacity=".7"/>
      <circle cx="606" cy="800" r="4" fill="#713321" opacity=".7"/>
      <rect x="72" y="818" width="628" height="108" rx="14" fill="#33251D"/>
      <rect x="88" y="836" width="268" height="70" rx="8" fill="none" stroke="#4C392C" stroke-width="3"/>
      <rect x="372" y="836" width="312" height="70" rx="8" fill="none" stroke="#4C392C" stroke-width="3"/>
      <rect x="204" y="862" width="36" height="8" rx="4" fill="#A27A5C"/>
      <rect x="510" y="862" width="36" height="8" rx="4" fill="#A27A5C"/>
      <rect x="88" y="926" width="24" height="28" rx="5" fill="#1A130F"/>
      <rect x="374" y="926" width="24" height="28" rx="5" fill="#1A130F"/>
      <rect x="660" y="926" width="24" height="28" rx="5" fill="#1A130F"/>
    </g>

    <g class="cat" transform="translate(496 684)">
      <ellipse cx="82" cy="94" rx="74" ry="9" fill="#5C2B1C" opacity=".35"/>
      <g class="cat-tail">
        <path d="M142 72 C 180 82 198 56 182 34" fill="none" stroke="#E8D7C1" stroke-width="17" stroke-linecap="round"/>
        <path d="M182 34" fill="none" stroke="#D6A074" stroke-width="17" stroke-linecap="round" opacity=".8"/>
      </g>
      <g class="cat-breathe">
        <ellipse cx="82" cy="64" rx="64" ry="31" fill="#EADAC5"/>
        <path d="M66 44 C 82 36 104 38 118 48" fill="none" stroke="#D8C2A5" stroke-width="5" stroke-linecap="round" opacity=".65"/>
        <circle cx="33" cy="50" r="25" fill="#F0E3D1"/>
        <path d="M15 38 L11 13 L32 27 Z" fill="#F0E3D1"/>
        <path d="M19 31 L17 19 L27 27 Z" fill="#D9886A"/>
        <path d="M44 30 L55 11 L59 37 Z" fill="#F0E3D1"/>
        <path d="M48 29 L54 19 L56 34 Z" fill="#D9886A"/>
        <path d="M20 50 Q 26 56 32 50" fill="none" stroke="#3A2A21" stroke-width="3" stroke-linecap="round"/>
        <path d="M40 50 Q 46 56 52 50" fill="none" stroke="#3A2A21" stroke-width="3" stroke-linecap="round"/>
        <path d="M34 58 L38 58 L36 62 Z" fill="#C57B62"/>
        <path d="M36 62 Q 33 67 28 65 M36 62 Q 39 67 44 65" fill="none" stroke="#8F6A55" stroke-width="2" stroke-linecap="round"/>
        <path d="M4 54 H16 M6 61 H17 M60 56 H70 M59 63 H69" stroke="#C9A78A" stroke-width="2.5" stroke-linecap="round" opacity=".8"/>
        <ellipse cx="48" cy="84" rx="19" ry="8" fill="#F0E3D1"/>
        <ellipse cx="92" cy="86" rx="17" ry="7" fill="#F0E3D1"/>
      </g>
      <g class="cat-heart">
        <path d="M0 7 C-9 -2 -17 6 0 18 C17 6 9 -2 0 7 Z" fill="#E87852"/>
      </g>
    </g>

    ${cycle ? `<!-- warm afternoon sunbeam on the wall, bench and floor -->
    <path class="sun-patch" d="M452 128 L706 128 L1066 912 L676 912 Z" fill="#FFE3A8"/>` : ''}

    <!-- WALL CLOCK -->
    ${clock}

    <!-- SHELF -->
    <g class="shelf">
      <rect x="1012" y="246" width="528" height="16" rx="8" fill="#7C563D"/>
      <rect x="1012" y="258" width="528" height="6" rx="3" fill="#0B0806" opacity=".28"/>
      <path d="M1062 262 V295 L1090 262 Z" fill="#453026"/>
      <path d="M1462 262 V295 L1490 262 Z" fill="#453026"/>

      <rect x="1044" y="152" width="22" height="94" rx="4" fill="#C45C33"/>
      <path d="M1050 166 H1060 M1050 176 H1060" stroke="#F2D7BA" stroke-width="3" stroke-linecap="round" opacity=".55"/>
      <rect x="1070" y="132" width="20" height="114" rx="4" fill="#E7D8C1"/>
      <path d="M1075 148 V214" stroke="#B9A58D" stroke-width="3" stroke-linecap="round" opacity=".6"/>
      <rect x="1094" y="158" width="26" height="88" rx="4" fill="#3F7067"/>
      <path d="M1101 172 H1113 M1101 182 H1113" stroke="#E7D8C1" stroke-width="3" stroke-linecap="round" opacity=".6"/>
      <rect x="1124" y="140" width="22" height="106" rx="4" fill="#D7A14A"/>
      <rect x="1150" y="168" width="24" height="78" rx="4" fill="#8A5A3F"/>
      <rect x="1178" y="124" width="24" height="122" rx="4" fill="#E9DCC8"/>
      <path d="M1185 142 V214" stroke="#B9A58D" stroke-width="3" stroke-linecap="round" opacity=".55"/>
      <g transform="rotate(14 1204 246)">
        <rect x="1206" y="162" width="24" height="84" rx="4" fill="#B45439"/>
        <path d="M1213 176 H1223" stroke="#F2D7BA" stroke-width="3" stroke-linecap="round" opacity=".55"/>
      </g>

      <!-- trailing plant -->
      <g class="shelf-plant">
        <path d="M1270 246 L1281 200 H1323 L1334 246 Z" fill="#B85D38"/>
        <rect x="1276" y="193" width="52" height="14" rx="6" fill="#CF6E43"/>
        <path d="M1302 194 C 1298 180 1290 172 1286 166 M1304 194 C 1308 176 1316 168 1322 162 M1303 194 C 1302 178 1304 166 1303 156" fill="none" stroke="#5A8268" stroke-width="5" stroke-linecap="round"/>
        <ellipse cx="1283" cy="164" rx="8" ry="15" transform="rotate(-28 1283 164)" fill="#7CA383"/>
        <ellipse cx="1324" cy="160" rx="8" ry="15" transform="rotate(30 1324 160)" fill="#6A9477"/>
        <ellipse cx="1303" cy="152" rx="8" ry="16" fill="#85AB8C"/>
        <g class="vine v1">
          <path d="M1290 246 C 1284 292 1266 322 1250 356" fill="none" stroke="#5A8268" stroke-width="5" stroke-linecap="round"/>
          <ellipse cx="1274" cy="300" rx="7" ry="13" transform="rotate(-38 1274 300)" fill="#7CA383"/>
          <ellipse cx="1256" cy="338" rx="7" ry="13" transform="rotate(-30 1256 338)" fill="#6A9477"/>
          <ellipse cx="1249" cy="370" rx="7" ry="12" transform="rotate(12 1249 370)" fill="#7CA383"/>
        </g>
        <g class="vine v2">
          <path d="M1316 246 C 1326 292 1340 330 1334 374" fill="none" stroke="#5A8268" stroke-width="5" stroke-linecap="round"/>
          <ellipse cx="1330" cy="294" rx="7" ry="13" transform="rotate(34 1330 294)" fill="#6A9477"/>
          <ellipse cx="1339" cy="332" rx="7" ry="12" transform="rotate(24 1339 332)" fill="#85AB8C"/>
          <ellipse cx="1335" cy="366" rx="7" ry="12" transform="rotate(-14 1335 366)" fill="#7CA383"/>
        </g>
      </g>

      <!-- little frame -->
      <g transform="rotate(-3 1425 200)">
        <rect x="1382" y="154" width="86" height="92" rx="6" fill="#EADBC8" stroke="#6C4A35" stroke-width="6"/>
        <circle cx="1425" cy="186" r="18" fill="#D2632F"/>
        <path d="M1394 228 L1425 204 L1456 228" fill="none" stroke="#2B2019" stroke-width="5" stroke-linejoin="round"/>
      </g>
    </g>

    <!-- DESK -->
    <g class="desk">
      <ellipse cx="1140" cy="986" rx="470" ry="26" fill="#090605" opacity=".35"/>
      <rect x="770" y="730" width="26" height="248" rx="4" fill="#3C2A20"/>
      <rect x="1388" y="730" width="154" height="250" rx="8" fill="#3C2A20"/>
      <path d="M1404 770 H1526 M1404 834 H1526 M1404 898 H1526" stroke="#5A4031" stroke-width="3"/>
      <rect x="1448" y="786" width="34" height="8" rx="4" fill="#A27A5C"/>
      <rect x="1448" y="850" width="34" height="8" rx="4" fill="#A27A5C"/>
      <rect x="1448" y="914" width="34" height="8" rx="4" fill="#A27A5C"/>
      <rect x="788" y="736" width="590" height="12" fill="#0D0907" opacity=".24"/>
      <rect x="736" y="692" width="840" height="28" rx="10" fill="#B37A54"/>
      <rect x="742" y="694" width="828" height="6" rx="3" fill="#F1C6A2" opacity=".35"/>
      <rect x="736" y="714" width="840" height="18" rx="9" fill="#7B4F36"/>
    </g>

    <!-- LAMP CONE + POOL -->
    <g class="lamp-glow">
      <path d="M1302 432 L1468 424 L1572 692 L1198 694 Z" fill="url(#${p}lamp-cone)" opacity=".62"/>
      <ellipse cx="1376" cy="696" rx="188" ry="22" fill="url(#${p}desk-pool)"/>
    </g>

    <!-- DESK PLANT -->
    <g class="plant">
      <ellipse cx="812" cy="692" rx="50" ry="8" fill="#4A2A1D" opacity=".5"/>
      <path d="M812 624 C 808 584 808 528 812 482" fill="none" stroke="#4E735D" stroke-width="5" stroke-linecap="round"/>
      <path d="M810 618 C 794 596 780 576 776 552 M814 618 C 832 596 846 574 848 552 M810 622 C 790 606 774 594 764 584 M814 622 C 836 608 852 594 862 586" fill="none" stroke="#4E735D" stroke-width="4" stroke-linecap="round"/>

      <g class="sway leaf-a" style="animation-duration:6.8s">
        <ellipse cx="812" cy="502" rx="19" ry="68" fill="#7CA383"/>
        <path d="M812 562 V444" stroke="#4F735C" stroke-width="3" stroke-linecap="round" opacity=".55"/>
      </g>
      <g class="sway leaf-b" style="transform-origin:812px 618px;animation-duration:7.6s;animation-delay:-2s">
        <ellipse cx="777" cy="548" rx="17" ry="52" transform="rotate(-36 777 548)" fill="#5C866C"/>
        <line x1="796" y1="574" x2="758" y2="522" stroke="#436A55" stroke-width="2.5" stroke-linecap="round" opacity=".5"/>
      </g>
      <g class="sway leaf-c" style="transform-origin:812px 618px;animation-duration:8.2s;animation-delay:-3.4s">
        <ellipse cx="847" cy="545" rx="17" ry="52" transform="rotate(36 847 545)" fill="#8AAE8D"/>
        <line x1="828" y1="572" x2="866" y2="518" stroke="#5D8169" stroke-width="2.5" stroke-linecap="round" opacity=".5"/>
      </g>
      <g class="sway leaf-d" style="transform-origin:812px 620px;animation-duration:6.2s;animation-delay:-1.1s">
        <ellipse cx="762" cy="588" rx="13" ry="36" transform="rotate(-66 762 588)" fill="#8AAE8D"/>
      </g>
      <g class="sway leaf-e" style="transform-origin:812px 620px;animation-duration:6.6s;animation-delay:-2.6s">
        <ellipse cx="864" cy="588" rx="13" ry="36" transform="rotate(62 864 588)" fill="#5C866C"/>
      </g>

      <g class="drops" fill="#BFE2DE">
        <path class="drop" style="animation-delay:.05s" d="M780 500 q-7 10 0 14 q7 -4 0 -14"/>
        <path class="drop" style="animation-delay:.22s" d="M842 520 q-6 9 0 12 q6 -3 0 -12"/>
        <path class="drop" style="animation-delay:.12s" d="M804 476 q-6 9 0 12 q6 -3 0 -12"/>
      </g>

      <path d="M776 632 H850 L842 692 H784 Z" fill="#B75D37"/>
      <path d="M784 646 H844 L838 692 H790 Z" fill="#9E4C2C" opacity=".5"/>
      <rect x="768" y="618" width="90" height="18" rx="8" fill="#D07147"/>
    </g>

    <!-- MONITOR -->
    <g class="monitor">
      <ellipse class="screen-glow" cx="1130" cy="494" rx="300" ry="198" fill="url(#${p}screen-bloom)"/>
      <rect x="1110" y="636" width="40" height="44" fill="#31261F"/>
      <rect x="1054" y="678" width="152" height="15" rx="7.5" fill="#2B211B" stroke="#604A3B" stroke-width="2"/>
      <rect x="894" y="344" width="472" height="304" rx="24" fill="#1B1512" stroke="#5A4639" stroke-width="5"/>
      <rect x="912" y="362" width="436" height="268" rx="14" fill="#14100E"/>
      <g clip-path="url(#${p}screen-clip)">
        <rect x="912" y="362" width="436" height="268" fill="#16110F"/>
        <rect x="912" y="362" width="436" height="36" fill="#211A16"/>
        <circle cx="934" cy="380" r="5" fill="#D96532"/>
        <circle cx="950" cy="380" r="5" fill="#E5B25D"/>
        <circle cx="966" cy="380" r="5" fill="#71977D"/>
        <text x="1000" y="386" class="mono" font-size="15" fill="#9C8877">studio — 48</text>
        <rect x="912" y="398" width="436" height="1.5" fill="#F6EEE3" opacity=".07"/>

        <g class="screen-content">
          <text data-screen="kicker" x="948" y="442" class="sans" font-size="15" font-weight="700" letter-spacing="2.2" fill="#EF8552">STUDIO 48 · KOLKATA</text>
          <text data-screen="title" x="944" y="507" class="sans" font-size="52" font-weight="700" letter-spacing="-1.5" fill="#F6EEE3">hello.</text>
          <text data-screen="line1" x="948" y="551" class="sans" font-size="23" fill="#CBB8A4">I turn small problems into</text>
          <text data-screen="line2" x="948" y="582" class="sans" font-size="23" fill="#CBB8A4">useful software.</text>
          ${cycle ? '<rect class="screen-cursor-blink" x="1130" y="566" width="9" height="19" rx="2" fill="#EF8552"/>' : ''}
          <rect x="948" y="606" width="44" height="5" rx="2.5" fill="#D96532"/>
          <rect x="1000" y="606" width="16" height="5" rx="2.5" fill="#F6EEE3" opacity=".22"/>
          <rect x="1024" y="606" width="16" height="5" rx="2.5" fill="#F6EEE3" opacity=".12"/>
        </g>

        <g class="eq">
          <rect class="eq-bar" x="1270" y="442" width="8" height="18" rx="4" fill="#F6EEE3" opacity=".35"/>
          <rect class="eq-bar" x="1284" y="432" width="8" height="28" rx="4" fill="#F0B25C"/>
          <rect class="eq-bar" x="1298" y="438" width="8" height="22" rx="4" fill="#D96532"/>
          <rect class="eq-bar" x="1312" y="424" width="8" height="36" rx="4" fill="#F0B25C"/>
          <rect class="eq-bar" x="1326" y="434" width="8" height="26" rx="4" fill="#F6EEE3" opacity=".35"/>
        </g>

        <rect class="scan-line" x="912" y="362" width="436" height="2" fill="#F6EEE3" opacity=".07"/>
      </g>
      <circle cx="1130" cy="642" r="2.6" fill="#6C5848"/>
    </g>

    <!-- MUG -->
    <g class="mug">
      <g class="steam-wrap" fill="none" stroke="#F6EEE3" stroke-width="4" stroke-linecap="round">
        <path class="steam" style="animation-delay:0s" d="M884 630 C 874 614 894 602 886 586"/>
        <path class="steam" style="animation-delay:-1.4s" d="M898 632 C 908 616 888 602 898 584"/>
        <path class="steam" style="animation-delay:-2.7s" d="M910 628 C 902 616 916 604 910 592"/>
      </g>
      <path d="M928 656 C 950 656 950 680 928 680" fill="none" stroke="#E8D9C5" stroke-width="8" stroke-linecap="round"/>
      <path d="M862 646 H922 V680 C 922 688 916 694 908 694 H876 C 868 694 862 688 862 680 Z" fill="#EADBC8"/>
      <ellipse cx="892" cy="646" rx="30" ry="6" fill="#C9A78A"/>
      <ellipse cx="892" cy="646" rx="23" ry="3.6" fill="#5A3A28"/>
      <rect x="863" y="665" width="58" height="7" fill="#C86033"/>
    </g>

    <!-- LAMP -->
    <g class="lamp">
      <ellipse cx="1488" cy="690" rx="48" ry="10" fill="#211813" stroke="#6B5140" stroke-width="3"/>
      <path d="M1488 682 C 1488 594 1560 548 1552 444 C 1546 372 1492 338 1424 354" fill="none" stroke="#D9C3A8" stroke-width="9" stroke-linecap="round"/>
      <circle cx="1424" cy="354" r="8" fill="#D9C3A8"/>
      <g transform="rotate(24 1424 354)">
        <path class="shade" d="M1386 350 H1462 L1506 434 H1342 Z" fill="#D06232"/>
        <rect x="1418" y="336" width="12" height="18" rx="5" fill="#D06232"/>
        <ellipse cx="1424" cy="434" rx="82" ry="11" fill="#F7C36A"/>
        <ellipse cx="1424" cy="434" rx="62" ry="7" fill="#FFE2A4" opacity=".9"/>
        <circle class="bulb" cx="1424" cy="438" r="12" fill="#FFE2A4"/>
      </g>
    </g>

    ${cycle ? `<!-- drifting dust in the light + sleepy zzz -->
    <g class="motes" aria-hidden="true">
      <circle class="mote" cx="1336" cy="648" r="3.2" fill="#FFE2B0" style="animation-duration:9s;animation-delay:-1s"/>
      <circle class="mote" cx="1410" cy="608" r="2.6" fill="#FFE2B0" style="animation-duration:11s;animation-delay:-5s"/>
      <circle class="mote" cx="1462" cy="672" r="3" fill="#FFD9A0" style="animation-duration:8s;animation-delay:-6.5s"/>
      <circle class="mote" cx="1290" cy="690" r="2.4" fill="#FFE2B0" style="animation-duration:10s;animation-delay:-3.2s"/>
      <circle class="mote" cx="580" cy="560" r="2.8" fill="#FFE6B8" style="animation-duration:10.5s;animation-delay:-2.4s"/>
      <circle class="mote" cx="620" cy="690" r="2.4" fill="#FFE6B8" style="animation-duration:9.5s;animation-delay:-7.1s"/>
    </g>
    <g class="zzz" aria-hidden="true">
      <text class="z z1 sans" x="646" y="694" font-size="27" font-weight="700" fill="#F4E5D1">z</text>
      <text class="z z2 sans" x="668" y="662" font-size="34" font-weight="700" fill="#F4E5D1">z</text>
      <text class="z z3 sans" x="692" y="624" font-size="42" font-weight="700" fill="#F4E5D1">z</text>
    </g>` : ''}

    <rect width="1600" height="1040" fill="url(#${p}vignette)" pointer-events="none"/>
  </g>`;
}

// 3840 x 1680 README banner. The same studio scene sits in a rounded panel on the right.
// In the hero the scene runs its own 40s loop (morning -> noon -> afternoon -> evening -> night)
// and an outlined cream cat wakes, leaves the cushion, climbs the name and leaps back home.
export function heroSvg(sceneCss = '', heroCss = '') {
  const p = 'h-';
  return `<svg xmlns="http://www.w3.org/2000/svg" width="3840" height="1680" viewBox="0 0 3840 1680" role="img" aria-label="Nirmalya Biswas — small tools, warm ideas. A studio panel cycles by itself from morning to noon, afternoon, evening and night while a cream cat climbs the name and leaps back to its cushion. Open the interactive studio.">
  <title>Nirmalya Biswas — Studio 48</title>
  <defs>
    <radialGradient id="hero-glow" cx="76%" cy="42%" r="72%">
      <stop offset="0" stop-color="#3A271C" stop-opacity=".9"/>
      <stop offset=".55" stop-color="#221812" stop-opacity=".45"/>
      <stop offset="1" stop-color="#17120F" stop-opacity="0"/>
    </radialGradient>
    <pattern id="hero-dots" width="52" height="52" patternUnits="userSpaceOnUse">
      <circle cx="4" cy="4" r="2.2" fill="#F6EEE3" opacity=".075"/>
    </pattern>
    <clipPath id="hero-panel-clip"><rect x="1690" y="214" width="1954" height="1270" rx="56"/></clipPath>
    <linearGradient id="hero-fade" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#17120F" stop-opacity=".9"/><stop offset="1" stop-color="#17120F" stop-opacity="0"/>
    </linearGradient>
  </defs>

  <style>
${sceneCss}
${heroCss}
  </style>

  <rect width="3840" height="1680" rx="64" fill="#17120F"/>
  <rect width="3840" height="1680" rx="64" fill="url(#hero-glow)"/>
  <rect class="hero-cycle-wash" width="3840" height="1680" rx="64" fill="#FF9D5C"/>
  <rect width="3840" height="1680" rx="64" fill="url(#hero-dots)"/>
  <rect x="34" y="34" width="3772" height="1612" rx="46" fill="none" stroke="#F6EEE3" stroke-width="2.5" opacity=".11"/>

  <!-- left: identity -->
  <g class="hero-in hero-eyebrow">
    <circle class="hero-ping" cx="196" cy="233" r="26" fill="none" stroke="#E2713C" stroke-width="2.5" opacity=".4"/>
    <circle cx="196" cy="233" r="12" fill="#E2713C"/>
    <text x="228" y="246" class="sans hero-eyebrow-text">STUDIO 48 · KOLKATA, INDIA</text>
  </g>

  <g class="hero-in hero-name">
    <text x="180" y="602" class="sans" font-size="262" font-weight="700" letter-spacing="-10" fill="#F7EFE4">Nirmalya</text>
    <text x="174" y="896" class="serif" font-size="330" fill="#E67640" letter-spacing="-4">Biswas</text>
  </g>

  <g class="hero-in hero-lines">
    <rect x="196" y="970" width="112" height="6" rx="3" fill="#E67640"/>
    <text x="196" y="1068" class="sans hero-tagline">I turn small problems</text>
    <text x="196" y="1150" class="sans hero-tagline">into useful software.</text>
    <text x="196" y="1242" class="sans hero-meta">B.TECH CSE (AIML) · IEM KOLKATA</text>
  </g>

  <g class="hero-in hero-cta">
    <rect x="196" y="1314" width="668" height="118" rx="59" fill="#F2E6D6"/>
    <text x="248" y="1388" class="sans hero-cta-text">Step into the studio</text>
    <circle cx="798" cy="1373" r="40" fill="#D66331"/>
    <path d="M784 1387 L812 1359 M790 1359 H812 V1381" fill="none" stroke="#F8EFE4" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="908" y="1387" class="sans hero-cta-note">Click the scene to step inside</text>
    <text x="196" y="1574" class="sans hero-footnote">A QUIET CORNER OF THE INTERNET — OPEN ALL NIGHT</text>
  </g>

  <!-- right: the studio scene -->
  <g clip-path="url(#hero-panel-clip)">
    <g transform="translate(1690 214) scale(1.22125)">
      ${sceneArt(p, { cycle: true })}
    </g>
  </g>
  <rect x="1690" y="214" width="1954" height="1270" rx="56" fill="none" stroke="#F6EEE3" stroke-width="3" opacity=".14"/>
  <g clip-path="url(#hero-panel-clip)">
    <rect x="1690" y="214" width="210" height="1270" fill="url(#hero-fade)" opacity=".7"/>
  </g>

  <!-- sparkles -->
  <g transform="translate(1536 398)">
    <g class="hero-sparkle sp-a">
      <path d="M0 -22 Q2 -2 22 0 Q2 2 0 22 Q-2 2 -22 0 Q-2 -2 0 -22 Z" fill="#E8B56A"/>
    </g>
  </g>
  <g transform="translate(1598 1290)">
    <g class="hero-sparkle sp-b">
      <path d="M0 -14 Q1.5 -1.5 14 0 Q1.5 1.5 0 14 Q-1.5 1.5 -14 0 Q-1.5 -1.5 0 -14 Z" fill="#E67640"/>
    </g>
  </g>

  <!-- ambient specks in the dark margin -->
  <g aria-hidden="true">
    <g transform="translate(1518 246)"><g class="hero-sparkle sp-c"><path d="M0 -13 Q1.5 -1.5 13 0 Q1.5 1.5 0 13 Q-1.5 1.5 -13 0 Q-1.5 -1.5 0 -13 Z" fill="#E8B56A"/></g></g>
    <circle class="hero-dot" cx="95" cy="1095" r="5" fill="#E8B56A" style="animation-delay:-1.4s"/>
    <circle class="hero-dot" cx="1460" cy="1518" r="6" fill="#E67640" style="animation-delay:-2.6s"/>
    <circle class="hero-dot" cx="1560" cy="610" r="4" fill="#F7EFE4" style="animation-delay:-.8s"/>
    <circle class="hero-dot" cx="74" cy="268" r="4" fill="#E8B56A" style="animation-delay:-3.4s"/>
    <g transform="translate(1600 1090)"><g class="hero-mote" style="animation-delay:-2s"><path d="M0 -10 Q1 -1 10 0 Q1 1 0 10 Q-1 1 -10 0 Q-1 -1 0 -10 Z" fill="#E8B56A"/></g></g>
    <g transform="translate(1270 1546)"><g class="hero-mote" style="animation-delay:-4.4s;animation-duration:8s"><path d="M0 -9 Q1 -1 9 0 Q1 1 0 9 Q-1 1 -9 0 Q-1 -1 0 -9 Z" fill="#E67640"/></g></g>
  </g>

  <!-- the name climber: sits on the cushion, wakes, climbs the right side of the name, walks across the tops of the letters, leaps home -->
  <g class="name-cat" aria-hidden="true">
    <g transform="translate(2419 1157)">
      <g transform="scale(1.15)">
        <ellipse cx="0" cy="4" rx="46" ry="8" fill="#000000" opacity=".28"/>
        <g class="name-cat-bob">
          <g class="name-cat-tail">
            <path d="M44 -56 C 82 -62 98 -94 78 -116" fill="none" stroke="#2B1D16" stroke-width="20" stroke-linecap="round"/>
            <path d="M44 -56 C 82 -62 98 -94 78 -116" fill="none" stroke="#E8D6C0" stroke-width="14.5" stroke-linecap="round"/>
          </g>
          <g transform="translate(34 -28)"><g class="name-cat-leg l1"><rect x="-6.5" y="0" width="13" height="30" rx="6.5" fill="#F0E3D1" stroke="#2B1D16" stroke-width="2.4"/></g></g>
          <g transform="translate(-27 -28)"><g class="name-cat-leg l2"><rect x="-6.5" y="0" width="13" height="30" rx="6.5" fill="#F0E3D1" stroke="#2B1D16" stroke-width="2.4"/></g></g>
          <g transform="translate(22 -28)"><g class="name-cat-leg l3"><rect x="-6.5" y="0" width="13" height="30" rx="6.5" fill="#E8D6C0" stroke="#2B1D16" stroke-width="2.4"/></g></g>
          <g transform="translate(-40 -28)"><g class="name-cat-leg l4"><rect x="-6.5" y="0" width="13" height="30" rx="6.5" fill="#E8D6C0" stroke="#2B1D16" stroke-width="2.4"/></g></g>
          <ellipse cx="0" cy="-49" rx="57" ry="29" fill="#EADAC5" stroke="#2B1D16" stroke-width="3"/>
          <ellipse cx="-4" cy="-40" rx="37" ry="14" fill="#F4E8D8" opacity=".65"/>
          <path d="M15 -74 Q20 -64 17 -54 M28 -73 Q33 -62 30 -51 M41 -69 Q45 -60 43 -49" fill="none" stroke="#D6BC9D" stroke-width="5" stroke-linecap="round" opacity=".8"/>
          <g transform="translate(-57 -62)">
            <path d="M-20 -10 L-28 -40 L-5 -26 Z" fill="#F0E3D1" stroke="#2B1D16" stroke-width="3" stroke-linejoin="round"/>
            <path d="M-19 -17 L-23 -32 L-10 -25 Z" fill="#D9886A"/>
            <path d="M5 -27 L20 -41 L21 -10 Z" fill="#F0E3D1" stroke="#2B1D16" stroke-width="3" stroke-linejoin="round"/>
            <path d="M9 -28 L17 -35 L17 -20 Z" fill="#D9886A"/>
            <circle cx="0" cy="0" r="25" fill="#F0E3D1" stroke="#2B1D16" stroke-width="3"/>
            <path d="M6 -24 Q21 -21 23 -4 Q13 -8 6 -24 Z" fill="#D99668" opacity=".85"/>
            <ellipse cx="-9" cy="-3" rx="3.2" ry="4.4" fill="#2B1D16"/>
            <ellipse cx="8" cy="-3" rx="3.2" ry="4.4" fill="#2B1D16"/>
            <circle cx="-8" cy="-4.5" r="1" fill="#FFF7EA"/>
            <circle cx="9" cy="-4.5" r="1" fill="#FFF7EA"/>
            <path d="M-3 7 L2 7 L0 10 Z" fill="#C57B62"/>
            <path d="M-1 10 Q-5 15 -11 14 M-1 10 Q3 15 9 14" fill="none" stroke="#6E5040" stroke-width="2.2" stroke-linecap="round"/>
            <path d="M-10 8 L-36 4 M-10 11 L-38 11 M-9 14 L-34 19 M12 8 L32 6 M12 12 L32 14" stroke="#F6EBDD" stroke-width="1.8" stroke-linecap="round" opacity=".55"/>
          </g>
        </g>
      </g>
    </g>
  </g>
</svg>`;
}

// 3840 x 300 closing banner.
export function footerSvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="3840" height="300" viewBox="0 0 3840 300" role="img" aria-label="Have a small problem worth solving? Say hello at biswasnirmalya48@gmail.com">
  <title>Have a small problem worth solving? Say hello.</title>
  <style>
    .sans { font-family: ui-sans-serif, -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Helvetica Neue', Arial, sans-serif; }
  </style>
  <rect width="3840" height="300" rx="52" fill="#17120F"/>
  <rect x="26" y="26" width="3788" height="248" rx="34" fill="none" stroke="#F6EEE3" stroke-width="2.5" opacity=".1"/>
  <circle cx="176" cy="150" r="40" fill="#D66331"/>
  <path d="M176 132 Q178 148 194 150 Q178 152 176 168 Q174 152 158 150 Q174 148 176 132 Z" fill="#F8EFE4"/>
  <text x="252" y="174" class="sans" font-size="72" font-weight="600" letter-spacing="-1" fill="#F5ECDF">Have a small problem worth solving?</text>
  <line x1="1960" y1="150" x2="2480" y2="150" stroke="#F5ECDF" stroke-width="2.5" stroke-dasharray="4 14" stroke-linecap="round" opacity=".3"/>
  <text x="3612" y="112" class="sans" font-size="26" font-weight="700" letter-spacing="6" text-anchor="end" fill="#9C8572">SAY HELLO</text>
  <text x="3612" y="178" class="sans" font-size="52" font-weight="500" text-anchor="end" fill="#EDB25E">biswasnirmalya48@gmail.com</text>
  <circle cx="3672" cy="161" r="36" fill="#D66331"/>
  <path d="M3659 174 L3685 148 M3664 148 H3685 V169" fill="none" stroke="#F8EFE4" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;
}

