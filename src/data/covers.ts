// One drawn cover for every guide and calculator, all in the same look. 320 x 180, scales to any size.
// Each one is a small SVG string. Shown by <Cover> (src/components/site/Cover.tsx).
import { BOOKS } from './books';
import { PLAYS } from './plays';

type N = number | string;
type BookId = keyof typeof BOOKS;

/** Shared colors and clips. <CoverDefs> puts them on a page once. */
export const COVER_DEFS: string = `${[
  ['g', '#fde68a', '#fbbf24', '#d97706'],
  ['s', '#e3e7ee', '#b4bcc8', '#8a94a3'],
  ['b', '#f1b886', '#c9824c', '#9a5a2c'],
  ['c', '#a5f3fc', '#22d3ee', '#0e7490'],
]
  .map(
    ([i, a, b, c]) =>
      `<linearGradient id="k-${i}" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${a}"/><stop offset=".55" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></linearGradient>`,
  )
  .join('')}${[
  ['g', '#6b4e12', '#2f230a'],
  ['s', '#5a6474', '#262c37'],
  ['b', '#7a4a2a', '#2e1c10'],
  ['c', '#0f5f78', '#08222e'],
  ['n', '#1c2b47', '#0d1422'],
]
  .map(([i, a, b]) => `<linearGradient id="d-${i}" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`)
  .join(
    '',
  )}<linearGradient id="k-f" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#22d3ee" stop-opacity=".5"/><stop offset="1" stop-color="#22d3ee" stop-opacity="0"/></linearGradient><clipPath id="k-r" clipPathUnits="objectBoundingBox"><rect width="1" height="1" rx=".22"/></clipPath><clipPath id="k-o" clipPathUnits="objectBoundingBox"><circle cx=".5" cy=".5" r=".5"/></clipPath>`;

const img = (h: string, x: N, y: N, w: N, c = '') =>
  `<image href="${h}" x="${x}" y="${y}" width="${w}" height="${w}" ${c ? `clip-path="url(#${c})" preserveAspectRatio="xMidYMin slice"` : ''}/>`;
const card = (k: string, x: number, y: number, w: number, h: number, r: number, inn = '') =>
  `<g transform="translate(${x} ${y}) rotate(${r})"><rect x="${-w / 2 - 3}" y="${-h / 2 - 3}" width="${w + 6}" height="${h + 6}" rx="11" fill="url(#k-${k})"/><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="8.5" fill="url(#d-${k})"/>${inn}</g>`;
const tile = (b: BookId, x: number, y: number, s: number, r = 0) =>
  `<g transform="translate(${x} ${y}) rotate(${r})"><rect x="${-s / 2 - 1.5}" y="${-s / 2 - 1.5}" width="${s + 3}" height="${s + 3}" rx="${s * 0.24}" fill="#ffffff2e"/>${img(BOOKS[b].logo, -s / 2, -s / 2, s, 'k-r')}</g>`;
const tag = (x: number, y: number, w: number, t: string, on?: N | boolean) =>
  `<g transform="translate(${x} ${y})"><rect x="${-w / 2}" y="-19" width="${w}" height="38" rx="9" fill="${on ? 'url(#k-g)' : '#16223a'}" stroke="${on ? 'none' : '#3b4f73'}" stroke-width="1.5"/><text y="8" class="${on ? 'k' : 'm'}" font-size="22">${t}</text></g>`;
const line = (d: string, w = 5, s = 'url(#k-c)') => `<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const grid = '<path d="M30 45h260M30 80h260M30 115h260M30 150h260" stroke="#2c3c58" stroke-width="1.2"/>',
  dot = (x: number, y: number, r = 8) => `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#k-g)" stroke="#0d1422" stroke-width="3"/>`;
