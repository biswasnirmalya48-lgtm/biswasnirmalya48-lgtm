// Hero-only art: a brass ceiling hook with a twisted rope, and two high-detail
// vector poses of the cream studio cat (standing on the ground, and climbing the rope).

export const heroCatDefs = `
    <radialGradient id="h-cat-shadow" cx="50%" cy="50%" r="50%">
      <stop offset="0" stop-color="#000000" stop-opacity=".46"/><stop offset=".65" stop-color="#000000" stop-opacity=".2"/><stop offset="1" stop-color="#000000" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="h-cat-fur" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#FBF3E7"/><stop offset=".5" stop-color="#F0E2CD"/><stop offset="1" stop-color="#D8BE9C"/>
    </linearGradient>
    <linearGradient id="h-cat-fur-far" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#D9C1A3"/><stop offset="1" stop-color="#B08F6C"/>
    </linearGradient>
    <linearGradient id="h-cat-tail-g" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#EFE0CA"/><stop offset=".55" stop-color="#F6ECDC"/><stop offset="1" stop-color="#D9BE9C"/>
    </linearGradient>
    <linearGradient id="h-cat-patch" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#EDB98C"/><stop offset="1" stop-color="#C8824F"/>
    </linearGradient>
    <linearGradient id="h-cat-ear-in" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#E3A184"/><stop offset="1" stop-color="#C27458"/>
    </linearGradient>
    <radialGradient id="h-cat-eye" cx="42%" cy="38%" r="68%">
      <stop offset="0" stop-color="#E4E7A6"/><stop offset=".5" stop-color="#A3B468"/><stop offset="1" stop-color="#5A6F34"/>
    </radialGradient>
    <radialGradient id="h-cat-nose" cx="45%" cy="32%" r="70%">
      <stop offset="0" stop-color="#F0B3A0"/><stop offset="1" stop-color="#C2735F"/>
    </radialGradient>
    <linearGradient id="h-brass" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#F5D089"/><stop offset=".5" stop-color="#BE8338"/><stop offset="1" stop-color="#7C4F1F"/>
    </linearGradient>
    <pattern id="h-rope-twist" width="20" height="18" patternUnits="userSpaceOnUse">
      <rect width="20" height="18" fill="#C99B5D"/>
      <path d="M -3 16 L 23 -6" stroke="#885C2F" stroke-width="4" stroke-linecap="round"/>
      <path d="M -3 10 L 23 -12" stroke="#EBC994" stroke-width="2" stroke-linecap="round" opacity=".85"/>
    </pattern>
    <clipPath id="h-head-clip"><circle cx="0" cy="0" r="27.5"/></clipPath>`;

