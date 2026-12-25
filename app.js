{
const $ = id => document.getElementById(id), W = 400, ROW = 128, DAY = 864e5;
const GAPS = [3, 10, 30, 90]; // days until a lit lantern fades and asks for a refresher
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt() + ';');
const rich = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
const BRANCHES = [['lang', 'Languages', '语言'], ['music', 'Music & video', '音乐与创作'], ['build', 'Building', '编程与搭建'], ['money', 'Money', '理财商业'], ['body', 'Body', '运动'], ['school', 'School', '学科'], ['other', 'Other', '其他']];
const LEVELS = [['Bud: not started', '花苞：还没开始'], ['Green: just curious', '青涩：刚入门'], ['Growing: practising', '长大中：正在练'], ['Turning: can do it alone', '转色：能独立做'], ['Ripe: strong', '成熟：很强'], ['Sweet: could teach it', '熟透：可以教人']];
const FRUIT = ['#93a356', '#9cad4c', '#cdb045', '#ec9d35', '#ea6f25', '#dc4620'];
const UI = {
  ai: ['AI lantern tree', 'AI 灯树'], mine: ['My persimmon tree', '我的柿子树'],
  introAi: ['The goal: stand out and get paid. The numbered lanterns are the short way there. The rest make you deeper.', '目标：脱颖而出，赚到钱。有编号的灯是捷径，其他的让你更有深度。'],
  introMine: ['Every fruit is a skill. As you get better, it ripens.', '每颗柿子是一项技能，越练越熟。'],
};
const S = { tab: 'ai', lang: 0, lit: {}, skills: {}, earn: {}, open: null, quiz: null, draft: null, ready: false };
let store = null, fresh = null, back = null;
const L = p => Array.isArray(p) ? (p[S.lang] || p[1 - S.lang] || '') : p;
const say = (en, zh) => S.lang ? zh : en;
const lesson = id => LESSONS.find(l => l.id === id);
const lampState = id => { const d = S.lit[id]; return !d ? '' : Date.now() > d.at + GAPS[Math.min(d.n, GAPS.length) - 1] * DAY ? 'dim' : 'lit'; };
const nextLesson = () => LESSONS.find(l => lampState(l.id) === 'dim') || PATH.map(lesson).find(l => !S.lit[l.id]) || LESSONS.find(l => !S.lit[l.id]);
const MISSIONS = [...PATH.map(lesson), ...LESSONS.filter(l => !PATH.includes(l.id))].filter(l => l.earn);
const SHAPE = { trunk: 'l-tall', eyes: 'l-fish', words: 'l-palace', crown: 'l-star', human: 'l-lotus', earn: 'l-pine' }, BAND = { roots: '#8a3a2e', trunk: '#5b2a55', eyes: '#1f5c5c', words: '#7a2440', crown: '#84500f', human: '#96394f', earn: '#3b6236' };
const mission = () => MISSIONS.find(l => S.lit[l.id] && !S.earn['did-' + l.id]); // learned but not yet done for real
const income = () => Object.entries(S.earn).filter(([, d]) => +d.rm > 0).map(([id, d]) => ({ id, ...d })).sort((a, b) => b.at - a.at);
const earned = () => Math.round(income().reduce((t, d) => t + d.rm * 100, 0)) / 100;
const target = () => +S.earn.goal?.target > 0 ? +S.earn.goal.target : 100;
const rm = n => 'RM' + n.toLocaleString('en-MY', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });
let tt; const toast = m => { $('toast').textContent = m; clearTimeout(tt); tt = setTimeout(() => $('toast').textContent = '', 4200); };

