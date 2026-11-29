// Inline SVG icon set (stroke icons, currentColor).
const s = (body, vb = '0 0 24 24') => `<svg viewBox="${vb}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;

export const ICON = {
  play: s('<path d="M7 4l13 8-13 8z" fill="currentColor" stroke="none"/>'),
  gear: s('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>'),
  back: s('<path d="M15 18l-6-6 6-6"/>'),
  lock: s('<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>'),
  star: s('<path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z" fill="currentColor" stroke="none"/>'),
  trophy: s('<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"/>'),
  target: s('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/>'),
  wave: s('<path d="M2 15c3 0 3-5 6.5-5S12 18 15.5 18 19 10 22 10"/><path d="M2 20c3 0 3-3 6.5-3s3.5 3 7 3"/>'),
  infinity: s('<path d="M18.2 8.4C21.4 8.4 23 10.2 23 12s-1.6 3.6-4.8 3.6C14.2 15.6 9.8 8.4 5.8 8.4 2.6 8.4 1 10.2 1 12s1.6 3.6 4.8 3.6c4 0 8.4-7.2 12.4-7.2z"/>'),
  calendar: s('<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/><circle cx="12" cy="15" r="1.5" fill="currentColor"/>'),
  knife: s('<path d="M3 21l7-7"/><path d="M10 14L21 3c-1 6-4 10-8 13z" fill="currentColor" fill-opacity=".25"/>'),
  crate: s('<path d="M3 8l9-5 9 5v8l-9 5-9-5z"/><path d="M3 8l9 5 9-5M12 13v8"/>'),
  list: s('<path d="M9 6h12M9 12h12M9 18h12"/><path d="M4 6l1 1 2-2M4 12l1 1 2-2M4 18l1 1 2-2"/>'),
  chart: s('<path d="M3 21h18"/><rect x="5" y="11" width="3" height="7"/><rect x="10.5" y="6" width="3" height="12"/><rect x="16" y="13" width="3" height="5"/>'),
  check: s('<path d="M5 12l5 5 9-11"/>'),
  refresh: s('<path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/>'),
  flag: s('<path d="M5 21V4M5 4h12l-2 4 2 4H5"/>'),
  home: s('<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/>'),
  next: s('<path d="M5 4l10 8-10 8z" fill="currentColor" stroke="none"/><path d="M19 5v14"/>'),
  bolt: s('<path d="M13 2L4 14h7l-1 8 9-12h-7z" fill="currentColor" stroke="none"/>'),
  eye: s('<path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z"/><circle cx="12" cy="12" r="3"/>'),
  pause: s('<rect x="6" y="4" width="4" height="16" rx="1" fill="currentColor"/><rect x="14" y="4" width="4" height="16" rx="1" fill="currentColor"/>'),
  glove: s('<path d="M7 11V5a1.5 1.5 0 0 1 3 0v5M10 10V3.5a1.5 1.5 0 0 1 3 0V10M13 10V4.5a1.5 1.5 0 0 1 3 0V11M16 11V7.5a1.5 1.5 0 0 1 3 0V14a7 7 0 0 1-7 7h-1a6 6 0 0 1-5-3l-3-5a1.5 1.5 0 0 1 2.5-1.6L7 13"/>'),
  gift: s('<rect x="3" y="8" width="18" height="13" rx="1"/><path d="M3 12h18M12 8v13M12 8c-2-4-6-4-6-1.5S9 8 12 8zM12 8c2-4 6-4 6-1.5S15 8 12 8z"/>'),
  ad: s('<rect x="2" y="5" width="20" height="14" rx="3"/><path d="M10 9l5 3-5 3z" fill="currentColor"/>'),
  sound: s('<path d="M11 5L6 9H2v6h4l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/>'),
  monitor: s('<rect x="2" y="4" width="20" height="13" rx="2"/><path d="M8 21h8M12 17v4"/>'),
  keyboard: s('<rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10"/>'),
  phone: s('<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>'),
  user: s('<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>'),
  trash: s('<path d="M3 6h18M8 6V4h8v2M6 6l1 15h10l1-15"/>'),
  grid: s('<rect x="3.5" y="3.5" width="7" height="7"/><rect x="13.5" y="3.5" width="7" height="7"/><rect x="3.5" y="13.5" width="7" height="7"/><rect x="13.5" y="13.5" width="7" height="7"/>'),
  arrow: s('<path d="M4 12h15M13 6l6 6-6 6"/>', '0 0 24 24').replace('stroke-width="2"', 'stroke-width="2.6"'),
  core: s('<path d="M12 2l8 5v10l-8 5-8-5V7z"/><path d="M12 8l4 2.5v4L12 17l-4-2.5v-4z" fill="currentColor"/>'),
};

// Simple knife silhouettes for inventory cards (filled with skin pattern).
export const KNIFE_SVG = {
  tactical: 'M8 60 L70 54 Q96 50 120 40 Q104 58 74 62 L74 66 L8 66 Z',
  talon: 'M30 70 Q14 60 22 48 Q30 40 40 50 Q60 36 104 22 Q86 46 52 60 Q44 66 30 70 Z M26 54 a6 6 0 1 0 0.1 0',
  balisong: 'M6 58 L66 56 L66 64 L6 66 Z M66 56 L104 52 L118 58 L104 64 L66 64 Z',
  bayonet: 'M6 58 L46 57 L46 52 L50 52 L50 56 L106 54 L122 59 L106 64 L50 63 L50 67 L46 67 L46 62 L6 62 Z',
  kukri: 'M8 64 L52 60 Q80 62 98 46 Q116 34 120 44 Q112 66 80 70 L52 68 L8 68 Z',
  cleaver: 'M8 62 L52 60 L52 40 L118 38 L120 66 L52 68 L52 66 L8 66 Z',
  kunai: 'M14 60 a7 7 0 1 0 0.1 0 M21 60 L64 58 L64 54 L70 54 Q96 52 118 60 Q96 68 70 66 L64 66 L64 62 L21 62 Z',
  gloves: 'M40 84 L40 48 Q40 40 46 40 Q52 40 52 48 L52 30 Q52 22 58 22 Q64 22 64 30 L64 26 Q64 18 70 18 Q76 18 76 26 L76 32 Q76 26 82 26 Q88 26 88 34 L88 64 Q88 84 70 88 L52 88 Q44 88 40 84 Z',
};

export function itemSVG(weapon, swatchURL, id) {
  const path = KNIFE_SVG[weapon] || KNIFE_SVG.tactical;
  const pid = 'p' + id;
  const vb = weapon === 'gloves' ? '20 10 88 86' : '0 20 128 60';
  return `<svg viewBox="${vb}" xmlns="http://www.w3.org/2000/svg">
    <defs><pattern id="${pid}" patternUnits="userSpaceOnUse" width="128" height="128"><image href="${swatchURL}" width="128" height="128" preserveAspectRatio="none"/></pattern>
    <linearGradient id="g${pid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".45"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></linearGradient></defs>
    <path d="${path}" fill="url(#${pid})" stroke="rgba(255,255,255,.55)" stroke-width="1.2" fill-rule="evenodd"/>
    <path d="${path}" fill="url(#g${pid})" fill-rule="evenodd"/>
  </svg>`;
}

export function crateSVG(color, id) {
  return `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="ct${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${color}"/><stop offset="1" stop-color="#0b1424"/></linearGradient>
      <linearGradient id="cs${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d2a44"/><stop offset="1" stop-color="#0a101c"/></linearGradient>
    </defs>
    <path d="M60 14 L104 36 L60 58 L16 36 Z" fill="url(#ct${id})" stroke="#fff" stroke-opacity=".35"/>
    <path d="M16 36 L60 58 L60 106 L16 84 Z" fill="url(#cs${id})" stroke="#fff" stroke-opacity=".2"/>
    <path d="M104 36 L60 58 L60 106 L104 84 Z" fill="#0d1628" stroke="#fff" stroke-opacity=".2"/>
    <path d="M16 52 L60 74 L104 52" stroke="${color}" stroke-width="3" fill="none"/>
    <path d="M38 25 L82 47 L82 62" stroke="#fff" stroke-opacity=".5" stroke-width="3" fill="none"/>
    <circle cx="60" cy="80" r="7" fill="${color}"/>
    <path d="M60 76 v8 M56 80 h8" stroke="#0b1424" stroke-width="2"/>
  </svg>`;
}