const catHead = `
      <path d="M -24 -11 L -30 -42 Q -31 -48 -25 -45 L -6 -29 Z" fill="url(#h-cat-fur)" stroke="#2B1D16" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M -22 -18 L -25 -35 L -12 -27 Z" fill="url(#h-cat-ear-in)"/>
      <path d="M -21 -30 L -16 -34 M -18 -25 L -12 -29" fill="none" stroke="#FBF2E4" stroke-width="2" stroke-linecap="round" opacity=".9"/>
      <path d="M 5 -29 L 11 -49 Q 13 -55 18 -50 L 29 -19 Z" fill="url(#h-cat-fur)" stroke="#2B1D16" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M 11 -31 L 15 -43 L 23 -25 Z" fill="url(#h-cat-ear-in)"/>
      <path d="M 14 -38 L 16 -45 M 18 -34 L 22 -40" fill="none" stroke="#FBF2E4" stroke-width="2" stroke-linecap="round" opacity=".85"/>
      <circle cx="0" cy="0" r="27.5" fill="url(#h-cat-fur)" stroke="#2B1D16" stroke-width="3.2"/>
      <g clip-path="url(#h-head-clip)">
        <path d="M 8 -29 Q 24 -23 28 -2 Q 29 12 19 25 Q 14 8 8 -29 Z" fill="url(#h-cat-patch)" opacity=".92"/>
        <path d="M 13 -23 Q 20 -17 22 -6" fill="none" stroke="#F4CAA2" stroke-width="2" stroke-linecap="round" opacity=".55"/>
        <path d="M -11 -24 Q -9 -17 -10 -11 M -3 -25 Q -1 -18 -2 -12 M 5 -24 Q 7 -17 6 -11" fill="none" stroke="#C79C70" stroke-width="3.4" stroke-linecap="round" opacity=".5"/>
        <ellipse cx="0" cy="20" rx="21" ry="8" fill="#C9A27A" opacity=".3"/>
        <path d="M -30 -18 Q -16 -31 6 -30" fill="none" stroke="#FFF8EC" stroke-width="2.6" stroke-linecap="round" opacity=".5"/>
      </g>
      <path d="M -27 4 Q -35 8 -31 13 Q -37 17 -30 21 Q -26 26 -18 24 L -21 12 Z" fill="url(#h-cat-fur)" stroke="#2B1D16" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M 27 4 Q 35 8 31 13 Q 37 17 30 21 Q 26 26 18 24 L 21 12 Z" fill="url(#h-cat-fur)" stroke="#2B1D16" stroke-width="2.8" stroke-linejoin="round"/>
      <ellipse cx="-9" cy="9" rx="8.5" ry="6.4" fill="#FCF5E9" opacity=".85"/>
      <ellipse cx="4" cy="10" rx="8" ry="6" fill="#FCF5E9" opacity=".8"/>
      <path d="M -11.5 4.5 L -2.5 4.5 L -7 9.5 Z" fill="url(#h-cat-nose)" stroke="#8A5546" stroke-width="1.4" stroke-linejoin="round"/>
      <path d="M -7 9.5 V 12.5 M -7 12.5 Q -11 16.5 -16.5 14.5 M -7 12.5 Q -3 16.5 2.5 14.5" fill="none" stroke="#4C3226" stroke-width="2.2" stroke-linecap="round"/>
      <ellipse cx="-14.5" cy="-1.5" rx="6.5" ry="7.4" fill="url(#h-cat-eye)" stroke="#2B1D16" stroke-width="2.3"/>
      <ellipse cx="1.5" cy="-1" rx="6.2" ry="7.2" fill="url(#h-cat-eye)" stroke="#2B1D16" stroke-width="2.3"/>
      <ellipse cx="-15.8" cy="-1.3" rx="2.3" ry="5.4" fill="#1A130F"/>
      <ellipse cx="0.2" cy="-0.8" rx="2.2" ry="5.2" fill="#1A130F"/>
      <circle cx="-17.4" cy="-3.6" r="1.7" fill="#FFFDF6"/>
      <circle cx="-1.2" cy="-3.2" r="1.6" fill="#FFFDF6"/>
      <circle cx="-13.6" cy="2" r=".8" fill="#FFFDF6" opacity=".7"/>
      <circle cx="2.4" cy="2.2" r=".8" fill="#FFFDF6" opacity=".7"/>
      <path d="M -21 -4 L -24 -6 M -5 -4 L -2 -6" fill="none" stroke="#2B1D16" stroke-width="2" stroke-linecap="round" opacity=".7"/>
      <path d="M -15 6 Q -29 2 -43 3 M -15 10 Q -31 10 -46 12 M -14 13 Q -27 17 -40 21" fill="none" stroke="#FFF9EE" stroke-width="1.8" stroke-linecap="round" opacity=".85"/>
      <path d="M 4 7 Q 20 3 34 4 M 5 11 Q 21 11 36 13 M 4 14 Q 17 18 29 23" fill="none" stroke="#FFF9EE" stroke-width="1.8" stroke-linecap="round" opacity=".75"/>
      <path d="M -13 -13 Q -20 -21 -28 -23 M -9 -15 Q -14 -24 -20 -28" fill="none" stroke="#FFF9EE" stroke-width="1.5" stroke-linecap="round" opacity=".7"/>`;

const ropePaw = (cls, x, y, rot) => `<g transform="translate(${x} ${y}) rotate(${rot})"><g class="${cls}">
        <ellipse cx="0" cy="0" rx="9.8" ry="7" fill="#F6EBDB" stroke="#2B1D16" stroke-width="2.7"/>
        <path d="M -3 -3.5 V 3.5 M 2 -3.8 V 3.8" fill="none" stroke="#2B1D16" stroke-width="1.8" stroke-linecap="round"/>
        <path d="M 8 -3 L 11.5 -4.2 M 8.5 1 L 12 1.6 M 6.5 4.8 L 9.6 6.6" fill="none" stroke="#E9D6BC" stroke-width="2" stroke-linecap="round"/>
      </g></g>`;