/* ---------- drawing the trees ---------- */
const rng = seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const quad = (p, t) => [0, 1].map(k => (1 - t) ** 2 * p[0][k] + 2 * t * (1 - t) * p[1][k] + t * t * p[2][k]);
function limb(p, w0, w1) { // a tapering branch along a curve
  const a = [], b = [];
  for (let i = 0; i <= 14; i++) { const t = i / 14, [x, y] = quad(p, t), [u, v] = quad(p, t + .01), n = Math.hypot(u - x, v - y) || 1, w = (w0 + (w1 - w0) * t) / 2, nx = -(v - y) / n * w, ny = (u - x) / n * w; a.push([x + nx, y + ny]); b.unshift([x - nx, y - ny]); }
  return 'M' + [...a, ...b].map(q => q.map(v => v.toFixed(1)).join()).join('L') + 'Z';
}
function drawTree(groups, night) {
  const rows = []; // bottom to top, two hanging things a row
  groups.forEach(g => { for (let i = 0; i < g.items.length; i += 2) rows.push({ g, two: g.items.slice(i, i + 2), first: !i }); });
  const H = Math.max(rows.length, 3) * ROW + 372, r = rng(41), base = H - 62, tx = y => 200 + 13 * Math.sin((H - y) / 150), top = H - 196 - Math.max(rows.length, 3) * ROW + 40;
  const wood = night ? ['#2b1226', '#58293a'] : ['#4a2b22', '#7d4f36'], gold = ['#c95c3c', '#e08a43', '#f2b04e', '#ffd36f', '#e6743a'], dull = night ? ['#7c2a45', '#a63c42', '#c95c3c', '#e08a43', '#5f2240'] : ['#c9512d', '#e58a36', '#efb548', '#8f9a45', '#d96f2f'];
  let blobs = '', limbs = '', shine = '', leaves = '', nodes = '';
  const cloud = (x, y, a, b) => { for (let i = 0; i < 9; i++) { const q = i * .7, k = i ? .62 : 0; blobs += `<circle cx="${(x + Math.cos(q) * a * k).toFixed()}" cy="${(y + Math.sin(q) * b * k).toFixed()}" r="${(b * (.5 + r() * .3)).toFixed()}"/>`; } };
  const leafy = (x, y, n, sp, leaf = dull) => { for (let i = 0; i < n; i++) { const a = r() * 6.28, d = Math.sqrt(r()) * sp, s = 5 + r() * 5; leaves += `<path transform="translate(${(x + Math.cos(a) * d * 1.35).toFixed(1)} ${(y + Math.sin(a) * d * .7).toFixed(1)}) rotate(${r() * 360 | 0})" d="M0 ${-s}Q${s * .75} 0 0 ${s}Q${-s * .75} 0 0 ${-s}" fill="${leaf[r() * leaf.length | 0]}"/>`; } };
  const N = rows.length;
  rows.forEach((row, i) => {
    const up = i / Math.max(N - 1, 1);
    row.two.forEach((it, j) => {
      const s = (j + i) % 2 ? 1 : -1, x = 200 + s * (row.first ? 129 : 104 + r() * 26), y = H - 228 - i * ROW + (s > 0 ? -13 : 13) + r() * 8, y0 = y + 40 + r() * 14, p = [[tx(y0), y0], [200 + s * 60, y - 14], [x + s * 26, y - 10 - r() * 12]];
      let t = 0; while (t < 1 && Math.abs(quad(p, t)[0] - 200) < Math.abs(x - 200)) t += .02;
      const hy = quad(p, t)[1], end = p[2];
      limbs += `<path d="${limb(p, 21 - up * 9, 4)}"/><path d="${limb([quad(p, .55), [200 + s * 100, y - 44], [200 + s * 118, y - 50 - r() * 14]], 7, 2)}"/>`;
      shine += `<path d="M${quad(p, .12).map(v => v.toFixed()).join()}Q${200 + s * 62},${(y - 17).toFixed()} ${end.map(v => v.toFixed()).join()}" transform="translate(0 -3)"/>`;
      if (night) cloud(200 + s * 122, y - 32, 56 + up * 26, 26 + up * 20);
      const lf = it.lit ? gold : dull; leafy(200 + s * 122, y - 30, night ? 24 + up * 22 | 0 : 20, 36 + up * 16, lf); leafy(end[0], end[1], 8, 16, lf);
      nodes += it.html(`left:${x / 4}%;top:${hy / H * 100}%;--d:${(-r() * 5).toFixed(1)}s`);
    });
    if (row.first) nodes += `<div class="sign" style="left:${tx(H - 205 - i * ROW) / 4}%;top:${(H - 176 - i * ROW) / H * 100}%;--r:${(r() * 6 - 3).toFixed(1)}deg">${esc(row.g.name[0])}<i>${esc(row.g.name[1])}</i></div>`;
  });
  // crown
  for (let i = 0; i < 7; i++) { const a = -Math.PI * (.12 + i * .127), x = 200 + Math.cos(a) * (120 + r() * 30), y = top + 66 + Math.sin(a) * 78, y0 = top + 96 + r() * 40; limbs += `<path d="${limb([[tx(y0), y0], [200 + Math.cos(a) * 45, top + 50], [x, y]], 9, 2)}"/>`; if (night) cloud(x, y + 6, 52, 36); leafy(x, y, night ? 40 : 30, 36); }
  const trunk = side => Array.from({ length: 41 }, (_, i) => { const t = side > 0 ? i / 40 : 1 - i / 40, y = top + 70 + (base + 6 - top - 70) * t, w = 5 + 21 * t + 38 * Math.max(0, t - .94) / .06 * Math.max(0, t - .94) / .06; return `${(tx(y) + side * w).toFixed(1)},${y.toFixed(1)}`; }).join('L');
  // scenery behind the tree: limestone peaks in mist, curled clouds, stars or kites
  const peak = (x, y, w, h, k) => `<path d="M${x - w} ${y}Q${x - w * .5} ${y - h * .15} ${x - w * .34} ${y - h * .72}Q${x - w * .14} ${y - h * 1.12} ${x + w * .16} ${y - h * .82}Q${x + w * .4} ${y - h * .74} ${x + w * .46} ${y - h * .4}Q${x + w * .6} ${y - h * .1} ${x + w} ${y}z" fill="url(#p${night ? 'k' : 'd'}${k})"/>`;
  const curl = (x, y, z, o) => `<g transform="translate(${x} ${y}) scale(${z})" opacity="${o}"><path d="M0 44c-12-2-12-20 4-20 0-16 22-20 28-8 6-18 34-18 38 2 14-6 26 4 22 16 14 0 14 10 6 10z" fill="${night ? '#8d4a6b' : '#fff8e6'}"/><path d="M14 38c-8-2-6-13 2-12 6 1 6 9 0 8M44 36c-14-2-12-22 2-21 11 1 10 15 1 14-5-1-5-7-1-8M78 38c-9-2-7-13 1-12 6 1 6 8 1 8" fill="none" stroke="${night ? '#e7a58b' : '#c9b48a'}" stroke-width="2" stroke-linecap="round"/></g>`;
  let sky = '';
  for (let y = 300, k = 0; y < H - 420; y += 430, k++) { const m = k % 2 ? 1 : -1; for (const [dx, w, h, c] of [[-330, 130, 250, 0], [-190, 110, 190, 1], [250, 150, 290, 0], [350, 90, 170, 1], [90, 70, 130, 0]]) sky += peak(200 + m * dx + r() * 40 | 0, y + 250 + (r() * 60 | 0), w, h, c); if (y < H - 900) sky += curl(200 + m * 210, y + 190, 1.500, .6) + curl(200 - m * 330, y + 130, 1.900, .5) + curl(200 - m * 190, y + 330, 1.100, .5); }
  if (night) { sky = `<circle cx="318" cy="58" r="118" fill="url(#halo)"/>` + Array.from({ length: 70 }, () => `<circle cx="${(r() * 1400 - 500).toFixed()}" cy="${(r() * H * .5 - 90).toFixed()}" r="${(.7 + r() * 1.3).toFixed(1)}" fill="#ffeccb" opacity="${(.4 + r() * .6).toFixed(2)}"/>`).join('') + sky;
    for (let i = 0; i < 26; i++) { const x = i % 2 ? 415 + r() * 440 : -15 - r() * 440, z = .5 + r() * .8; sky += `<g transform="translate(${x.toFixed()} ${(120 + r() * (H - 700)).toFixed()}) scale(${z.toFixed(2)})"><circle r="26" cy="2" fill="url(#halo)"/><path d="M-9-12Q0-18 9-12L7 10Q0 14-7 10z" fill="#f3a04a"/><path d="M-7 0L-7 10Q0 14 7 10L7 0Q0 5-7 0z" fill="#ffd98a"/></g>`; } }
  else { sky = `<circle cx="70" cy="60" r="90" fill="url(#halo)"/><circle cx="70" cy="60" r="32" fill="#fff0b8"/>` + sky + [[250, 60], [272, 48], [292, 66]].map(([x, y]) => `<path d="M${x} ${y}q5-7 9 0q5-7 9 0" fill="none" stroke="#4a2b22" stroke-width="2"/>`).join('');
    // wau bulan, the moon kite
    [[-190, 330, 1.500, -14], [585, 620, 1.700, 12], [-160, 1150, 1.300, 10], [28, 300, .5, -10]].forEach(([x, y, z, q]) => sky += `<g transform="translate(${x} ${y}) rotate(${q}) scale(${z})"><path d="M0 36q-20 60 10 120t-10 120" fill="none" stroke="#7d5a45" stroke-width=".8"/><path d="M-46-6Q0-44 46-6Q22 4 0 2T-46-6z" fill="#b93422"/><path d="M-32-9Q0-34 32-9Q14-3 0-4T-32-9z" fill="#efb548"/><path d="M-3-44h6L4 14h-8z" fill="#4a2b22"/><path d="M-34 18A34 28 0 0 0 34 18Q0 40-34 18z" fill="#22706d" stroke="#fff3dc" stroke-width="2"/><circle cy="-14" r="6" fill="#22706d"/><path d="M-20 34l-5 16M20 34l5 16" stroke="#b93422" stroke-width="3"/></g>`); }
  // bark, and a string of lights with one bulb per lesson
  const half = y => 5 + 21 * (y - top - 70) / (base + 6 - top - 70); let bark = '', cord = '', bulbs = '';
  for (let i = 0; i < N * 9; i++) { const y = top + 110 + r() * (base - top - 130), x = tx(y) + (r() * 1.5 - .75) * half(y), l = 12 + r() * 26; bark += `M${x.toFixed(1)} ${y.toFixed()}q${(r() * 6 - 3).toFixed(1)} ${(l / 2).toFixed()} 0 ${l.toFixed()}`; }
  if (night) { const all = groups.flatMap(g => g.items), on = all.filter(x => x.lit).length, step = (base - top - 190) / Math.ceil(all.length / 2); for (let i = 0; i < all.length; i += 2) { const y = base - 60 - i / 2 * step, w = half(y) + 1, x = tx(y); cord += `M${(x - w).toFixed()} ${y.toFixed()}Q${x.toFixed()} ${(y + 6).toFixed()} ${(x + w).toFixed()} ${(y - step * .45).toFixed()}`; [-.45, .5].forEach((q, j) => { const lit = i + j < on, bx = x + q * w, by = y + (q < 0 ? 1 : -step * .16); bulbs += `${lit ? `<circle cx="${bx.toFixed()}" cy="${by.toFixed()}" r="13" fill="url(#halo)"/>` : ''}<circle cx="${bx.toFixed()}" cy="${by.toFixed()}" r="3.400" fill="${lit ? '#ffe48a' : '#7d4a5c'}"/>`; }); } }
  const cat = c => `<g transform="translate(286 ${base - 40})" fill="${c}"><path d="M8 46C2 30 8 18 18 14L16 2l8 6h8l8-6-2 14c4 4 4 10 0 14 6 6 8 12 6 16z"/><path d="M10 44C-6 46-8 34 0 28" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"/><g fill="#ffcf5c"><circle cx="24" cy="15" r="1.600"/><circle cx="33" cy="15" r="1.600"/></g></g>`;
  const props = night ? cat('#2b1226') + `<g transform="translate(76 ${base - 20})"><rect y="14" width="56" height="10" rx="2" fill="#c8402a"/><rect x="5" y="4" width="48" height="10" rx="2" fill="#efa02f"/><rect x="2" y="-6" width="44" height="10" rx="2" fill="#22706d"/><path d="M5 19h46M9 9h40M6-1h36" stroke="#fff3dc" stroke-width="2"/></g>`
    : cat('#e9dcc2') + `<g transform="translate(66 ${base - 30})"><circle cx="16" cy="8" r="11" fill="#ea6f25"/><circle cx="37" cy="4" r="12" fill="#dc4620"/><circle cx="55" cy="9" r="11" fill="#ec9d35"/><path d="M0 10h72l-9 30H9z" fill="#a8703a"/><path d="M3 20h66M6 30h60M20 10l3 30M36 10v30M52 10l-3 30" stroke="#6d4324" stroke-width="2"/></g>`;
  return { H, html: `<svg viewBox="0 0 ${W} ${H}" aria-hidden="true">${sky}<g fill="#4a1c3c" opacity=".7">${blobs}</g><g fill="${wood[0]}"><path d="M${trunk(1)}L${trunk(-1)}Z"/><path d="${limb([[215, base - 8], [262, base], [300, base + 22]], 20, 3)}"/><path d="${limb([[185, base - 8], [140, base], [108, base + 24]], 20, 3)}"/>${limbs}</g><path d="M${trunk(-1)}" fill="none" stroke="${wood[1]}" stroke-width="4" stroke-linecap="round" transform="translate(5 0)"/><g fill="none" stroke="${wood[1]}" stroke-width="2.500" stroke-linecap="round">${shine}</g><path d="${bark}" fill="none" stroke="${wood[1]}" stroke-width="1.500" stroke-linecap="round" opacity=".75"/><path d="${cord}" fill="none" stroke="#d99a45" stroke-width="1.300"/>${bulbs}${leaves}${props}</svg>${nodes}` };
}
function drawGround(night) {
  const c = night ? ['#8f3447', '#642642', '#43193a'] : ['#b9c98d', '#93ab62', '#6c8a4a'], r = rng(9), glass = night ? '#ffd36f' : '#5b8f93', trim = night ? '#e2a07a' : '#fff3dc';
  const walls = night ? ['#7a3350', '#4f3265', '#2f5361', '#8a4a3c', '#5e2c4b', '#3f4a6b'] : ['#e9a08c', '#8fc0b0', '#f0cf86', '#c9a3b8', '#9dbdd0', '#e6b277'], roof = night ? '#3a1730' : '#a8503a';
  // a row of two-storey shophouses with a covered five-foot way
  const house = (x, i) => { const w = 132, t = 150 + [0, 16, 6, 22][i % 4], f = walls[i % 6], win = k => `<path d="M${x + 16 + k * 36} ${t + 78}v-26a14 14 0 0 1 28 0v26z" fill="${night && (i * 3 + k) % 4 === 1 ? '#54304f' : glass}" stroke="${trim}" stroke-width="3"/><path d="M${x + 30 + k * 36} ${t + 38}v40M${x + 16 + k * 36} ${t + 54}h28" stroke="${trim}" stroke-width="2"/>`;
    return `<path d="M${x} 400V${t + 14}h${w}V400z" fill="${f}"/>${i % 2 ? `<path d="M${x + 30} ${t + 14}q4-34 36-34t36 34z" fill="${f}" stroke="${trim}" stroke-width="3"/><circle cx="${x + 66}" cy="${t - 1}" r="7" fill="${trim}"/>` : `<path d="M${x - 5} ${t + 16}L${x + 16} ${t - 16}h100l21 32z" fill="${roof}"/><path d="M${x + 24} ${t - 14}l-8 28M${x + 48} ${t - 14}l-4 28M${x + 72} ${t - 14}v28M${x + 96} ${t - 14}l6 28" stroke="#0002" stroke-width="3"/>`}<path d="M${x} ${t + 16}h${w}M${x} ${t + 92}h${w}" stroke="${trim}" stroke-width="4"/>${[0, 1, 2].map(win).join('')}
      <path d="M${x + 12} 400V${t + 132}q54-32 108 0V400z" fill="${night ? '#ffb65a' : '#4a3a3a'}" opacity="${night ? .9 : .55}"/><path d="M${x + 44} 400v-66h44v66" fill="${roof}"/><path d="M${x + 8} ${t + 98}h116l8 20H${x}z" fill="${i % 3 ? '#b93422' : '#22706d'}"/>${[1, 3, 5].map(k => `<path d="M${x + 8 + k * 19.300} ${t + 98}h19.300l2 20h-21z" fill="#fff3dc" opacity="${night ? .75 : 1}"/>`).join('')}`; };
  const rope = Array.from({ length: 13 }, (_, i) => { const x = i * 132 - 60; return `<path d="M${x} 262q66 34 132 0" fill="none" stroke="#d99a45" stroke-width="1.500"/>` + [33, 66, 99].map(d => `<ellipse cx="${x + d}" cy="${(d === 66 ? 279 : 275) + 9}" rx="8" ry="7" fill="${night ? '#ff9a4a' : '#d6452f'}"/>`).join(''); }).join('');
  $('ground').innerHTML = `<svg viewBox="0 0 1600 560" preserveAspectRatio="xMidYMax slice">${Array.from({ length: 13 }, (_, i) => house(i * 132 - 58, i)).join('')}${rope}<g transform="translate(0 360) scale(1.600 1)"><path d="M0 40Q180 0 380 32T760 20T1000 48V200H0z" fill="${c[0]}"/><path d="M0 100Q240 46 520 88T1000 76V200H0z" fill="${c[1]}"/><path d="M0 150Q300 118 560 142T1000 136V200H0z" fill="${c[2]}"/></g>${Array.from({ length: 150 }, () => { const x = r() * 1600, y = 520 + r() * 36; return `<path d="M${x.toFixed()} ${y.toFixed()}l${(r() * 3).toFixed(1)}-10l2 10z" fill="${c[1]}"/>`; }).join('')}</svg>`;
}

