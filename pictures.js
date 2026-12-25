// One small moving picture per lesson. draw(t) takes the slider value and returns SVG for a 320×170 box.
const INK = '#3a1a2e', RED = '#c8402a', GOLD = '#efa02f', TEAL = '#22706d', PALE = '#f1d9b2', SOFT = '#a5808a';
const T = (x, y, s, o = {}) => `<text x="${x}" y="${y}" fill="${o.c || INK}" font-size="${o.s || 13}" font-weight="${o.w || 500}" text-anchor="${o.a || 'middle'}">${s}</text>`;
const LN = (a, b, c, d, col = INK, w = 2, x = '') => `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="${col}" stroke-width="${w}" stroke-linecap="round" ${x}/>`;
const DOT = (x, y, r, f = INK, x2 = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${x2}/>`;
const BOX = (x, y, w, h, f = PALE, s = 'none', r = 7) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" stroke="${s}" stroke-width="1.6"/>`;
const RNG = seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const PT = (f, a, b, n = 60) => Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return x.toFixed(1) + ',' + f(x).toFixed(1); }).join(' ');
const SOFTMAX = (v, temp) => { const e = v.map(x => Math.exp(x / temp)), s = e.reduce((a, b) => a + b); return e.map(x => x / s); };
const BARS = (rows, x0 = 92) => rows.map(([n, p], i) => T(x0 - 8, 41 + i * 30, n, { a: 'end' }) + BOX(x0, 27 + i * 30, Math.max(2, p * (270 - x0)), 20, i ? GOLD : RED, 'none', 4) + T(x0 + 6 + Math.max(2, p * (270 - x0)), 42 + i * 30, Math.round(p * 100) + '%', { a: 'start' })).join('');

// least-squares polynomial fit on x in [-1,1]
function polyfit(xs, ys, d) {
  const cheb = x => { const b = [1, x]; for (let i = 2; i <= d; i++) b.push(2 * x * b[i - 1] - b[i - 2]); return b.slice(0, d + 1); };
  const n = d + 1, A = Array.from({ length: n }, () => Array(n + 1).fill(0));
  xs.forEach((x, k) => { const b = cheb(x); for (let i = 0; i < n; i++) { for (let j = 0; j < n; j++) A[i][j] += b[i] * b[j]; A[i][n] += b[i] * ys[k]; } });
  for (let i = 0; i < n; i++) {
    let p = i; for (let r = i + 1; r < n; r++) if (Math.abs(A[r][i]) > Math.abs(A[p][i])) p = r;
    [A[i], A[p]] = [A[p], A[i]];
    for (let r = 0; r < n; r++) if (r !== i) { const f = A[r][i] / A[i][i]; for (let c = i; c <= n; c++) A[r][c] -= f * A[i][c]; }
  }
  const w = A.map((r, i) => r[n] / r[i]);
  return x => cheb(x).reduce((s, b, i) => s + b * w[i], 0);
}