export const nameRopeSvg = `
  <!-- brass ceiling hook and twisted climbing rope -->
  <g class="name-rope" aria-hidden="true">
    <rect x="1176" y="30" width="40" height="13" rx="5" fill="url(#h-brass)" stroke="#3A2410" stroke-width="2.4"/>
    <circle cx="1184" cy="36.5" r="2.2" fill="#5C3B18"/><circle cx="1208" cy="36.5" r="2.2" fill="#5C3B18"/>
    <rect x="1190" y="42" width="12" height="10" rx="2" fill="url(#h-brass)" stroke="#3A2410" stroke-width="2.2"/>
    <circle cx="1196" cy="62" r="12" fill="none" stroke="#3A2410" stroke-width="8"/>
    <circle cx="1196" cy="62" r="12" fill="none" stroke="url(#h-brass)" stroke-width="4.6"/>
    <path d="M 1200 68 V 1330" fill="none" stroke="#000000" stroke-width="17" stroke-linecap="round" opacity=".3"/>
    <path d="M 1196 68 V 1326" fill="none" stroke="#35210F" stroke-width="19" stroke-linecap="round"/>
    <path d="M 1196 68 V 1326" fill="none" stroke="url(#h-rope-twist)" stroke-width="15" stroke-linecap="round"/>
    <path d="M 1192.5 70 V 1324" fill="none" stroke="#F3D6A4" stroke-width="2" stroke-linecap="round" opacity=".55"/>
    <path d="M 1201 70 V 1324" fill="none" stroke="#4E3117" stroke-width="3.4" stroke-linecap="round" opacity=".4"/>
    <rect x="1184" y="66" width="24" height="15" rx="7" fill="url(#h-rope-twist)" stroke="#35210F" stroke-width="3.2"/>
    <circle cx="1196" cy="1320" r="13.5" fill="url(#h-rope-twist)" stroke="#35210F" stroke-width="3.4"/>
    <path d="M 1186 1314 Q 1196 1322 1206 1314 M 1185 1324 Q 1196 1318 1207 1324" fill="none" stroke="#6E4A24" stroke-width="2.6" stroke-linecap="round" opacity=".8"/>
    <path d="M 1190 1333 Q 1187 1348 1182 1359 M 1195 1334 Q 1194 1350 1193 1362 M 1200 1334 Q 1202 1350 1204 1360 M 1205 1332 Q 1209 1346 1212 1355" fill="none" stroke="#C99B5D" stroke-width="4.2" stroke-linecap="round"/>
    <path d="M 1190 1333 Q 1187 1348 1182 1359 M 1195 1334 Q 1194 1350 1193 1362 M 1200 1334 Q 1202 1350 1204 1360 M 1205 1332 Q 1209 1346 1212 1355" fill="none" stroke="#7A5228" stroke-width="1.6" stroke-linecap="round" opacity=".7"/>
  </g>`;