/* ---------- the page ---------- */
const skillList = () => Object.entries(S.skills).map(([id, d]) => ({ id, ...d })).sort((a, b) => (a.order ?? 1e15) - (b.order ?? 1e15));
const lvl = s => Math.max(0, Math.min(5, Math.round(+s.level) || 0));
const nm = s => Array.isArray(s.name) ? s.name : [String(s.name ?? ''), ''];
const fruitSvg = (l, a = '') => `<svg viewBox="0 0 60 64" ${a} aria-hidden="true"><use href="#${l ? 'fruit' : 'bud'}" style="--body:${FRUIT[l]}"/></svg>`;
const lampSvg = (st, stage) => `<svg viewBox="0 0 60 84" aria-hidden="true"><use href="#${SHAPE[stage] || 'lantern'}" style="--body:url(#${st === 'lit' ? 'glow' : st === 'dim' ? 'ember' : 'unlit'})"/></svg>`;
// the moon fills up as income approaches the target
const moonSvg = f => { const k = Math.min(1, f), x = Math.abs(1 - 2 * k) * 27; return `<svg viewBox="-29 -29 58 58" aria-hidden="true"><circle r="27" fill="#6b3a5c" stroke="#ffe7b0" stroke-width="1.500"/><circle cx="-11" cy="-13" r="4" fill="#5b2f4f"/><circle cx="14" cy="-9" r="3" fill="#5b2f4f"/><path d="M0-27A27 27 0 0 1 0 27A${x.toFixed(2)} 27 0 0 ${k < .5 ? 0 : 1} 0-27" fill="#ffe7b0"/><path d="M-9 17c-6-6-3-15 5-15-5-3-4-10 0-11-4-6-5-13-3-14 3 0 5 7 6 12 1-5 4-11 7-10 2 2-1 8-4 13 4 3 4 8 0 11 8 2 11 9 7 14z" fill="#c07a68" opacity=".62"/></svg>`; };
const TOOLS = Object.values(TRY).flat().length;
function render() {
  const ai = S.tab === 'ai', nx = nextLesson();
  document.body.className = S.tab + (S.open ? ' open' : '');
  document.documentElement.lang = S.lang ? 'zh-CN' : 'en';
  [...$('lang').children].forEach((b, i) => b.classList.toggle('on', i === S.lang));
  $('tab-ai').toggleAttribute('aria-current', ai); $('tab-mine').toggleAttribute('aria-current', !ai);
  const t = UI[S.tab]; $('title').textContent = t[S.lang]; $('title2').textContent = t[1 - S.lang];
  $('intro').textContent = L(ai ? UI.introAi : UI.introMine);
  let groups;
  if (ai) {
    groups = STAGES.map(g => ({ name: g.name, items: LESSONS.filter(l => l.stage === g.id).map(l => { const st = lampState(l.id), k = PATH.indexOf(l.id) + 1; return { lit: st === 'lit', html: pos => `<button type="button" class="node ${st}${nx === l ? ' here' : ''}${fresh === l.id ? ' new' : ''}" id="n-${l.id}" data-lesson="${l.id}" style="${pos}">${lampSvg(st, l.stage)}<span class="tag">${k ? `<b class="coin">${k}</b>` : ''}${esc(l.name[0])}<i>${esc(l.name[1])}</i></span></button>` }; }) }));
    const lit = LESSONS.filter(l => S.lit[l.id]).length, dim = LESSONS.filter(l => lampState(l.id) === 'dim').length;
    $('count').textContent = !S.ready ? say('Fetching your progress…', '正在读取进度……') : say(`${lit} of ${LESSONS.length} lanterns lit`, `已点亮 ${lit} / ${LESSONS.length} 盏`) + (dim ? say(`, ${dim} fading`, `，${dim} 盏快灭了`) : '');
    const todo = nx && lampState(nx.id) === 'dim' ? null : mission();
    $('next').textContent = todo ? say('Now do it: ', '现在去做：') + L(todo.name) : !nx ? say('All lit. Beautiful.', '全部点亮，真漂亮！') : (lampState(nx.id) === 'dim' ? say('Relight: ', '重新点亮：') : Object.keys(S.lit).length ? say('Next: ', '下一盏：') : say('Start here: ', '从这里开始：')) + L(nx.name);
  } else {
    const all = skillList(); groups = BRANCHES.map(([id, en, zh]) => ({ name: [en, zh], items: all.filter(s => (BRANCHES.some(b => b[0] === s.branch) ? s.branch : 'other') === id).map(s => ({ html: pos => `<button type="button" class="node${fresh === s.id ? ' new' : ''}" id="n-${esc(s.id)}" data-skill="${esc(s.id)}" style="${pos};--g:${.72 + lvl(s) * .075}" aria-label="${esc(nm(s).join(' '))}, ${esc(L(LEVELS[lvl(s)]))}">${fruitSvg(lvl(s))}<span class="tag">${esc(nm(s)[0] || nm(s)[1])}${nm(s)[0] && nm(s)[1] ? `<i>${esc(nm(s)[1])}</i>` : ''}</span></button>` })) })).filter(g => g.items.length);
    const ripe = all.filter(s => lvl(s) > 3).length;
    $('count').textContent = !S.ready ? say('Fetching your skills…', '正在读取技能……') : say(`${all.length} skills, ${ripe} ripe`, `${all.length} 项技能，${ripe} 颗成熟`);
    $('next').textContent = say('Add a skill', '添加技能');
  }
  const tree = drawTree(groups, ai);
  $('stage').style.aspectRatio = `${W}/${tree.H}`;
  $('stage').innerHTML = tree.html + (ai ? `<button type="button" class="moon" id="n-goal" style="left:79.5%;top:${18 / tree.H * 100}%">${moonSvg(earned() / target())}<span class="tag">${rm(earned())} / ${rm(target())}<i>${say('My goal', '我的目标')}</i></span></button><button type="button" class="moon" id="n-tools" style="left:21%;top:${30 / tree.H * 100}%"><svg viewBox="0 0 76 62" aria-hidden="true"><use href="#chest"/></svg><span class="tag">${say('Toolbox', '工具箱')}<i>${say(`${TOOLS} prompts`, `${TOOLS} 个提示词`)}</i></span></button>` : '') + (!ai && S.ready && !groups.length ? `<div class="void"><b>${say('Bare branches, for now.', '树枝还空着。')}</b><br>${say('Add your first skill below.', '在下面添加第一项技能吧。')}</div>` : '');
  drawGround(ai); fresh = null;
}

