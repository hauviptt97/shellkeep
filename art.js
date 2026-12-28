// Shellkeep: the pictures. Everything was modelled in 3D and baked by ../hinh3d into img/*.webp; ATLAS (atlas.js) says where each picture sits.
// A picture is copied once at the size of the screen and kept while it is in use; a sheet that has not arrived yet gives an empty picture and is fetched.
const ART = (() => {
'use strict';
const INK = '#47303a', PI = Math.PI, TAU = PI * 2;

// ---------- a few plain shapes ----------
const P = f => { const p = new Path2D(); f(p); return p; };
const circle = (x, y, r) => P(p => p.arc(x, y, r, 0, TAU)), box = (x, y, w, h, r = 4) => P(p => p.roundRect(x, y, w, h, r));
const star = (x, y, n, a, b, t = 0) => P(p => { for (let i = 0; i < n * 2; i++) { const r = i % 2 ? b : a, q = t - PI / 2 + i * PI / n; p.lineTo(x + Math.cos(q) * r, y + Math.sin(q) * r); } p.closePath(); });
const ink = (g, p, fill, o = {}) => { g.fillStyle = fill; g.fill(p); if (o.w !== 0) { g.lineWidth = o.w ?? 2.6; g.strokeStyle = o.line || INK; g.lineJoin = 'round'; g.stroke(p); } };

// ---------- the sheets ---------- chung: stands and shots; o: special slots; dau0..3: every turret once, six to a sheet; h-*: a turret from all sides; b-*: a bug; f-*: faces, a leg, a tail; m-* and mt-*: the shell, upright and lying to the right; v-*: ground and plants of a land
const HEADS = 'pebble dart twin cannon frost bolt flame bees shock mortar leaf honey gatling ice rocket laser storm meteor moon twister phoenix star dragon sun'.split(' '), dau = id => 'dau' + Math.floor(HEADS.indexOf(id) / 6);
const sheets = {}, asked = {}, hooks = [], AIMS = ['pebble', 'dart', 'twin', 'cannon', 'bolt', 'flame', 'dragon'], SPINS = { leaf: PI / 2, twister: TAU / 3 };
function load(n) { return asked[n] ||= new Promise(done => { let k = 0; const go = () => { const i = new Image(); i.onload = () => { const end = () => { sheets[n] = i; for (const f of hooks) f(n); done(); }; i.decode ? i.decode().then(end, end) : end(); }; i.onerror = () => setTimeout(go, Math.min(4000, 300 * ++k)); i.src = `img/${n}.webp`; }; go(); }); }
const landSheets = (k, bugs) => ['v-' + k, ...bugs.map(b => 'b-' + b)], beastSheets = (k, turn) => [(turn ? 'mt-' : 'm-') + k, 'f-' + k], turretSheet = id => AIMS.includes(id) || SPINS[id] ? 'h-' + id : dau(id);

// ---------- the store of ready pictures ---------- each one carries its own origin (ax, ay) and its scale s, in dots
const store = new Map(), ROOM = 13e6, near = new Map(); const BUG = .86, NIGHT = 'rgba(28,24,84,.42)'; let S = 2, used = 0, cuts = 0;
const paper = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, Math.ceil(w)); c.height = Math.max(1, Math.ceil(h)); const g = c.getContext('2d', { willReadFrequently: true }); g.imageSmoothingQuality = 'high'; return [c, g]; };
const none = paper(1, 1)[0]; none.ax = none.ay = 0; none.s = 1; none.none = true;
const FIX = typeof OffscreenCanvas === 'function' && !!OffscreenCanvas.prototype.transferToImageBitmap, still = c => { if (!FIX) return c; const o = new OffscreenCanvas(c.width, c.height); o.getContext('2d').drawImage(c, 0, 0); return Object.assign(o.transferToImageBitmap(), { ax: c.ax, ay: c.ay, s: c.s }); }; // a still picture stays on the graphics card, a canvas is copied there again and again
const big = (w, h, flat, draw) => { const o = FIX ? new OffscreenCanvas(w, h) : Object.assign(document.createElement('canvas'), { width: w, height: h }), q = o.getContext('2d', { alpha: !flat }); q.imageSmoothingQuality = 'high'; draw(q); return FIX ? o.transferToImageBitmap() : o; }; // a large picture painted once, flat = nothing shines through
function keep(id, c) { c = still(c); store.set(id, c); used += c.width * c.height; for (const [k, o] of store) { if (used <= ROOM || o === c) break; store.delete(k); used -= o.width * o.height; } return c; }
const find = id => { const c = store.get(id); if (c) { store.delete(id); store.set(id, c); } return c; };
function get(n, k, zoom = 1, dusk = false) { // cut at the very size it is shown in: a phone fills those far quicker than stretched ones
  const id = n + '|' + k + (zoom === 1 ? '' : '|' + zoom) + (dusk ? 'n' : ''), old = find(id); if (old) return old; const i = sheets[n]; if (!i) { load(n); return none; } cuts++; const [a, b, w, h, u, v, s] = ATLAS[n][k], z = Math.min(S * zoom * (n[1] === '-' && n[0] === 'b' ? BUG : 1), s) / s, flat = k === 'nen', [c, g] = flat ? paper(Math.round(w * z), Math.round(h * z)) : paper(w * z, h * z); g.drawImage(i, a, b, w, h, 0, 0, flat ? c.width : w * z, flat ? c.height : h * z); if (dusk) { g.globalCompositeOperation = 'source-atop'; g.fillStyle = NIGHT; g.fillRect(0, 0, c.width, c.height); } c.ax = -u * z; c.ay = -v * z; c.s = s * z; return keep(id, c);
}
function white(n, k) { // the flash of a bug that was hit
  const id = 'w|' + n + '|' + k, old = find(id); if (old) return old; const o = get(n, k); if (o.none) return o; cuts++; const [c, g] = paper(o.width, o.height); g.drawImage(o, 0, 0); g.globalCompositeOperation = 'source-atop'; g.fillStyle = 'rgba(255,255,255,.82)'; g.fillRect(0, 0, c.width, c.height); c.ax = o.ax; c.ay = o.ay; c.s = o.s; return keep(id, c);
}
function fresh() { store.clear(); near.clear(); used = 0; } // the phone may throw the pictures away while the game sleeps
function scale(s) { s = Math.min(3, Math.max(.75, s)); if (Math.abs(s - S) > .002) { S = s; fresh(); } }
// a crowd that walks in would cut dozens of pictures in one frame: after three, a bug or a turret borrows the last one of its own kind
function soft(id, who, cut) { const old = find(id); if (old) { near.set(who, old); return old; } const q = near.get(who); if (cuts >= 3 && q) return q; const c = cut(); if (!c.none) near.set(who, c); return c; }