const star = (s: number, f = 'url(#k-g)') => `<path transform="scale(${s})" d="M0-10l2.9 6.4 7 .8-5.2 4.7 1.4 6.9L0 5.4l-6.1 3.4 1.4-6.9-5.2-4.7 7-.8z" fill="${f}"/>`;
const A = {
  'what-is-ev-betting': () =>
    card(
      'g',
      104,
      90,
      92,
      128,
      -7,
      img(PLAYS.cavs.image, -34, -42, 68) + '<path d="M-32 38h64M-32 49h38" stroke="#fde68a" stroke-width="5" stroke-linecap="round" opacity=".75"/>',
    ) +
    tag(222, 62, 92, '+321') +
    tag(222, 118, 108, '+340', 1) +
    line('M222 86v8', 4, '#8a99ad'),
  'what-is-sharp-money': () => line('M24 150l52-26 44 10 62-52 42 14 72-60', 5) + tile('pinnacle', 116, 82, 74, -8) + tile('circa', 204, 96, 74, 7),
  'find-positive-ev-bets-for-free': () =>
    tile('fanduel', 72, 66, 52, -12) +
    tile('draftkings', 248, 66, 52, 12) +
    tile('betmgm', 62, 130, 44, 8) +
    tile('caesars', 258, 130, 44, -8) +
    '<circle cx="160" cy="92" r="55" fill="url(#k-g)"/><circle cx="160" cy="92" r="46" fill="url(#d-g)"/><text x="160" y="109" class="y" font-size="48">$0</text>',
  'is-ev-betting-worth-it': () =>
    grid +
    '<path d="M30 146l36-14 30 10 34-28 32 12 36-38 30 14 34-36 28-16V160H30z" fill="url(#k-f)"/>' +
    line('M30 146l36-14 30 10 34-28 32 12 36-38 30 14 34-36 28-16') +
    dot(290, 50, 10),
  'why-sportsbooks-limit-winners': () =>
    card(
      's',
      160,
      90,
      170,
      118,
      -3,
      '<rect x="-68" y="-42" width="86" height="9" rx="4.5" fill="#fff" opacity=".85"/><rect x="-68" y="-24" width="56" height="8" rx="4" fill="#fff" opacity=".4"/><rect x="-68" y="18" width="136" height="12" rx="6" fill="#0d1422"/><rect x="-68" y="18" width="20" height="12" rx="6" fill="#ff5a6a"/><circle cx="-48" cy="24" r="11" fill="#fff"/>',
    ) +
    '<g transform="translate(236 62)"><circle r="31" fill="#ff5a6a" stroke="#0d1422" stroke-width="5"/><rect x="-13" y="-4" width="26" height="20" rx="4" fill="#fff"/><path d="M-8-4v-5a8 8 0 0116 0v5" fill="none" stroke="#fff" stroke-width="4.5"/></g>',
  'closing-line-value': () =>
    line('M34 58h60v34h66v26h70', 4, '#3b4f73') +
    tag(84, 58, 100, '+120', 1) +
    tag(232, 120, 92, '+105') +
    line('M146 62c36 2 52 12 66 30M214 74l0 20-19-5', 5),
  'how-to-find-ev-player-props': () =>
    ['ovi', 'mob', 'mitch']
      .map((p, i) =>
        card(
          'b',
          [84, 236, 160][i],
          [98, 98, 88][i],
          [78, 78, 92][i],
          [108, 108, 130][i],
          [-11, 11, 0][i],
          img(PLAYS[p as keyof typeof PLAYS].image, [-32, -32, -39][i], [-46, -46, -56][i], [64, 64, 78][i], 'k-o') +
            `<path d="M-26 ${[34, 34, 40][i]}h52" stroke="#f1b886" stroke-width="6" stroke-linecap="round" opacity=".8"/>`,
        ),
      )
      .join(''),
  'march-madness-betting-guide-sharpmoney': () =>
    line('M28 34h42v32H28M28 114h42v32H28M70 50h36v80H70M106 90h22', 4) +
    line('M292 34h-42v32h42M292 114h-42v32h42M250 50h-36v80h36M214 90h-22', 4) +
    '<g transform="translate(160 90)"><circle r="36" fill="#d97706"/><circle r="36" fill="none" stroke="#1f1300" stroke-width="3"/><path d="M-36 0h72M0-36v72M-25-26c14 15 14 37 0 52M25-26c-14 15-14 37 0 52" fill="none" stroke="#1f1300" stroke-width="3"/></g>',
  'beginners-guide-to-sharpmoney': () =>
    '<rect x="42" y="24" width="236" height="158" rx="11" fill="url(#k-c)"/><rect x="45" y="27" width="230" height="155" rx="8.5" fill="#0d1422"/><circle cx="57" cy="37" r="3" fill="#ff5a6a"/><circle cx="67" cy="37" r="3" fill="#fbbf24"/><circle cx="77" cy="37" r="3" fill="#22d48a"/><svg x="48" y="46" width="224" height="140" viewBox="0 0 224 140"><image href="/img/shots/ev.webp" width="224" height="140" preserveAspectRatio="xMidYMin slice"/></svg>',
  'sharpmoney-plus-ev-indicators-guide': () =>
    card('b', 232, 96, 82, 114, 12, star(2.6, 'url(#k-b)')) +
    card('s', 88, 96, 82, 114, -12, star(2.6, 'url(#k-s)')) +
    card('g', 160, 88, 94, 132, 0, star(3.6)),
  'sharpmoney-filter-settings-guide': () =>
    card(
      'c',
      160,
      90,
      210,
      124,
      0,
      [
        [-34, 52],
        [0, -28],
        [34, 20],
      ]
        .map(
          ([y, x]) =>
            `<path d="M-82 ${y}h164" stroke="#04121a" stroke-width="9" stroke-linecap="round" opacity=".7"/><path d="M-82 ${y}H${x}" stroke="url(#k-c)" stroke-width="9" stroke-linecap="round"/><rect x="${x - 12}" y="${y - 12}" width="24" height="24" rx="12" fill="url(#k-g)" stroke="#08222e" stroke-width="3"/>`,
        )
        .join('')
        .replace(/url\(#k-c\)/g, '#22d3ee'),
    ),
  'i-quit-my-9-to-5-for-sports-betting': () =>
    '<g transform="translate(112 90)"><circle r="58" fill="url(#k-s)"/><circle r="49" fill="url(#d-n)"/><path d="M0-40v7M0 33v7M-40 0h7M33 0h7" stroke="#b4bcc8" stroke-width="4" stroke-linecap="round"/><path d="M0 0v-26M0 0l13 22" stroke="#fff" stroke-width="6" stroke-linecap="round"/><circle r="5" fill="#fbbf24"/></g>' +
    line('M192 128l28-26 20 14 46-58M260 56l27 0 0 27', 8, '#fbbf24'),
  'line-movement-charts-ev-betting-strategy': () =>
    grid + line('M30 128h42v-20h40v12h36V84h44V62h40V46h58', 5) + line('M30 140h70v-10h74v-16h60v-12h56', 3, '#3b4f73') + dot(290, 46, 10) + dot(192, 84, 6),
  'sharpmoney-promo-optimizer': () =>
    '<g transform="translate(160 90) rotate(-7)"><path d="M-104-46h208a8 8 0 018 8v22a16 16 0 000 32v22a8 8 0 01-8 8h-208a8 8 0 01-8-8v-22a16 16 0 000-32v-22a8 8 0 018-8z" fill="url(#k-g)"/><path d="M44-38v76" stroke="#1f1300" stroke-width="3" stroke-dasharray="6 6" opacity=".6"/><g stroke="#1f1300" stroke-width="8" fill="none" stroke-linecap="round"><path d="M-12-24l-42 48"/><circle cx="-54" cy="-15" r="11"/><circle cx="-12" cy="15" r="11"/></g><g transform="translate(76 0)">' +
    star(2, '#1f1300') +
    '</g></g>',
  'mlb-plus-ev-betting-guide-2026': () =>
    line('M30 146l54-24 40 8 60-46 40 10 66-52', 5, '#1d5f78') +
    '<g transform="translate(160 90)"><circle r="56" fill="#f4f1ea"/><path d="M-39-40c20 24 20 56 0 80M39-40c-20 24-20 56 0 80" fill="none" stroke="#d6293b" stroke-width="3.5"/><path d="M-36-22l12-5M-30-7l12-2M-30 8l12 2M-36 23l12 5M36-22l-12-5M30-7l-12-2M30 8l-12 2M36 23l-12 5" stroke="#d6293b" stroke-width="3.5" stroke-linecap="round"/></g>',
  'vegas-always-wins-myth-sports-betting': () =>
    `<g transform="translate(222 104)"><circle r="44" fill="url(#k-g)"/>${[0, 45, 90, 135, 180, 225, 270, 315].map((a) => `<rect x="-7" y="-44" width="14" height="13" fill="#1f1300" transform="rotate(${a})"/>`).join('')}<circle r="28" fill="url(#d-g)" stroke="#fde68a" stroke-width="2"/>${star(1.6)}</g>` +
    [
      [
        104,
        74,
        -14,
        [
          [0, 0],
          [-15, -15],
          [15, 15],
          [-15, 15],
          [15, -15],
        ],
      ],
      [
        146,
        122,
        16,
        [
          [-13, -13],
          [0, 0],
          [13, 13],
        ],
      ],
    ]
      .map(
        ([x, y, r, d]) =>
          `<g transform="translate(${x} ${y}) rotate(${r})"><rect x="-31" y="-31" width="62" height="62" rx="12" fill="#eef3f8" stroke="#0d1422" stroke-width="3"/>${(d as number[][]).map(([a, b]) => `<circle cx="${a}" cy="${b}" r="6" fill="#0d1422"/>`).join('')}</g>`,
      )
      .join(''),
  'dfs-prize-picks-underdog-payout-strategy': () =>
    ['prizepicks', 'underdog', 'sleeper', 'dabble', 'pick6', 'betr']
      .map((b, i) => tile(b as BookId, [86, 160, 234][i % 3], [54, 126][(i / 3) | 0], 58, [-7, 0, 7][i % 3]))
      .join(''),
  'casino-kiosk-plus-ev-betting-experiment': () =>
    '<path d="M112 152h96l12 28H100z" fill="#1c2b47"/><rect x="92" y="18" width="136" height="140" rx="13" fill="url(#k-c)"/><rect x="96" y="22" width="128" height="132" rx="10" fill="#0d1422"/>' +
    [0, 1, 2, 3]
      .map(
        (i) =>
          `<rect x="106" y="${34 + i * 25}" width="62" height="9" rx="4.5" fill="#c8d3e0" opacity=".75"/><rect x="178" y="${30 + i * 25}" width="36" height="17" rx="5" fill="${i === 1 ? 'url(#k-g)' : '#20314f'}"/>`,
      )
      .join('') +
    '<rect x="106" y="136" width="108" height="9" rx="4.5" fill="#22d3ee"/>',
  'tier-ranking-sports-betting-strategies': () =>
    [
      ['S', 'url(#k-g)', 178],
      ['A', 'url(#k-s)', 146],
      ['B', 'url(#k-b)', 112],
      ['C', 'url(#k-c)', 78],
    ]
      .map(
        ([t, f, w], i) =>
          `<rect x="46" y="${18 + i * 37}" width="34" height="32" rx="7" fill="${f}"/><text x="63" y="${41 + i * 37}" class="k" font-size="20">${t}</text><rect x="86" y="${18 + i * 37}" width="${w}" height="32" rx="7" fill="${f}" opacity=".3"/>`,
      )
      .join(''),
};
// Calculators
const coin = (x: number, y: number, r: number, t: string, fs: number) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#k-g)"/><circle cx="${x}" cy="${y}" r="${r * 0.83}" fill="url(#d-g)"/><text x="${x}" y="${y + fs * 0.36}" class="y" font-size="${fs}">${t}</text>`;
const chip = (x: number, y: number, f: string, w = 62) =>
    `<path d="M${x - w / 2} ${y}v9a${w / 2} ${w * 0.17} 0 00${w} 0v-9z" fill="${f}" opacity=".62"/><ellipse cx="${x}" cy="${y}" rx="${w / 2}" ry="${w * 0.17}" fill="${f}" stroke="#0d1422" stroke-width="1.6"/>`,
  stack = (x: number, y: number, n: number, f: string) => [...Array(n)].map((_, i) => chip(x, y - i * 13, f)).join('');
const wedge = (x: number, y: number, r: number, a: number, b: number) => {
  const p = (t: number) => `${(x + r * Math.cos(t)).toFixed(1)} ${(y + r * Math.sin(t)).toFixed(1)}`;
  return `M${x} ${y}L${p(a)}A${r} ${r} 0 ${b - a > Math.PI ? 1 : 0} 1 ${p(b)}z`;
};
Object.assign(A, {
  'ev-calculator': () =>
    '<path d="M160 44v104M126 152h68" stroke="url(#k-s)" stroke-width="7" stroke-linecap="round"/><path d="M160 40v112" stroke="#b4bcc8" stroke-width="7" stroke-linecap="round"/><path d="M80 34l160 28" stroke="#b4bcc8" stroke-width="7" stroke-linecap="round"/><circle cx="160" cy="48" r="10" fill="url(#k-g)" stroke="#0d1422" stroke-width="3"/><path d="M80 34l-26 42M80 34l26 42M240 62l-32 42M240 62l32 42" stroke="#6b7c97" stroke-width="2.5"/>' +
    tag(80, 92, 88, '+130') +
    tag(240, 122, 104, '+150', 1),
  'no-vig-calculator': () =>
    `<path d="${wedge(150, 94, 62, 0.16, 5.42)}" fill="url(#k-g)"/><path d="${wedge(150, 94, 50, 0.16, 5.42)}" fill="url(#d-g)"/><path d="${wedge(170, 81, 62, -0.8, 0.1)}" fill="#ff5a6a"/><path d="M196 66l14-6M200 78l16-1" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".75"/><path d="M122 96l18 18 34-36" fill="none" stroke="#fde68a" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`,
  'closing-line-value-calculator': () =>
    line('M26 138l40-18 32 10 42-34 28 8 30-24', 5) +
    '<g transform="translate(-20 14)"><path d="M222 30v116" stroke="#b4bcc8" stroke-width="6" stroke-linecap="round"/><clipPath id="k-w"><rect x="225" y="30" width="70" height="50" rx="5"/></clipPath><g clip-path="url(#k-w)"><rect x="225" y="30" width="70" height="50" fill="#eef3f8"/>' +
    [0, 1, 2, 3]
      .map((r) =>
        [0, 1, 2, 3, 4].map((c) => ((r + c) % 2 ? '' : `<rect x="${225 + c * 14}" y="${30 + r * 12.5}" width="14" height="12.5" fill="#0d1422"/>`)).join(''),
      )
      .join('') +
    '</g></g>' +
    tag(92, 62, 100, '+120', 1),
  'prediction-market-odds-calculator': () =>
    tile('kalshi', 74, 66, 66, -7) + tile('polymarket', 88, 126, 48, 6) + coin(236, 90, 50, '54¢', 32) + line('M126 92h44M158 78l14 14-14 14', 6),
  'profit-boost-calculator': () =>
    [0, 1, 2]
      .map(
        (i) =>
          `<path d="M${52 + i * 0} ${146 - i * 34}l32-26 32 26" fill="none" stroke="#fbbf24" stroke-width="13" stroke-linecap="round" stroke-linejoin="round" opacity="${[0.3, 0.6, 1][i]}"/>`,
      )
      .join('') +
    tag(222, 124, 98, '+200') +
    tag(222, 62, 120, '+260', 1) +
    line('M222 98v-8', 4, '#8a99ad'),
  'kelly-calculator': () => grid + stack(76, 140, 2, '#22d3ee') + stack(160, 140, 4, '#b4bcc8') + stack(244, 140, 7, '#fbbf24'),
  'unit-size-calculator': () =>
    [...Array(15)]
      .map((_, i) => {
        const x = 172 + (i % 5) * 28,
          y = 62 + ((i / 5) | 0) * 28;
        return `<circle cx="${x}" cy="${y}" r="10.5" fill="#1c2b47" stroke="#4a6189" stroke-width="2"/>`;
      })
      .join('') + coin(92, 90, 52, '1u', 40),
  'bankroll-simulator': () =>
    grid +
    [
      'M30 104l40-22 34 8 40-34 40 6 46-32 60-8',
      'M30 104l36-10 40 14 36-20 44 4 40-22 64-6',
      'M30 104l40 12 34-4 40 18 40-12 44 12 62-8',
      'M30 104l38 18 36 6 42 14 38-4 46 12 60 2',
    ]
      .map((d, i) => line(d, 3, ['#22d3ee', '#1a93b0', '#3b4f73', '#ff5a6a'][i]))
      .join('') +
    line('M30 104l38-8 38 4 40-12 40 2 44-14 60-8', 6, '#fbbf24') +
    dot(290, 68, 9),
  'parlay-calculator': () =>
    card(
      'g',
      160,
      90,
      150,
      140,
      -4,
      [-44, -13, 18]
        .map(
          (y) =>
            `<circle cx="-52" cy="${y}" r="11" fill="url(#k-g)"/><path d="M-57 ${y}l4 4 7-8" fill="none" stroke="#1f1300" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><rect x="-32" y="${y - 5}" width="${y === -13 ? 52 : 66}" height="10" rx="5" fill="#fde68a" opacity=".7"/>`,
        )
        .join('') +
        '<path d="M-66 38H66" stroke="#fde68a" stroke-width="2" stroke-dasharray="5 5" opacity=".6"/><rect x="-60" y="47" width="120" height="14" rx="7" fill="url(#k-g)"/>',
    ),
  'hedge-calculator': () =>
    '<path d="M160 22l54 18v44c0 36-24 60-54 74z" fill="url(#k-c)"/><path d="M160 22l-54 18v44c0 36 24 60 54 74z" fill="url(#k-g)"/><path d="M160 34l43 14v36c0 29-19 49-43 61z" fill="url(#d-c)"/><path d="M160 34l-43 14v36c0 29 19 49 43 61z" fill="url(#d-g)"/><path d="M136 90l17 17 32-36" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>',
  'arbitrage-calculator': () =>
    tile('fanduel', 68, 90, 72, -6) +
    tile('draftkings', 252, 90, 72, 6) +
    line('M112 46c28-20 68-20 96 0M208 46l-3-15M208 46l-15 2M208 134c-28 20-68 20-96 0M112 134l3 15M112 134l15-2', 5) +
    coin(160, 90, 33, '$', 34),
  'pickem-payout-calculator': () =>
    tile('prizepicks', 74, 90, 76, -6) +
    ([
      ['3x', 46, '#22d3ee'],
      ['6x', 80, '#b4bcc8'],
      ['10x', 118, 'url(#k-g)'],
    ] as [string, number, string][])
      .map(
        ([t, h, f], i) =>
          `<rect x="${140 + i * 52}" y="${152 - h}" width="44" height="${h}" rx="8" fill="${f}"/><text x="${162 + i * 52}" y="${152 - h + 27}" class="k" font-size="${i === 2 ? 18 : 20}">${t}</text>`,
      )
      .join(''),
  'odds-converter': () =>
    tag(80, 56, 104, '+150', 1) +
    tag(240, 56, 92, '2.50') +
    tag(80, 126, 84, '3/2') +
    tag(240, 126, 92, '40%') +
    line('M144 66c10-12 24-12 34-2M178 64l1-13M178 64l-13 1M176 114c-10 12-24 12-34 2M142 116l-1 13M142 116l13-1', 5),
  'hold-calculator': () =>
    '<rect x="38" y="62" width="112" height="56" rx="10" fill="url(#k-c)"/><rect x="154" y="62" width="94" height="56" rx="10" fill="url(#k-s)"/><rect x="258" y="54" width="30" height="72" rx="9" fill="#ff5a6a"/><path d="M253 32v116" stroke="#fff" stroke-width="3" stroke-dasharray="7 6"/><path d="M56 90h56M172 90h42" stroke="#04121a" stroke-width="9" stroke-linecap="round" opacity=".45"/>',
  'odds-probability-chart': () =>
    '<rect x="69" y="17" width="182" height="146" rx="12" fill="url(#k-c)"/><rect x="72" y="20" width="176" height="140" rx="10" fill="#0d1422"/>' +
    [
      ['−150', '60%'],
      ['−110', '52.4%'],
      ['+120', '45.5%'],
      ['+200', '33.3%'],
    ]
      .map(
        ([a, b], i) =>
          `<rect x="80" y="${28 + i * 32}" width="160" height="27" rx="6" fill="${i === 1 ? 'url(#k-g)' : i % 2 ? '#111a2b' : '#1a2740'}"/><text x="114" y="${47 + i * 32}" class="${i === 1 ? 'k' : 'm'}" font-size="16">${a}</text><text x="204" y="${47 + i * 32}" class="${i === 1 ? 'k' : 'm'}" font-size="16">${b}</text>`,
      )
      .join(''),
});

export const COVERS: Record<string, () => string> = A;