export const tripCatSvg = `
  <!-- the climber, standing pose: wakes on the cushion, hops down, walks to the rope, crosses the name -->
  <g transform="translate(2419 1157)">
  <g class="trip-cat" aria-hidden="true">
    <g class="trip-bob">
      <ellipse class="trip-shadow" cx="4" cy="5" rx="74" ry="10.5" fill="url(#h-cat-shadow)"/>
      <g class="trip-tail">
        <path d="M 44 -56 C 84 -60 106 -90 91 -119 C 87 -127 77 -126 75 -118" fill="none" stroke="#2B1D16" stroke-width="20" stroke-linecap="round"/>
        <path d="M 44 -56 C 84 -60 106 -90 91 -119 C 87 -127 77 -126 75 -118" fill="none" stroke="url(#h-cat-tail-g)" stroke-width="14" stroke-linecap="round"/>
        <path d="M 62 -70 Q 69 -66 77 -64 M 77 -90 Q 86 -88 95 -93 M 91 -111 Q 98 -111 103 -103" fill="none" stroke="#C79B6E" stroke-width="4" stroke-linecap="round" opacity=".55"/>
        <path d="M 85 -122 Q 78 -130 70 -125 M 94 -121 Q 92 -129 84 -131" fill="none" stroke="#FBF2E4" stroke-width="2.6" stroke-linecap="round" opacity=".8"/>
      </g>
      <g transform="translate(-28 -34)"><g class="trip-leg l2">
        <rect x="-7" y="0" width="14" height="38" rx="7" fill="url(#h-cat-fur-far)" stroke="#2B1D16" stroke-width="2.8"/>
        <ellipse cx="-1" cy="36" rx="9.5" ry="6.2" fill="#D9C1A3" stroke="#2B1D16" stroke-width="2.5"/>
      </g></g>
      <g transform="translate(28 -34)"><g class="trip-leg l3">
        <rect x="-7" y="0" width="14" height="38" rx="7" fill="url(#h-cat-fur-far)" stroke="#2B1D16" stroke-width="2.8"/>
        <ellipse cx="-1" cy="36" rx="9.5" ry="6.2" fill="#D9C1A3" stroke="#2B1D16" stroke-width="2.5"/>
      </g></g>
      <g transform="translate(-42 -34)"><g class="trip-leg l4">
        <rect x="-7" y="0" width="14" height="38" rx="7" fill="url(#h-cat-fur)" stroke="#2B1D16" stroke-width="2.8"/>
        <ellipse cx="-1" cy="36" rx="10" ry="6.6" fill="#F8EEDF" stroke="#2B1D16" stroke-width="2.6"/>
        <path d="M -5 38 V 41 M 1 38 V 41.5" fill="none" stroke="#2B1D16" stroke-width="1.8" stroke-linecap="round"/>
        <path d="M -8 40.5 L -11 41.6 M 4 40.6 L 7 41.6" fill="none" stroke="#F6E7D2" stroke-width="1.8" stroke-linecap="round"/>
      </g></g>
      <g transform="translate(44 -34)"><g class="trip-leg l1">
        <rect x="-7" y="0" width="14" height="38" rx="7" fill="url(#h-cat-fur)" stroke="#2B1D16" stroke-width="2.8"/>
        <ellipse cx="-1" cy="36" rx="10" ry="6.6" fill="#F8EEDF" stroke="#2B1D16" stroke-width="2.6"/>
        <path d="M -5 38 V 41 M 1 38 V 41.5" fill="none" stroke="#2B1D16" stroke-width="1.8" stroke-linecap="round"/>
        <path d="M -8 40.5 L -11 41.6 M 4 40.6 L 7 41.6" fill="none" stroke="#F6E7D2" stroke-width="1.8" stroke-linecap="round"/>
      </g></g>
      <ellipse cx="0" cy="-54" rx="62" ry="31" fill="url(#h-cat-fur)" stroke="#2B1D16" stroke-width="3.2"/>
      <ellipse cx="-8" cy="-39" rx="40" ry="14" fill="#FCF5E9" opacity=".55"/>
      <ellipse cx="8" cy="-69" rx="46" ry="11" fill="#C9A27A" opacity=".3"/>
      <ellipse cx="34" cy="-42" rx="20" ry="18" fill="#C9A27A" opacity=".28"/>
      <path d="M -14 -83 Q -6 -74 -4 -64 M 8 -85 Q 15 -76 17 -65 M 30 -83 Q 38 -75 40 -65 M 50 -76 Q 57 -69 59 -60" fill="none" stroke="#BE9166" stroke-width="4.6" stroke-linecap="round" opacity=".5"/>
      <path d="M 58 -40 Q 52 -30 42 -26" fill="none" stroke="#BE9166" stroke-width="4.2" stroke-linecap="round" opacity=".4"/>
      <path d="M -58 -32 Q -68 -26 -62 -20 Q -68 -15 -60 -11 Q -62 -4 -52 -8" fill="none" stroke="#FCF5E9" stroke-width="4" stroke-linecap="round" opacity=".85"/>
      <g transform="translate(-60 -76)">${catHead}</g>
    </g>
  </g>
  </g>`;