/* ---------- the panel ---------- */
const hero = (n, c, art) => `<div class="hero" style="--c:${c}"><svg class="twig" viewBox="0 0 200 60" aria-hidden="true"><path d="M200 2C150 0 120 16 84 14S30 30 8 26c26 0 44-18 76-20S150-10 200-8z" fill="#2b1226"/>${[[20, 26, 20], [44, 16, 70], [62, 22, 120], [92, 8, 40], [104, 22, 160], [136, 14, 100], [160, 4, 30], [176, 14, 140]].map(([x, y, q], i) => `<path transform="translate(${x} ${y}) rotate(${q})" d="M0-11Q8 0 0 11Q-8 0 0-11" fill="${['#e08a43', '#ffcf5c', '#c95c3c'][i % 3]}"/>`).join('')}</svg><h2 id="ptitle" tabindex="-1">${n}</h2>${art}</div>`;
const prompts = (id, open) => TRY[id].map(([n, t], i) => `<details class="copy"${open && !i ? ' open' : ''}><summary>${esc(L(n))}</summary><pre>${esc(L(t)).replace(/___/g, '<mark>___</mark>')}</pre><button type="button" class="go ink" data-copy>${say('Copy', '复制')}</button></details>`).join('');
const play = id => { const [k, n, by, en, zh] = PLAY[id], c = { play: [TEAL, 'M16 10h14v14H16z', 'Play with it', '动手玩'], course: ['#84500f', 'M13 13l10-5 10 5-10 5zM17 17v6q6 4 12 0v-6', 'Course', '课程'], read: ['#5b2a55', 'M23 11q-5-4-11-2v15q6-2 11 2 5-4 11-2V9q-6-2-11 2z', 'Read', '文章'] }[k]; return `<a class="vid" target="_blank" rel="noopener" href="${S.lang && zh || en}"><svg viewBox="0 0 46 34" aria-hidden="true"><rect width="46" height="34" rx="9" fill="${c[0]}"/><path d="${c[1]}" fill="#fff"/></svg><span><b>${esc(n)}</b><span>${say(c[2], c[3])} · ${esc(by)}${S.lang && !zh ? ' · 英文' : ''}</span></span></a>`; };
const bar = t => `<div class="bar"><span>${esc(t)}</span><button type="button" id="lang2">${S.lang ? 'English' : '中文'}</button><button type="button" class="x" id="close" aria-label="${say('Close', '关闭')}">×</button></div>`;
function drawPanel(keepScroll) {
  const p = $('panel'); if (!S.open) { p.hidden = true; return; }
  p.hidden = false; const y = p.scrollTop;
  if (S.open.kind === 'lesson') lessonPanel(p, lesson(S.open.id)); else if (S.open.kind === 'form') formPanel(p); else if (S.open.kind === 'goal') goalPanel(p); else if (S.open.kind === 'tools') toolsPanel(p); else skillPanel(p);
  p.scrollTop = keepScroll ? y : 0;
}
function lessonPanel(p, l) {
  const st = STAGES.find(s => s.id === l.stage), pic = PICTURES[l.id], v = VIDEOS[l.id], vids = (S.lang ? [v[1], v[0]] : v).filter(Boolean);
  p.innerHTML = bar(L(st.name) + ' · ' + L(st.sub)) + hero(`${esc(l.name[S.lang])}<small>${esc(l.name[1 - S.lang])}</small>`, BAND[l.stage], lampSvg(lampState(l.id) || 'lit', l.stage)) + `<p class="idea">${rich(L(l.idea))}</p>
  <div class="pic"><svg viewBox="0 0 320 170" id="pic" role="img" aria-label="${esc(L(l.name))}"></svg><label for="knob">${esc(L(pic.slide))}</label><input type="range" id="knob" min="${pic.min}" max="${pic.max}" value="${S.open.knob ?? pic.at}"></div>
  <ul class="notes">${l.notes.map(n => `<li>${rich(L(n))}</li>`).join('')}</ul><p class="keep">${rich(L(l.keep))}</p>${PAYS[l.id] ? `<h3>${say('How this pays', '怎么变成钱')}</h3><p>${rich(L(PAYS[l.id]))}</p>` : ''}
  <div class="jump">${[['watch', 'Watch and try', '看和试'], ['prompts', 'Prompts', '提示词'], ['riddle', 'Riddle', '灯谜'], ...(l.earn ? [['real', 'Do it', '去做']] : [])].map(x => `<button type="button" data-go="${x[0]}">${say(x[1], x[2])}</button>`).join('')}</div>
  <h3 id="watch">${say('Watch and try', '看一看，试一试')}</h3>${play(l.id)}${vids.map(x => `<a class="vid" target="_blank" rel="noopener" href="https://www.youtube.com/watch?v=${x[2]}"><svg viewBox="0 0 46 34" aria-hidden="true"><rect width="46" height="34" rx="9" fill="#c8402a"/><path d="M18 9l14 8-14 8z" fill="#fff"/></svg><span><b>${esc(x[0])}</b><span>${x === v[0] ? 'English' : '中文'}${x[1] ? ' · ' + esc(x[1]) : ''}</span></span></a>`).join('')}
  <a class="more" target="_blank" rel="noopener" href="https://www.youtube.com/results?search_query=${encodeURIComponent(l.earn ? L(l.name) + say(' skills', ' 技巧') : S.lang ? l.name[1] + ' 人工智能 讲解' : l.name[0] + ' AI explained')}">${say('Video gone? Find another', '视频失效？再找一个')}</a>
  <h3 id="prompts">${say('Copy and use', '复制来用')}</h3>${prompts(l.id, true)}
  <section class="riddle" id="riddle"></section>${l.earn ? `<section class="do" id="real"><h3>${say('Now do it for real', '现在真的去做')}</h3><p>${rich(L(l.earn))}</p>${tick(l)}</section>` : ''}`;
  const draw = () => $('pic').innerHTML = pic.draw(+$('knob').value, S.lang); draw();
  $('knob').oninput = () => { S.open.knob = +$('knob').value; draw(); };
  drawRiddle(l);
}
const tick = l => { const on = !!S.earn['did-' + l.id]; return `<button type="button" class="tick" data-did="${l.id}" aria-pressed="${on}"><span aria-hidden="true">${on ? '✓' : ''}</span>${on ? say('Done', '做到了') : say('I did it', '我做到了')}</button>`; };
function goalPanel(p) {
  const all = income(), sum = earned(), aim = target(), d = S.draft || {}, lit = PATH.filter(id => S.lit[id]).length;
  p.innerHTML = bar(say('The goal', '目标')) + `<div class="goal">${moonSvg(sum / aim)}<h2 id="ptitle" tabindex="-1">${rm(sum)}<small>${say(`of ${rm(aim)} earned`, `目标 ${rm(aim)}`)}</small></h2></div>
  <p class="idea">${sum >= aim ? say('Full moon. You did it. Set a bigger goal below.', '满月了，你做到了！在下面定一个更大的目标吧。') : say('Stand out and get paid. The moon fills as real money comes in, so lessons alone will not move it.', '脱颖而出，赚到钱。真的有收入，月亮才会变圆，光上课它是不会动的。')}</p>
  <h3>${say('The way there', '怎么走到')}</h3><p>${say(`${lit} of ${PATH.length} numbered lanterns lit. Then ${MISSIONS.length} things to do in real life:`, `编号的灯已点亮 ${lit} / ${PATH.length} 盏。然后是 ${MISSIONS.length} 件要真的去做的事：`)}</p>
  <ul class="notes">${MISSIONS.map(l => `<li><b>${esc(L(l.name))}</b><br>${rich(L(l.earn))}<br>${tick(l)}</li>`).join('')}</ul>
  <h3>${say('Log income', '记录收入')}</h3><form id="cash"><label for="c-rm">${say('Amount in RM', '金额（RM）')}</label><input id="c-rm" name="rm" type="number" inputmode="decimal" min="0.01" max="10000000" step="0.01" required value="${esc(d.rm)}"><label for="c-what">${say('What for?', '什么收入？')}</label><input id="c-what" name="what" maxlength="80" value="${esc(d.what)}"><button class="go ink">${say('Add', '添加')}</button></form>
  <ul class="notes">${all.map(m => `<li class="cash"><span>${esc(m.what) || say('Income', '收入')}<small>${new Date(m.at).toLocaleDateString(S.lang ? 'zh-CN' : 'en-GB')}</small></span><b>${rm(+m.rm)}</b><button type="button" class="lnk" data-undo="${esc(m.id)}">${say('Remove', '删除')}</button></li>`).join('')}</ul>
  <h3>${say('Change the goal', '更改目标')}</h3><form id="aim"><label for="g-rm">${say('Target in RM', '目标（RM）')}</label><input id="g-rm" type="number" inputmode="decimal" min="1" max="10000000" step="0.01" required value="${aim}"><button class="go ink">${say('Set goal', '设定目标')}</button></form>`;
  const again = () => { S.draft = null; render(); drawPanel(true); };
  $('cash').oninput = () => S.draft = Object.fromEntries(new FormData($('cash')));
  $('cash').onsubmit = e => { e.preventDefault(); const v = Object.fromEntries(new FormData($('cash'))); if (!S.ready) return save(); save('earn', 'm' + Date.now().toString(36), { rm: Math.round(v.rm * 100) / 100, what: v.what.trim(), at: Date.now() }); again(); toast(say('Logged. Real money counts.', '记下了，这是真的收入！')); };
  $('aim').onsubmit = e => { e.preventDefault(); save('earn', 'goal', { target: +$('g-rm').value }); again(); };
  p.querySelectorAll('[data-undo]').forEach(b => b.onclick = () => { if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = say('Sure?', '确定？'); return; } save('earn', b.dataset.undo, null); again(); });
}
function toolsPanel(p) {
  p.innerHTML = bar(say('Toolbox', '工具箱')) + hero(`${say('Toolbox', '工具箱')}<small>${say('工具箱', 'Toolbox')}</small>`, '#6d2440', '<svg viewBox="0 0 76 62" aria-hidden="true"><use href="#chest"/></svg>') + `<p class="idea">${say('Prompts and templates to copy. Fill in the ___ and paste into Claude or any other AI.', '可以直接复制的提示词和模板。填好 ___，贴到 Claude 或其他 AI 里。')}</p>
  <form id="find" role="search"><label for="f-q">${say('Find a prompt', '找提示词')}</label><input id="f-q" name="q" type="search" autocomplete="off" value="${esc(S.draft?.q)}"></form><p id="none" role="status"></p>
  ${[...STAGES].reverse().map(g => `<section class="kit"><h3>${esc(L(g.name))}</h3>${LESSONS.filter(l => l.stage === g.id).map(l => prompts(l.id)).join('')}</section>`).join('')}
  <h3>${say('Free training in Malaysia', '马来西亚的免费培训')}</h3><a class="vid" target="_blank" rel="noopener" href="https://www.mydigital.gov.my/ai-untuk-rakyat/"><span><b>AI untuk Rakyat</b><span>${say('Ministry of Digital. For Malaysian citizens aged 18 to 30, in English and BM. Check the site for current rules.', '数码部主办，18 至 30 岁马来西亚公民，英语和马来语。最新条件请看官网。')}</span></span></a>`;
  const run = () => { const q = $('f-q').value.trim().toLowerCase(); let n = 0; p.querySelectorAll('.kit').forEach(k => { let m = 0; k.querySelectorAll('.copy').forEach(d => { const hit = d.textContent.toLowerCase().includes(q); d.hidden = !hit; m += hit; }); k.hidden = !m; n += m; }); $('none').textContent = n ? '' : say('Nothing matches. Try a shorter word.', '没有找到，换个短一点的词试试。'); };
  $('find').oninput = () => { S.draft = { q: $('f-q').value }; run(); }; $('find').onsubmit = e => e.preventDefault(); run();
}
async function copy(b) {
  const el = b.previousElementSibling; let ok = true;
  try { await navigator.clipboard.writeText(el.textContent); } catch { const s = getSelection(); s.removeAllRanges(); const g = document.createRange(); g.selectNodeContents(el); s.addRange(g); ok = document.execCommand('copy'); if (ok) s.removeAllRanges(); }
  toast(ok ? say('Copied. Fill in the blanks.', '已复制，记得填空。') : say('Selected. Now choose Copy.', '已选中，请点“拷贝”。'));
}
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const newQuiz = l => ({ id: l.id, left: shuffle([0, 1, 2]).map(q => [q, shuffle([0, 1, 2])]), pick: null, done: false });
function drawRiddle(l) {
  const el = $('riddle'), z = S.quiz && S.quiz.id === l.id ? S.quiz : null, st = lampState(l.id);
  const head = `<h3>${say('Lantern riddle', '猜灯谜')}</h3>`;
  if (!z) {
    el.innerHTML = head + `<p>${st === 'lit' ? say('This lantern is lit. You can still practise.', '这盏灯亮着，也可以再练一次。') : st === 'dim' ? say('It has been a while and this one is fading. Answer again to relight it.', '有一阵子没复习，灯快灭了，再答一次就能点亮。') : say('Three questions. A wrong one comes back until you get it.', '三道题，答错的会再出现，直到答对。')}</p><button type="button" class="go" id="begin">${st === 'lit' ? say('Practise', '再练一次') : say('Light this lantern', '点亮这盏灯')}</button>`;
    $('begin').onclick = () => { S.quiz = newQuiz(l); drawRiddle(l); };
  } else if (z.done) {
    const nx = nextLesson(), d = S.lit[l.id], days = d ? Math.max(1, Math.round((d.at + GAPS[Math.min(d.n, GAPS.length) - 1] * DAY - Date.now()) / DAY)) : 3;
    el.innerHTML = `<div class="done">${lampSvg('lit', l.stage)}<h3>${say('Lantern lit', '灯亮了')}</h3><p>${say(`It will start to fade in ${days} days, so you come back and it sticks.`, `${days} 天后它会慢慢变暗，提醒你回来复习，才记得牢。`)}</p></div>` + (nx && nx !== l ? `<button type="button" class="go" id="onward">${say('Next: ', '下一盏：')}${esc(L(nx.name))}</button>` : '') + `<button type="button" class="opt" id="see" style="text-align:center">${say('See it on the tree', '回到树上看看')}</button>`;
    if ($('onward')) $('onward').onclick = () => openIt({ kind: 'lesson', id: nx.id });
    $('see').onclick = closeIt;
  } else {
    const [qi, order] = z.left[0], q = l.quiz[qi], a = z.pick;
    el.innerHTML = head + `<p>${say(`${z.left.length} to go`, `还剩 ${z.left.length} 题`)}</p><div class="q">${esc(L(q.q))}</div>` + order.map(o => `<button type="button" class="opt${a === null ? '' : o === 0 ? ' yes' : o === a ? ' no' : ''}" data-o="${o}" ${a === null ? '' : 'disabled'}>${esc(L(q.o[o]))}</button>`).join('') + (a === null ? '' : `<p class="why" role="status"><b>${a === 0 ? say('Right. ', '对了！') : say('Not quite. ', '差一点。')}</b>${esc(L(q.why))}</p><button type="button" class="go" id="more">${z.left.length === 1 && a === 0 ? say('Light it', '点灯') : say('Continue', '继续')}</button>`);
    el.querySelectorAll('[data-o]').forEach(b => b.onclick = () => { z.pick = +b.dataset.o; drawRiddle(l); $('more').focus({ preventScroll: true }); $('more').scrollIntoView({ block: 'nearest' }); });
    if ($('more')) $('more').onclick = () => { const it = z.left.shift(); if (z.pick !== 0) z.left.push([it[0], shuffle([0, 1, 2])]); z.pick = null; if (!z.left.length) { z.done = true; light(l.id); } drawRiddle(l); el.scrollIntoView({ block: 'nearest' }); };
  }
}
function light(id) {
  const st = lampState(id); if (st === 'lit') return;
  save('lit', id, { at: Date.now(), n: (S.lit[id]?.n || 0) + 1 }); fresh = id; render();
}
function skillPanel(p) {
  const s = S.skills[S.open.id]; if (!s) return closeIt();
  const n = nm(s), l = lvl(s), b = BRANCHES.find(b => b[0] === s.branch) || BRANCHES[6], one = S.lang ? n[1] || n[0] : n[0] || n[1], two = one === n[0] ? n[1] : n[0];
  p.innerHTML = bar(S.lang ? b[2] : b[1]) + hero(`${esc(one)}<small>${esc(two)}</small>`, '#2c666e', fruitSvg(l)) + `
  <h3>${say('How ripe is it?', '有多熟？')}</h3><div class="lv">${LEVELS.map((x, i) => `<button type="button" data-l="${i}" aria-pressed="${i === l}" aria-label="${esc(L(x))}">${fruitSvg(i)}${i}</button>`).join('')}</div><p class="keep">${esc(L(LEVELS[l]))}</p>
  ${s.guess ? `<p class="hint">${say('Claude guessed this level. Tap the right one.', '这个等级是 Claude 猜的，点一下改成你的真实水平。')}</p>` : ''}
  ${L(s.note) ? `<h3>${say('What I do', '我在做什么')}</h3><p>${esc(L(s.note))}</p>` : ''}${L(s.next) ? `<h3>${say('To ripen it', '下一步')}</h3><p>${esc(L(s.next))}</p>` : ''}
  <p><button type="button" class="lnk" id="edit">${say('Edit', '编辑')}</button><button type="button" class="lnk" id="del">${say('Remove', '删除')}</button></p><div id="sure"></div>`;
  p.querySelectorAll('[data-l]').forEach(x => x.onclick = () => { const id = S.open.id; save('skills', id, { ...S.skills[id], level: +x.dataset.l, guess: false }); fresh = id; render(); drawPanel(true); });
  $('edit').onclick = () => openIt({ kind: 'form', id: S.open.id });
  $('del').onclick = () => { $('sure').innerHTML = `<p><b>${say('Remove this skill for good?', '确定永久删除？')}</b></p><button type="button" class="lnk" id="yes">${say('Yes, remove', '删除')}</button><button type="button" class="lnk" id="no">${say('Keep it', '保留')}</button>`; $('yes').onclick = () => { save('skills', S.open.id, null); closeIt(); render(); }; $('no').onclick = () => $('sure').innerHTML = ''; $('yes').focus(); };
}
function formPanel(p) {
  const id = S.open.id, s = id ? S.skills[id] : null, d = S.draft || (s ? { en: nm(s)[0], zh: nm(s)[1], branch: s.branch, level: lvl(s), note: L(s.note || ''), next: L(s.next || '') } : { branch: 'other', level: 1 });
  p.innerHTML = bar(id ? say('Edit skill', '编辑技能') : say('New skill', '新技能')) + `<h2 id="ptitle" tabindex="-1">${id ? say('Edit skill', '编辑技能') : say('Hang a new fruit', '挂上一颗新柿子')}</h2><form id="form">
  <label for="f-en">${say('Name in English', '英文名称')}</label><input id="f-en" name="en" maxlength="40" value="${esc(d.en)}"><label for="f-zh">${say('Name in Chinese', '中文名称')}</label><input id="f-zh" name="zh" maxlength="20" value="${esc(d.zh)}">
  <label for="f-branch">${say('Branch', '树枝')}</label><select id="f-branch" name="branch">${BRANCHES.map(b => `<option value="${b[0]}"${b[0] === d.branch ? ' selected' : ''}>${b[1]} ${b[2]}</option>`).join('')}</select>
  <label for="f-level">${say('Level', '等级')}</label><select id="f-level" name="level">${LEVELS.map((x, i) => `<option value="${i}"${i === +d.level ? ' selected' : ''}>${i}. ${esc(L(x))}</option>`).join('')}</select>
  <label for="f-note">${say('What I do', '我在做什么')}</label><textarea id="f-note" name="note" maxlength="600">${esc(d.note)}</textarea><label for="f-next">${say('Next step', '下一步')}</label><textarea id="f-next" name="next" maxlength="600">${esc(d.next)}</textarea>
  <button class="go ink">${say('Save', '保存')}</button></form>`;
  $('form').oninput = () => S.draft = Object.fromEntries(new FormData($('form')));
  $('form').onsubmit = e => { e.preventDefault(); const v = Object.fromEntries(new FormData($('form'))), en = v.en.trim(), zh = v.zh.trim(); if (!en && !zh) { toast(say('Give it a name first.', '先写个名字。')); return $('f-en').focus(); }
    const put = (old, t) => { const a = Array.isArray(old) ? [...old] : ['', '']; a[S.lang] = t.trim(); if (!t.trim()) a[1 - S.lang] = ''; return a; };
    const key = id || 's' + Date.now().toString(36); save('skills', key, { ...(s || { order: Date.now() }), name: [en, zh], branch: v.branch, level: +v.level, guess: !!s?.guess && +v.level === lvl(s), note: put(s?.note, v.note), next: put(s?.next, v.next) }); S.draft = null; fresh = key; S.open = { kind: 'skill', id: key }; render(); drawPanel(); };
}
function openIt(o) { if (!S.open) back = document.activeElement; S.open = o; S.quiz = null; S.draft = null; document.body.classList.add('open'); drawPanel(); $('ptitle').focus({ preventScroll: true }); }
function closeIt() { const o = S.open; S.open = S.quiz = S.draft = null; document.body.classList.remove('open'); drawPanel(); const n = o?.id && $('n-' + o.id); if (n) { n.scrollIntoView({ block: 'center' }); n.focus({ preventScroll: true }); } else back?.isConnected && back.focus(); }