const PICTURES = {
  'what-is-ai': { slide: ['Go deeper', '往里走'], min: 0, max: 3, at: 0, draw(t, L) {
    const R = [[78, ['AI', '人工智能']], [58, ['Machine learning', '机器学习']], [39, ['Deep learning', '深度学习']], [20, ['Chatbots', '聊天机器人']]];
    const say = [['Anything that acts clever', '看起来聪明的都算'], ['Learns from examples', '从例子里学'], ['Many-layered networks', '很多层的网络'], ['Writes new text', '能写出新文字']];
    return R.map(([r], i) => DOT(92, 164 - r, r, i === t ? RED : i < t ? '#f6e4c4' : [PALE, '#ecc98f', '#e4b56a', GOLD][i], `stroke="${INK}" stroke-width="1.4"`)).join('')
      + R.map(([, n], i) => T(190, 40 + i * 30, n[L], { a: 'start', w: i === t ? 800 : 500, c: i === t ? RED : INK, s: 15 })).join('') + T(190, 160, say[t][L], { a: 'start', s: 13 });
  } },
  data: { slide: ['Number of examples', '例子的数量'], min: 2, max: 40, at: 4, draw(t, L) {
    const r = RNG(77), P = Array.from({ length: 40 }, () => { const x = r() * 2 - 1; return [x, .55 * x + (r() + r() + r() - 1.5) * .62]; }).slice(0, t);
    const f = polyfit(P.map(p => p[0]), P.map(p => p[1]), 1), X = x => 160 + x * 140, Y = y => 84 - y * 62;
    return LN(X(-1), Y(-.55), X(1), Y(.55), TEAL, 3, 'stroke-dasharray="2 7"') + LN(X(-1), Y(f(-1)), X(1), Y(f(1)), RED, 3) + P.map(p => DOT(X(p[0]), Math.min(144, Y(p[1])), 4)).join('')
      + T(20, 166, ['Red: what it learned', '红线：它学到的'][L], { a: 'start', c: RED }) + T(300, 166, ['Dotted: the truth', '虚线：真相'][L], { a: 'end', c: TEAL });
  } },
  math: { slide: ['Angle between the arrows', '箭头之间的角度'], min: 0, max: 180, at: 40, draw(t, L) {
    const a = t * Math.PI / 180, c = Math.cos(a), arrow = (an, col) => { const x = 110 + 84 * Math.cos(an), y = 118 - 84 * Math.sin(an), h = d => `${x - 13 * Math.cos(an + d)},${y + 13 * Math.sin(an + d)}`; return LN(110, 118, x, y, col, 4) + `<polygon points="${x + 3 * Math.cos(an)},${y - 3 * Math.sin(an)} ${h(.45)} ${h(-.45)}" fill="${col}"/>`; };
    return arrow(0, TEAL) + arrow(a, RED) + DOT(110, 118, 5) + T(258, 78, c.toFixed(2).replace('-', '−'), { s: 34, w: 800, c: RED }) + T(258, 104, ['dot product', '点积'][L]) + T(258, 134, (t < 35 ? ['very similar', '非常像'] : t < 80 ? ['a bit similar', '有点像'] : t <= 100 ? ['unrelated', '没关系'] : ['opposite', '相反'])[L], { w: 800, s: 15 });
  } },
  ml: { slide: ['You are the learner: move the line', '你来当机器：移动分界线'], min: 0, max: 100, at: 18, draw(t, L) {
    const r = RNG(12), P = Array.from({ length: 30 }, (_, i) => { const k = i % 2; return [k, Math.min(98, Math.max(2, (k ? 71 : 33) + (r() + r() - 1) * 34)), 22 + r() * 98]; });
    const X = x => 20 + x * 2.8, bad = P.filter(([k, x]) => (x > t ? 1 : 0) !== k);
    return BOX(X(0), 12, X(t) - X(0), 118, '#d7e4d6', 'none', 0) + BOX(X(t), 12, X(100) - X(t), 118, '#f6d3bd', 'none', 0) + P.map(p => (p[0] ? DOT(X(p[1]), p[2], 6, RED) : DOT(X(p[1]), p[2], 6, TEAL)) + (bad.includes(p) ? DOT(X(p[1]), p[2], 10, 'none', `stroke="${INK}" stroke-width="2"`) : '')).join('') + LN(X(t), 8, X(t), 134, INK, 4)
      + T(160, 158, [`${bad.length} mistakes`, `错了 ${bad.length} 个`][L] + (bad.length <= 2 ? ['. That is learning!', '，这就是学习！'][L] : ''), { s: 17, w: 800, c: bad.length <= 2 ? TEAL : RED });
  } },
  neuron: { slide: ['Weight on “sunny”', '“晴天”的权重'], min: -20, max: 20, at: 12, draw(t, L) {
    const w = t / 10, s = w - .8 + .3, o = Math.max(0, s), ln = (y, v) => LN(66, y, 158, 84, v >= 0 ? RED : TEAL, 1.5 + Math.abs(v) * 4), sg = v => v.toFixed(1).replace('-', '−');
    return ln(44, w) + ln(126, -.8) + LN(190, 84, 250, 84, INK, 2 + o * 3) + DOT(48, 44, 24, PALE, `stroke="${INK}"`) + DOT(48, 126, 24, PALE, `stroke="${INK}"`) + DOT(176, 84, 30, GOLD, `stroke="${INK}"`) + DOT(272, 84, 26, `rgb(${Math.round(120 + o * 60)},${Math.round(90 + o * 40)},60)`)
      + T(48, 48, ['sunny', '晴天'][L]) + T(48, 130, ['busy', '忙'][L]) + T(116, 46, '× ' + sg(w), { w: 800 }) + T(116, 136, '× −0.8', { w: 800 }) + T(176, 82, ['sum', '总和'][L], { s: 12 }) + T(176, 98, sg(s), { w: 800, s: 15 }) + T(272, 89, sg(o), { w: 800, s: 16, c: '#fff' }) + T(222, 158, o > 0 ? ['Go to the park!', '去公园！'][L] : ['Stay home (ReLU gives 0)', '待在家（ReLU 输出 0）'][L], { w: 800 }) + T(176, 40, ['bias +0.3', '偏置 +0.3'][L], { s: 12 });
  } },
  training: { slide: ['Training steps', '训练步数'], min: 0, max: 24, at: 3, draw(t, L) {
    const f = x => .5 * x * x + .22 * Math.sin(3 * x) + .3, g = x => x + .66 * Math.cos(3 * x), X = x => 160 + x * 68, Y = y => 132 - y * 46;
    let x = -1.95; const S = [x]; for (let i = 0; i < t; i++) S.push(x -= .16 * g(x));
    return `<polyline points="${PT(p => Y(f((p - 160) / 68)), 14, 306)}" fill="none" stroke="${INK}" stroke-width="3"/>` + S.slice(0, -1).map(s => DOT(X(s), Y(f(s)) - 9, 4, PALE, `stroke="${SOFT}"`)).join('') + DOT(X(x), Y(f(x)) - 11, 10, RED) + T(170, 26, ['loss ', '损失 '][L] + f(x).toFixed(2), { s: 18, w: 800, c: RED }) + T(160, 164, ['Each step goes downhill', '每一步都往下走'][L]);
  } },
  backprop: { slide: ['Play one training step', '播放一次训练'], min: 0, max: 7, at: 1, draw(t, L) {
    const lay = [3, 4, 4, 1], X = i => 46 + i * 70, Y = (i, j) => 74 + (j - (lay[i] - 1) / 2) * 33, back = t > 3, on = back ? 7 - t : t; let s = '';
    for (let i = 0; i < 3; i++) { const hot = back ? i >= on - 1 && t > 4 - 1 && i >= 6 - t : i < on; for (let a = 0; a < lay[i]; a++) for (let b = 0; b < lay[i + 1]; b++) s += LN(X(i), Y(i, a), X(i + 1), Y(i + 1, b), hot ? (back ? TEAL : RED) : '#d9bfa4', hot ? 2.2 : 1); }
    lay.forEach((n, i) => { for (let j = 0; j < n; j++) s += DOT(X(i), Y(i, j), 11, back ? (i >= 7 - t ? TEAL : PALE) : i <= on ? RED : PALE, `stroke="${INK}"`); });
    return s + T(293, 64, ['loss', '损失'][L]) + T(293, 86, t > 3 ? '0.8' : t === 3 ? '?' : '–', { s: 20, w: 800, c: RED }) + T(160, 162, (back ? ['Backward: who is to blame?', '反向：谁该负责？'] : ['Forward: make a guess', '前向：先猜一个答案'])[L], { w: 800, s: 15, c: back ? TEAL : RED });
  } },
  overfit: { slide: ['Model complexity', '模型复杂度'], min: 1, max: 9, at: 3, draw(t, L) {
    const r = RNG(5), truth = x => .55 * Math.sin(2.6 * x), mk = n => Array.from({ length: n }, (_, i) => { const x = -1 + 2 * (i + .1 + r() * .8) / n; return [x, truth(x) + (r() + r() - 1) * .42]; }), A = mk(11), B = mk(11);
    const f = polyfit(A.map(p => p[0]), A.map(p => p[1]), t), e = D => Math.sqrt(D.reduce((s, [x, y]) => s + (f(x) - y) ** 2, 0) / D.length), X = x => 160 + x * 142, Y = y => 70 - y * 60, cl = v => Math.max(4, Math.min(134, v)), a0 = X(A[0][0]), a1 = X(A[10][0]);
    return `<polyline points="${PT(p => cl(Y(f((p - 160) / 142))), a0, a1, 140)}" fill="none" stroke="${INK}" stroke-width="3"/>` + A.map(p => DOT(X(p[0]), Y(p[1]), 5.5, RED)).join('') + B.map(p => DOT(X(p[0]), Y(p[1]), 5, 'none', `stroke="${TEAL}" stroke-width="2.4"`)).join('')
      + T(12, 162, ['● training error ', '● 训练误差 '][L] + e(A).toFixed(2), { a: 'start', c: RED, w: 800 }) + T(308, 162, ['○ test error ', '○ 测试误差 '][L] + Math.min(9.99, e(B)).toFixed(2), { a: 'end', c: TEAL, w: 800 });
  } },
  cnn: { slide: ['Slide the filter', '滑动滤波器'], min: 0, max: 35, at: 15, draw(t, L) {
    const I = ['00000000', '01111110', '00000110', '00001100', '00011000', '00110000', '00110000', '00000000'].map(r => [...r].map(Number)), K = [[-1, 0, 1], [-1, 0, 1], [-1, 0, 1]], c = 16, o = [];
    for (let y = 0; y < 6; y++) for (let x = 0; x < 6; x++) { let s = 0; for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) s += I[y + a][x + b] * K[a][b]; o.push(s); }
    const px = t % 6, py = t / 6 | 0;
    return I.map((r, y) => r.map((v, x) => BOX(14 + x * c, 14 + y * c, c - 1, c - 1, v ? INK : '#f7e6c8', 'none', 1)).join('')).join('') + `<rect x="${13 + px * c}" y="${13 + py * c}" width="${c * 3 + 1}" height="${c * 3 + 1}" fill="${GOLD}" fill-opacity=".35" stroke="${RED}" stroke-width="3"/>`
      + T(166, 82, '→', { s: 24 }) + o.map((v, i) => i > t ? BOX(190 + i % 6 * 20, 18 + (i / 6 | 0) * 20, 19, 19, '#f3e2c6', 'none', 2) : BOX(190 + i % 6 * 20, 18 + (i / 6 | 0) * 20, 19, 19, v > 0 ? `rgba(200,64,42,${.25 + v / 4})` : v < 0 ? `rgba(34,112,109,${.25 - v / 4})` : '#fff', i === t ? INK : 'none', 2)).join('')
      + T(78, 162, ['picture of a 7', '一张“7”的图'][L]) + T(250, 162, ['edges found: ', '边缘得分：'][L] + String(o[t]).replace('-', '−'), { w: 800, c: RED });
  } },
  diffusion: { slide: ['Denoising steps', '去噪步数'], min: 0, max: 20, at: 9, draw(t, L) {
    const art = ['......kk......', '......kk......', '....kkkkkk....', '...rrryyrrr...', '..rrryyyyrrr..', '.rrrryyyyrrrr.', '.rrrryyyyrrrr.', '.rrrryyyyrrrr.', '..rrryyyyrrr..', '...rrryyrrr...', '....kkkkkk....', '......yy......', '......yy......', '......yy......'], C = { '.': [52, 30, 58], k: [120, 62, 32], r: [226, 84, 40], y: [255, 206, 96] }, r = RNG(99), k = (t / 20) ** 1.3;
    return art.map((row, y) => [...row].map((ch, x) => { const n = [r() * 255, r() * 255, r() * 255]; return `<rect x="${14 + x * 10.4}" y="${10 + y * 10.4}" width="10.8" height="10.8" fill="rgb(${C[ch].map((v, i) => Math.round(v * k + n[i] * (1 - k))).join()})"/>`; }).join('')).join('')
      + T(238, 62, ['noise left', '剩下的噪点'][L]) + T(238, 98, Math.round((1 - k) * 100) + '%', { s: 34, w: 800, c: RED }) + T(238, 128, ['“a red lantern', '“夜里的'][L]) + T(238, 145, ['at night”', '红灯笼”'][L]);
  } },
  tokens: { slide: ['Glue common pairs together', '把常见的组合粘起来'], min: 0, max: 4, at: 0, draw(t, L) {
    const S = ['l o w|l o w e r|l o w e s t|n e w e s t', 'lo w|lo w e r|lo w e s t|n e w e s t', 'low|low e r|low e s t|n e w e s t', 'low|low e r|low es t|n e w es t', 'low|low e r|low est|n e w est'], say = [['Start: single letters', '开始：一个个字母'], ['l + o → lo', 'l + o → lo'], ['lo + w → low', 'lo + w → low'], ['e + s → es', 'e + s → es'], ['es + t → est', 'es + t → est']], col = [PALE, '#f3c27a', '#eda488', '#b9d2c3'];
    let n = 0; const rows = S[t].split('|').map((w, i) => { let x = 24; return w.split(' ').map(k => { n++; const wd = 16 + k.length * 10, s = BOX(x, 12 + i * 32, wd, 26, col[k.length > 2 ? 2 : k.length - 1], INK) + T(x + wd / 2, 30 + i * 32, k, { s: 16, w: 700 }); x += wd + 5; return s; }).join(''); }).join('');
    return rows + T(262, 62, n, { s: 38, w: 800, c: RED }) + T(262, 84, ['tokens', '个 token'][L]) + T(160, 162, say[t][L], { w: 800, s: 15 });
  } },
  embeddings: { slide: ['Pick a word', '选一个词'], min: 0, max: 11, at: 4, draw(t, L) {
    const W = [['cat', '猫', 52, 40], ['dog', '狗', 88, 30], ['rabbit', '兔子', 60, 68], ['tiger', '老虎', 112, 58], ['tea', '茶', 232, 34], ['coffee', '咖啡', 268, 54], ['juice', '果汁', 222, 66], ['milk', '牛奶', 184, 50], ['happy', '开心', 92, 118], ['sad', '难过', 128, 136], ['run', '跑', 232, 126], ['swim', '游泳', 268, 112]], me = W[t];
    const near = W.filter(w => w !== me).sort((a, b) => Math.hypot(a[2] - me[2], a[3] - me[3]) - Math.hypot(b[2] - me[2], b[3] - me[3])).slice(0, 3);
    return near.map(w => LN(me[2], me[3], w[2], w[3], GOLD, 3)).join('') + W.map(w => DOT(w[2], w[3], w === me ? 8 : 5, w === me ? RED : near.includes(w) ? GOLD : SOFT) + T(w[2], w[3] - 10, w[L], { w: w === me ? 800 : 500, s: 13 })).join('') + T(160, 164, ['Nearest: ', '最近的：'][L] + near.map(w => w[L]).join(', '), { w: 800, c: RED });
  } },
  attention: { slide: ['Which word is looking?', '哪个词在看？'], min: 0, max: 6, at: 5, draw(t, L) {
    const W = [['The', 'cat', 'slept', 'late', 'because', 'it', 'was tired'], ['那', '只猫', '睡', '很晚', '因为', '它', '累了']][L], A = [[4, 5, 1, 0, 0, 0, 0], [3, 4, 4, 1, 0, 1, 2], [0, 5, 3, 4, 1, 1, 1], [0, 1, 6, 3, 0, 0, 0], [0, 1, 3, 1, 3, 1, 4], [1, 9, 1, 0, 1, 2, 2], [0, 5, 2, 1, 1, 4, 3]][t], s = A.reduce((a, b) => a + b), X = i => 24 + i * 45;
    return A.map((v, i) => v ? `<path d="M${X(t)},44 C${X(t)},94 ${X(i)},84 ${X(i)},126" fill="none" stroke="${v / s > .3 ? RED : GOLD}" stroke-width="${1 + v / s * 16}" stroke-opacity="${.35 + v / s}"/>` : '').join('') + W.map((w, i) => T(X(i), 34, w, { s: i === 6 && !L || i === 4 && !L ? 11 : 13, w: i === t ? 800 : 500, c: i === t ? RED : INK }) + T(X(i), 142, w, { s: i === 6 && !L || i === 4 && !L ? 11 : 13 }) + T(X(i), 158, Math.round(A[i] / s * 100) + '%', { s: 11, c: SOFT, w: 700 })).join('');
  } },
  transformer: { slide: ['Climb the floors', '一层层往上'], min: 0, max: 6, at: 2, draw(t, L) {
    let s = ''; for (let i = 0; i < 6; i++) { const y = 136 - i * 21, on = i < t; s += BOX(18, y, 66, 18, on ? RED : PALE, INK, 3) + BOX(88, y, 66, 18, on ? GOLD : PALE, INK, 3) + T(51, y + 13, ['talk', '交流'][L], { s: 12, c: on ? '#fff' : SOFT }) + T(121, y + 13, ['think', '思考'][L], { s: 12, c: on ? INK : SOFT }); }
    const p = SOFTMAX([4, 2.6, 2, .5].map(v => v * t / 6), 1), w = [['blue', '蓝'], ['grey', '灰'], ['dark', '黑'], ['fish', '鱼']];
    return s + T(242, 24, ['“The sky is ___”', '“天空是___”'][L], { w: 800, s: 14 }) + w.map((n, i) => T(204, 54 + i * 28, n[L], { a: 'end' }) + BOX(210, 41 + i * 28, Math.max(2, p[i] * 72), 18, i ? GOLD : RED, 'none', 3) + T(216 + p[i] * 72, 55 + i * 28, Math.round(p[i] * 100) + '%', { a: 'start', s: 12 })).join('');
  } },
  llm: { slide: ['Temperature', '温度'], min: 2, max: 30, at: 10, draw(t, L) {
    const p = SOFTMAX([4, 3.2, 2.4, .8], t / 10), n = [['mat', '垫子'], ['sofa', '沙发'], ['roof', '屋顶'], ['moon', '月亮']];
    return T(160, 18, ['“The cat sat on the ___”', '“小猫坐在___上”'][L], { w: 800, s: 15 }) + BARS(n.map((w, i) => [w[L], p[i]])) + T(160, 164, (t < 7 ? ['Safe and repetitive', '很稳，但容易重复'] : t < 18 ? ['Balanced', '刚刚好'] : ['Daring, sometimes odd', '大胆，有时很怪'])[L] + ` (${(t / 10).toFixed(1)})`, { w: 800, c: RED });
  } },
  finetune: { slide: ['Stage of schooling', '学到哪个阶段'], min: 0, max: 2, at: 0, draw(t, L) {
    const S = [['Pre-trained', '预训练'], ['Fine-tuned', '微调后'], ['After RLHF', 'RLHF 后']], A = [[['How do I boil rice?', 'How do I boil pasta?'], ['怎么煮饭？', '怎么煮面？']], [['Boil water, add the egg,', 'wait 8 minutes.'], ['水煮开，放鸡蛋，', '等 8 分钟。']], [['8 minutes for firm, 6 for', 'runny. Cool it in cold water!'], ['8 分钟全熟，6 分钟溏心，', '再泡冷水，小心烫！']]][t][L];
    return S.map((n, i) => BOX(10 + i * 102, 10, 96, 28, i === t ? RED : i < t ? GOLD : PALE, 'none', 14) + T(58 + i * 102, 29, n[L], { c: i === t ? '#fff' : INK, w: 700 })).join('') + BOX(110, 52, 200, 28, TEAL) + T(210, 71, ['How do I boil an egg?', '怎么煮鸡蛋？'][L], { c: '#fff', s: 14 }) + BOX(10, 92, 226, 58, '#fff', INK) + T(24, 116, A[0], { a: 'start', s: 14 }) + T(24, 137, A[1], { a: 'start', s: 14 });
  } },
  prompting: { slide: ['Add a part', '加一部分'], min: 1, max: 4, at: 1, draw(t, L) {
    const P = [['Task: write a caption', '任务：写一段文案'], ['Context: my tea shop, teens', '背景：我的茶店，给年轻人'], ['Example: “Rain outside, …”', '例子：“外面下雨……”'], ['Format: 60 words, no tags', '格式：60 字，不要标签']];
    return P.map((p, i) => BOX(12, 10 + i * 36, 190, 30, i < t ? [RED, GOLD, '#e9c07a', TEAL][i] : 'none', i < t ? 'none' : '#cbb096') + T(22, 30 + i * 36, i < t ? p[L] : '+', { a: 'start', c: i < t ? (i % 3 ? INK : '#fff') : SOFT, w: 700 })).join('') + T(262, 30, ['left to guess', '要猜的部分'][L]) + BOX(238, 40, 48, 110, '#f3e2c6', INK) + BOX(240, 42 + (110 - 4) * (t - 1) / 3.6, 44, 106 * (1 - (t - 1) / 3.6), RED, 'none', 5);
  } },
  rag: { slide: ['Follow the question', '跟着问题走'], min: 0, max: 3, at: 1, draw(t, L) {
    const S = [['Question', '提问'], ['Search', '搜索'], ['Pages', '资料'], ['Answer', '回答']], say = [['“Can I return a used cup?”', '“用过的杯子能退吗？”'], ['Find the nearest meaning', '找意思最接近的'], ['Page 4: returns in 7 days, unused', '第 4 页：7 天内、未使用可退'], ['“Sorry, only unused cups.” (p. 4)', '“抱歉，未使用才能退。”（第 4 页）']];
    return LN(40, 58, 280, 58, '#d9bfa4', 5) + LN(40, 58, 40 + t * 80, 58, RED, 5) + S.map((n, i) => DOT(40 + i * 80, 58, 22, i === t ? RED : i < t ? GOLD : PALE, `stroke="${INK}"`) + [
      T(40, 66, '?', { s: 23, w: 800, c: t ? INK : '#fff' }), DOT(118, 56, 7, 'none', `stroke="${t === 1 ? '#fff' : INK}" stroke-width="3"`) + LN(123, 61, 129, 67, t === 1 ? '#fff' : INK, 3), BOX(192, 46, 16, 22, '#fff', INK, 2) + LN(196, 53, 204, 53, INK, 1.5) + LN(196, 59, 204, 59, INK, 1.5), `<path d="M270,58 l7,8 l14,-16" fill="none" stroke="${t === 3 ? '#fff' : INK}" stroke-width="4"/>`][i] + T(40 + i * 80, 98, n[L], { w: i === t ? 800 : 500 })).join('') + BOX(20, 114, 280, 40, '#fff', INK) + T(160, 139, say[t][L], { s: 14, w: 700 });
  } },
  agents: { slide: ['Go round the loop', '转一圈看看'], min: 0, max: 6, at: 0, draw(t, L) {
    const S = [['Think', '想'], ['Act', '做'], ['Look', '看']], P = [[86, 34], [138, 118], [34, 118]], k = t === 6 ? -1 : t % 3, say = [['Need the weather first', '先要知道天气'], ['search(“rain today?”)', 'search(“今天下雨吗？”)'], ['Result: rain at 3 pm', '结果：下午 3 点有雨'], ['So plan something indoors', '那就安排室内活动'], ['book(“climbing, 3 pm”)', 'book(“攀岩，下午 3 点”)'], ['Result: booked', '结果：订好了'], ['Goal reached. Stop.', '目标完成，停止。']][t][L];
    return `<circle cx="86" cy="88" r="55" fill="none" stroke="#d9bfa4" stroke-width="5"/>` + P.map((p, i) => DOT(p[0], p[1], 25, i === k ? RED : t === 6 ? GOLD : PALE, `stroke="${INK}"`) + T(p[0], p[1] + 5, S[i][L], { w: 800, c: i === k ? '#fff' : INK })).join('') + T(238, 58, t === 6 ? ['Done', '完成'][L] : [`Round ${(t / 3 | 0) + 1}`, `第 ${(t / 3 | 0) + 1} 圈`][L], { s: 21, w: 800, c: RED }) + BOX(172, 74, 140, 40, '#fff', INK) + T(242, 98, say, { s: 12, w: 700 });
  } },
  mcp: { slide: ['Number of tools', '工具数量'], min: 1, max: 8, at: 4, draw(t, L) {
    const side = (x, hub) => { let s = ''; const A = [0, 1, 2].map(i => 44 + i * 34), B = Array.from({ length: t }, (_, i) => 78 + (i - (t - 1) / 2) * 13); if (hub) { A.forEach(a => s += LN(x, a, x + 58, 78, RED, 2)); B.forEach(b => s += LN(x + 58, 78, x + 116, b, RED, 2)); s += BOX(x + 40, 66, 36, 24, RED) + T(x + 58, 82, 'MCP', { c: '#fff', s: 12, w: 800 }); } else A.forEach(a => B.forEach(b => s += LN(x, a, x + 116, b, SOFT, 1.3))); return s + A.map(a => DOT(x, a, 9, TEAL)).join('') + B.map(b => BOX(x + 111, b - 5, 11, 10, GOLD, INK, 2)).join(''); };
    return side(20, 0) + side(182, 1) + T(78, 16, ['without', '没有标准'][L]) + T(240, 16, ['with MCP', '有 MCP'][L]) + T(78, 156, `3 × ${t} = ${3 * t}`, { s: 18, w: 800 }) + T(240, 156, `3 + ${t} = ${3 + t}`, { s: 18, w: 800, c: RED });
  } },
  hallucination: { slide: ['How much it really knows', '它真正知道多少'], min: 0, max: 100, at: 12, draw(t, L) {
    const p = SOFTMAX([3.6, .5, .3, .1].map(v => v * t / 100 + (v === 3.6 ? .12 : 0)), 1), n = ['1957', '1963', '1948', '1971'];
    return T(160, 18, ['“Malaya became independent in ___”', '“马来亚在 ___ 年独立”'][L], { w: 800, s: 14 }) + BARS(n.map((w, i) => [w, p[i]]), 70) + T(160, 164, t < 40 ? ['Just guessing, but it still sounds sure', '其实在猜，但语气一样肯定'][L] : ['Now the confidence is earned', '现在的自信才有根据'][L], { w: 800, c: t < 40 ? RED : TEAL });
  } },
  safety: { slide: ['Share of group A in the data', '数据里 A 组的比例'], min: 50, max: 98, at: 90, draw(t, L) {
    const acc = s => 62 + 33 * (1 - Math.exp(-s / 16)), a = acc(t), b = acc(100 - t), r = RNG(31), col = Array.from({ length: 50 }, (_, i) => i < Math.round(t / 2) ? RED : TEAL).sort(() => r() - .5);
    return col.map((c, i) => DOT(22 + i % 10 * 14, 30 + (i / 10 | 0) * 20, 5.5, c)).join('') + T(85, 144, ['training data', '训练数据'][L]) + [[a, RED, 'A'], [b, TEAL, 'B']].map(([v, c, n], i) => BOX(200 + i * 56, 128 - v, 40, v, c, 'none', 4) + T(220 + i * 56, 121 - v, Math.round(v) + '%', { w: 800 }) + T(220 + i * 56, 145, n, { w: 800, c })).join('') + T(160, 165, ['Example numbers: the smaller group gets worse results', '示例数字：人数少的一组结果更差'][L], { s: 12 });
  } },
};