export const ropeCatSvg = `
  <!-- the climber, rope pose: hugs the rope, hauls up against gravity, slips once, climbs down and drops home -->
  <g class="rope-cat" aria-hidden="true">
    <g class="rope-sway">
      <g class="rope-tail">
        <path d="M -32 34 C -54 44 -64 68 -48 92" fill="none" stroke="#2B1D16" stroke-width="19" stroke-linecap="round"/>
        <path d="M -32 34 C -54 44 -64 68 -48 92" fill="none" stroke="url(#h-cat-tail-g)" stroke-width="13.5" stroke-linecap="round"/>
        <path d="M -45 48 Q -52 52 -57 59 M -57 68 Q -55 76 -49 81" fill="none" stroke="#C79B6E" stroke-width="4" stroke-linecap="round" opacity=".55"/>
        <path d="M -52 92 Q -45 97 -40 92 M -47 85 Q -40 89 -35 85" fill="none" stroke="#FBF2E4" stroke-width="2.4" stroke-linecap="round" opacity=".8"/>
      </g>
      <path d="M -26 22 Q -10 22 0 24 M -30 36 Q -10 40 0 46" fill="none" stroke="#2B1D16" stroke-width="19" stroke-linecap="round"/>
      <path d="M -26 22 Q -10 22 0 24 M -30 36 Q -10 40 0 46" fill="none" stroke="url(#h-cat-fur)" stroke-width="13" stroke-linecap="round"/>
      <ellipse cx="-20" cy="0" rx="25" ry="43" transform="rotate(-3 -20 0)" fill="url(#h-cat-fur)" stroke="#2B1D16" stroke-width="3.2"/>
      <ellipse cx="-9" cy="3" rx="8.5" ry="30" fill="#FCF5E9" opacity=".55"/>
      <ellipse cx="-34" cy="0" rx="9" ry="34" fill="#C9A27A" opacity=".4"/>
      <path d="M -38 -22 Q -30 -18 -26 -10 M -42 -2 Q -33 0 -28 6 M -38 20 Q -30 20 -25 26" fill="none" stroke="#BE9166" stroke-width="4.4" stroke-linecap="round" opacity=".5"/>
      <path d="M -24 -36 Q -14 -32 -8 -36 Q -16 -28 -22 -30" fill="#FCF5E9" opacity=".85"/>
      <path d="M 0 -50 V 54" fill="none" stroke="#35210F" stroke-width="18" stroke-linecap="round"/>
      <path d="M 0 -50 V 54" fill="none" stroke="url(#h-rope-twist)" stroke-width="14" stroke-linecap="round"/>
      <path d="M -3.5 -50 V 54" fill="none" stroke="#F1D3A0" stroke-width="1.8" stroke-linecap="round" opacity=".5"/>
      <path d="M 4 -50 V 54" fill="none" stroke="#4E3117" stroke-width="3" stroke-linecap="round" opacity=".4"/>
      ${ropePaw('rope-paw paw-h1', 7, 22, -14)}
      ${ropePaw('rope-paw paw-h2', 7, 44, -10)}
      <g transform="translate(-2 -22)"><g class="rope-arm arm-a">
        <path d="M 0 0 Q 3 -6 5 -12" fill="none" stroke="#2B1D16" stroke-width="17" stroke-linecap="round"/>
        <path d="M 0 0 Q 3 -6 5 -12" fill="none" stroke="url(#h-cat-fur)" stroke-width="11.5" stroke-linecap="round"/>
        ${ropePaw('', 8, -16, -20)}
      </g></g>
      <g transform="translate(-3 -8)"><g class="rope-arm arm-b">
        <path d="M 0 0 Q 3 -2 6 -4" fill="none" stroke="#2B1D16" stroke-width="17" stroke-linecap="round"/>
        <path d="M 0 0 Q 3 -2 6 -4" fill="none" stroke="url(#h-cat-fur-far)" stroke-width="11.5" stroke-linecap="round"/>
        ${ropePaw('', 8, -8, -16)}
      </g></g>
      <g transform="translate(-16 -62) rotate(-8)"><g transform="scale(-1 1)">${catHead}</g></g>
    </g>
  </g>`;