/* ---------- saving ---------- */
const local = { get() { try { return JSON.parse(localStorage.skilltrees || '{}'); } catch { return {}; } }, put() { try { localStorage.skilltrees = JSON.stringify({ lit: S.lit, skills: S.skills, earn: S.earn }); return true; } catch { return false; } } };
const queue = {}; // one write at a time per document
function save(kind, id, data) {
  if (!S.ready) return toast(say('Still loading. Try again in a moment.', '还在读取，请稍后再试。'));
  const old = S[kind][id]; if (data) S[kind][id] = data; else delete S[kind][id];
  if (!store) { if (!local.put()) toast(say('This browser would not save that.', '浏览器没能保存。')); return; }
  const k = kind + id, ref = store[kind].doc(id);
  queue[k] = (queue[k] || Promise.resolve()).then(() => data ? ref.set(data) : ref.delete()).catch(e => { console.error(e); if (S[kind][id] === data || !data) { if (old) S[kind][id] = old; else delete S[kind][id]; } toast(say('That did not save. Check your connection and try again.', '没有保存成功，请检查网络再试。')); render(); });
}
async function connect() {
  const use = window.claude?.use, [db, user] = use ? await Promise.all([claude.use('db'), claude.use('user')]) : [], uid = await user?.id?.();
  if (!db || !uid) { Object.assign(S, local.get()); S.ready = true; render(); if (S.open && !S.quiz && !S.draft) drawPanel(true); if (use) toast(say('Not synced: saving on this device only.', '未同步：只保存在这台设备。')); return; }
  const root = 'data/users/' + uid + '/lists/'; store = { lit: db.collection(root + 'lit'), skills: db.collection(root + 'skills'), earn: db.collection(root + 'earn') };
  const got = {}, slow = setTimeout(() => toast(say('Slow connection. Your progress will appear when it answers.', '网络有点慢，连上后就会显示进度。')), 10000);
  for (const kind of ['lit', 'skills', 'earn']) store[kind].onSnapshot(snap => {
    const now = Object.fromEntries(snap.docs.map(d => [d.id, d.data()])), same = JSON.stringify(now) === JSON.stringify(S[kind]);
    S[kind] = now; if (!snap.metadata.fromCache) got[kind] = 1;
    const was = S.ready; S.ready = !!(got.lit && got.skills && got.earn); if (S.ready) clearTimeout(slow);
    if (!same || was !== S.ready) { render(); if (S.open?.kind === 'skill') S.skills[S.open.id] ? drawPanel(true) : closeIt(); else if (S.open?.kind === 'lesson' && !S.quiz) drawRiddle(lesson(S.open.id)); else if (S.open?.kind === 'goal' && !S.draft) drawPanel(true); }
  }, e => { clearTimeout(slow); console.error(e); toast(say('Could not load your progress. Reload the page to try again.', '读取进度失败，请重新打开页面。')); });
}