// ---------- what the game asks for ---------- directions are angles on the screen: 0 to the right, PI / 2 down
const turn12 = PI / 6, wrap = a => a - TAU * Math.round(a / TAU);
function head(id, a) { // [picture, how far to lean it]
  const n = 'h-' + id; if (AIMS.includes(id)) { const f = a + PI / 2, i = Math.round(f / turn12); const j = (i % 12 + 12) % 12; if (sheets[n]) return [soft(n + '|' + j, n + (j >> 1), () => get(n, j)), f - i * turn12]; load(n); } else if (SPINS[id]) { const q = SPINS[id] / 6, i = Math.floor(a / q); if (sheets[n]) return [get(n, (i % 6 + 6) % 6), 0]; load(n); } return [get(dau(id), id), 0];
}
const STEP = [0, 1, 2, 1], SIDE = [31 * PI / 180, 62 * PI / 180, 94 * PI / 180];
function foe(k, a, step, hit) { // [picture, side]: bugs are never turned upside down, they have four sides and a mirror image
  const d = Math.abs(wrap(a - PI / 2)), q = d < SIDE[0] ? 0 : d < SIDE[1] ? 1 : d < SIDE[2] ? 2 : 3, n = 'b-' + k, p = q * 3 + STEP[step % 4]; return hit ? soft('w|' + n + '|' + p, 'w' + n + q, () => white(n, p)) : soft(n + '|' + p, n + q, () => get(n, p));
}
const face = (k, open, shut, cross, mood) => get('f-' + k, mood || (shut ? open ? 'nham' : 'ngu' : (cross ? 'g' : '') + open)), part = (k, n) => ATLAS['f-' + k][n] ? get('f-' + k, n) : null;
const LEGS = [-.75, -2.39, .75, 2.39], SIX = [-.35, .12, .6, PI + .35, PI - .12, PI - .6], legsOf = k => k === 'snail' ? [] : k === 'crab' || k === 'ladybug' ? SIX : LEGS;

// ---------- pictures for the buttons and lists ----------
const urls = new Map(), BLANK = 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==';
function stamp(g, n, k, x, y, z) { const [a, b, w, h, u, v, s] = ATLAS[n][k], q = z / s; g.drawImage(sheets[n], a, b, w, h, x + u * q, y + v * q, w * q, h * q); }
function url(kind, k, m = 0) {
  const id = kind + k + m, old = urls.get(id); if (old) return old; const need = kind === 'icon' ? ['icon'] : kind === 'beast' ? ['thu'] : [dau(k), 'chung']; if (need.map(n => sheets[n] || (load(n), 0)).includes(0)) return BLANK;
  const R = kind === 'icon' ? 36 : kind === 'beast' ? 232 : 74, z = kind === 'icon' ? 3.2 : kind === 'beast' ? 1 : 2.4, [c, g] = paper(R * z, R * z); g.setTransform(z, 0, 0, z, c.width / 2, c.height / 2);
  if (kind === 'icon') stamp(g, 'icon', k, 0, 0, 1); else if (kind === 'beast') { const [, , , h, , v, s] = ATLAS.thu[k], q = Math.min(1, 230 * s / h); stamp(g, 'thu', k, 0, -(v + h / 2) / s * q, q); } else { if (kind === 'turret') stamp(g, 'chung', 'stand' + Math.min(m, 4), 0, 7, 1.12); stamp(g, dau(k), k, 0, 7, 1.12); } const u = c.toDataURL(); urls.set(id, u); return u;
}
return { tick() { cuts = 0; }, fresh, INK, HEADS, dau, get S() { return S; }, get used() { return used; }, load, sheets, landSheets, beastSheets, turretSheet, onload: f => hooks.push(f), scale, get, white, head, foe, face, part, legsOf, url, none, keep, find, paper, stand: m => get('chung', 'stand' + Math.min(m, 4)), slot: (k, turn) => get('o', (turn ? 'ot' : 'o') + k), shot: k => get('chung', ATLAS.chung[k] ? k : 'pebble'), icon: k => get('icon', k), shell: (k, turn) => get((turn ? 'mt-' : 'm-') + k, 'mai'), ground: k => get('v-' + k, 'nen'), decor: (k, i, z, dusk) => get('v-' + k, 'd' + i % 6, z, dusk), big, NIGHT, BUG, draw: { P, circle, box, star, ink } };
})();