/* ---------- events ---------- */
const flip = () => { const d = S.draft; S.lang = 1 - S.lang; try { localStorage.skilllang = S.lang; } catch {} render(); S.draft = d; drawPanel(true); };
const route = () => { const t = location.hash === '#mine' ? 'mine' : 'ai'; if (t === S.tab) return; S.tab = t; if (S.open) closeIt(); render(); scrollTo(0, 0); };
$('lang').onclick = flip;
$('stage').onclick = e => { const m = e.target.closest('.moon'); if (m) { const k = m.id.slice(2); return openIt({ kind: k, id: k }); } const b = e.target.closest('.node'); if (b) openIt(b.dataset.lesson ? { kind: 'lesson', id: b.dataset.lesson } : { kind: 'skill', id: b.dataset.skill }); };
$('next').onclick = () => { if (S.tab === 'mine') return openIt({ kind: 'form' }); const d = nextLesson(), n = d && lampState(d.id) === 'dim' ? d : mission() || d; if (n) { $('n-' + n.id).scrollIntoView({ block: 'center' }); const todo = n === mission(); openIt({ kind: 'lesson', id: n.id }); if (todo) document.querySelector('.do').scrollIntoView(); } };
$('panel').onclick = e => { const did = e.target.closest('[data-did]')?.dataset.did;
  if (did) { save('earn', 'did-' + did, S.earn['did-' + did] ? null : { did: Date.now() }); render(); const b = document.querySelector(`[data-did="${did}"]`); b.outerHTML = tick(lesson(did)); document.querySelector(`[data-did="${did}"]`).focus({ preventScroll: true }); return; }
  const go = e.target.dataset.go; if (go) return $(go).scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
  if ('copy' in e.target.dataset) return copy(e.target);
  if (e.target.id === 'close') closeIt(); if (e.target.id === 'lang2') { flip(); $('lang2').focus({ preventScroll: true }); } };
addEventListener('keydown', e => { if (!S.open) return; if (e.key === 'Escape') return closeIt();
  if (e.key === 'Tab' && innerWidth < 900) { const f = [...$('panel').querySelectorAll('a,button:not([disabled]),input,select,textarea,summary')].filter(x => x.offsetParent), a = document.activeElement; if (e.shiftKey ? a === f[0] || a === $('ptitle') : a === f.at(-1)) { e.preventDefault(); (e.shiftKey ? f.at(-1) : f[0]).focus(); } } });
addEventListener('hashchange', route);
function start(d) {
  try { S.lang = +localStorage.skilllang || 0; } catch {}
  if (d?.S) Object.assign(S, d.S); else if (location.hash === '#mine') S.tab = 'mine';
  render(); if (S.open) drawPanel(); connect();
}
const hot = window.claude?.hot;
hot?.snapshot?.(() => ({ S: { tab: S.tab, lang: S.lang, open: S.open, quiz: S.quiz, draft: S.draft } }));
hot?.ready ? hot.ready(start) : start(hot?.data);
}
