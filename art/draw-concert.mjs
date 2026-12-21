// Draws the blocky concert picture for the desk frame.
// Usage: node draw-concert.mjs out.png   (needs puppeteer-core and Chrome)
import puppeteer from 'puppeteer-core';
import fs from 'node:fs';
const out = process.argv[2];
const b = await puppeteer.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless:true});
const p = await b.newPage();
await p.setContent('<canvas id=c width=1440 height=1920></canvas>');
const data = await p.evaluate(() => {
  const W = 1440, H = 1920;
  const c = document.getElementById('c'), x = c.getContext('2d');
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const pick = a => a[Math.floor(rnd() * a.length)];
  const mix = (a, b, t) => { const h = s => [1,3,5].map(i => parseInt(s.slice(i, i+2), 16)); const A = h(a), B = h(b);
    return '#' + A.map((v, i) => Math.round(v + (B[i]-v)*t).toString(16).padStart(2,'0')).join(''); };
  const box = (X, Y, w, h, r, fill) => { x.beginPath(); x.roundRect(X, Y, w, h, r); x.fillStyle = fill; x.fill(); };
  const glow = (X, Y, r, col) => { const g = x.createRadialGradient(X, Y, 0, X, Y, r); g.addColorStop(0, col); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(X-r, Y-r, r*2, r*2); };

  // ── Night sky and the ceiling of the shell ──
  let g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#3a2a1c'); g.addColorStop(.3, '#241a18'); g.addColorStop(1, '#0b0810'); x.fillStyle = g; x.fillRect(0, 0, W, H);

  // ── The big arched roof ──
  x.fillStyle = '#17151d'; x.beginPath(); x.ellipse(720, 1000, 800, 700, 0, Math.PI, 0); x.lineTo(1520, 1300); x.lineTo(-80, 1300); x.fill();
  x.save(); x.beginPath(); x.ellipse(720, 1010, 730, 610, 0, Math.PI, 0); x.lineTo(1450, 1300); x.lineTo(-10, 1300); x.clip();
  g = x.createLinearGradient(0, 0, W, 0); g.addColorStop(0, '#6b2f4c'); g.addColorStop(.45, '#3b3252'); g.addColorStop(1, '#2a6474'); x.fillStyle = g; x.fillRect(0, 380, W, 940);
  g = x.createLinearGradient(0, 400, 0, 1300); g.addColorStop(0, 'rgba(10,8,16,.75)'); g.addColorStop(.6, 'rgba(10,8,16,.15)'); g.addColorStop(1, 'rgba(10,8,16,0)'); x.fillStyle = g; x.fillRect(0, 380, W, 940);
  // Roof trusses, drawn as chunky beams.
  x.strokeStyle = 'rgba(14,12,22,.85)'; x.lineCap = 'butt';
  for (let k = 0; k < 4; k++) { x.lineWidth = 16 - k*2; x.beginPath(); x.ellipse(720, 1010, 700 - k*95, 585 - k*85, 0, Math.PI, 0); x.stroke(); }
  x.lineWidth = 9; for (let a = 0.08; a < 0.93; a += 0.085) { const t = Math.PI + a*Math.PI; x.beginPath(); x.moveTo(720 + 700*Math.cos(t), 1010 + 585*Math.sin(t)); x.lineTo(720 + 400*Math.cos(t), 1010 + 320*Math.sin(t)); x.stroke(); }
  // Stage haze.
  x.globalCompositeOperation = 'lighter';
  glow(330, 1080, 560, 'rgba(255,80,130,.55)'); glow(1090, 1060, 600, 'rgba(70,215,235,.5)'); glow(1010, 1170, 330, 'rgba(235,255,250,.45)'); glow(700, 1150, 300, 'rgba(255,200,120,.25)');
  x.globalCompositeOperation = 'source-over';
  // Scaffold towers and speaker stacks.
  for (const tx of [135, 1262]) { box(tx, 540, 62, 760, 4, 'rgba(18,16,26,.8)'); x.strokeStyle = 'rgba(70,70,90,.5)'; x.lineWidth = 4; for (let y = 560; y < 1280; y += 60) { x.beginPath(); x.moveTo(tx, y); x.lineTo(tx+62, y+60); x.moveTo(tx+62, y); x.lineTo(tx, y+60); x.stroke(); } }
  for (const [sx, sy, sw, sh] of [[205, 815, 78, 190], [330, 720, 74, 372], [1040, 770, 70, 330], [1168, 800, 76, 250]]) {
    box(sx, sy, sw, sh, 10, '#0e0d14'); for (let y = sy + 8; y < sy + sh - 20; y += 34) box(sx + 7, y, sw - 14, 26, 5, '#1c1b26'); }
  // Screen at the side.
  g = x.createLinearGradient(0, 770, 110, 1020); g.addColorStop(0, '#9fd4ee'); g.addColorStop(.5, '#e9f1f7'); g.addColorStop(1, '#b9c9e6'); box(-20, 770, 128, 250, 8, g);
  // Lighting bar.
  box(430, 786, 800, 26, 6, '#0d0c13');
  // Big screen at the back of the stage, built from blocks.
  box(566, 954, 420, 240, 16, '#121019'); box(580, 968, 392, 212, 12, '#f3d3cf');
  box(600, 986, 352, 52, 8, '#fff6ee'); box(622, 1000, 170, 10, 5, '#3a3140'); box(622, 1018, 110, 8, 4, '#8a7d8c');
  for (const cx of [640, 836]) { box(cx, 1056, 84, 84, 20, '#57c46a'); box(cx + 16, 1072, 52, 52, 14, '#d9f7c4'); box(cx + 30, 1086, 24, 24, 6, '#3d8f52'); }
  box(736, 1066, 88, 34, 6, '#ffffff'); box(736, 1110, 88, 34, 6, '#6fd3ef');
  // The DJ and the booth.
  box(748, 1080, 40, 36, 8, '#2b1c16'); box(750, 1096, 36, 22, 6, '#c98e63'); box(734, 1118, 68, 58, 6, '#191722');
  box(688, 1142, 176, 54, 8, '#0c0b12'); box(700, 1152, 152, 10, 4, '#39d4f0');
  x.restore();

  // ── Lasers ──
  const fan = (ox, oy, mid, spread, len, hue0, n = 13, alpha = .2) => { x.save(); x.globalCompositeOperation = 'lighter';
    for (let i = 0; i < n; i++) { const a = mid - spread/2 + spread * (i / n), w = spread / n * 0.62;
      const gr = x.createRadialGradient(ox, oy, 0, ox, oy, len); const col = `hsla(${(hue0 + i * 37) % 360},100%,62%,`;
      gr.addColorStop(0, col + (alpha * 2.4) + ')'); gr.addColorStop(.5, col + alpha + ')'); gr.addColorStop(1, col + '0)');
      x.fillStyle = gr; x.beginPath(); x.moveTo(ox, oy); x.lineTo(ox + len*Math.cos(a), oy + len*Math.sin(a)); x.lineTo(ox + len*Math.cos(a + w), oy + len*Math.sin(a + w)); x.fill(); }
    glow(ox, oy, 26, 'rgba(255,255,255,.95)'); x.restore(); };
  fan(505, 655, -2.35, 1.5, 520, 300, 15, .22); fan(505, 655, -0.25, .5, 640, 100, 9, .18);
  fan(672, 668, -1.0, 1.1, 430, 20, 11, .2); fan(790, 676, -0.35, .4, 520, 180, 7, .16);
  for (let i = 0; i < 7; i++) fan(492 + i * 86, 812, 2.2 - i * 0.07, .5, 330 - i * 12, 280 + i * 40, 8, .2);
  for (let i = 0; i < 4; i++) fan(900 + i * 90, 812, 0.45 + i * 0.05, .3, 420, 160 + i * 30, 5, .14);

  // ── The crowd: blocky people seen from behind ──
  const HAIR = ['#1a1310', '#2a1b12', '#3a2616', '#0f0d10', '#6a4a22', '#8a2f1c', '#c9a45a', '#23202c'];
  const SHIRT = ['#1f2c57', '#5a1f2a', '#2f4a3a', '#d8d2c8', '#3a3a46', '#7a4a1e', '#14213f', '#4a2a5c', '#a33a2c', '#2a5a6a'];
  const SKIN = ['#d9a074', '#c98e63', '#a8724c', '#e6b48c', '#7d5236'];
  function person(cx, top, s, o = {}) {
    const dark = Math.min(.9, (o.dark ?? .6) + (rnd() - .5) * .14), rim = cx < 620 ? '#ff5f96' : cx > 900 ? '#58e0f2' : '#ffd29a';
    const tone = col => mix(mix(col, '#07060c', dark), rim, o.haze ?? 0);
    const hair = tone(o.hair ?? pick(HAIR)), shirt = tone(o.shirt ?? pick(SHIRT)), skin = tone(o.skin ?? pick(SKIN));
    const lit = (X, Y, w, h, r, fill, k = 1) => { box(X, Y, w, h, r, fill);
      const gr = x.createLinearGradient(0, Y, 0, Y + h * .17); gr.addColorStop(0, rim + Math.round(150 * k * (o.rim ?? 1)).toString(16).padStart(2, '0')); gr.addColorStop(1, rim + '00');
      x.save(); x.beginPath(); x.roundRect(X, Y, w, h, r); x.clip(); x.fillStyle = gr; x.fillRect(X, Y, w, h * .17); x.restore(); };
    const hw = s, hh = s * .94, tw = s * 1.7, th = s * 2.1, aw = s * .66, ty = top + hh + s * .03;
    const arm = (side, up) => { const sx = cx + side * (tw/2 + aw/2 + s*.03);
      if (!up) { lit(sx - aw/2, ty, aw, th * .95, s*.14, shirt, .7); return; }
      x.save(); x.translate(sx, ty + aw * .5); x.rotate(up.angle); const L = s * (up.len ?? 2.3);
      lit(-aw/2, -L, aw, L + aw*.4, s*.14, shirt, .5); lit(-aw/2, -L - aw*.9, aw, aw * 1.05, s*.16, skin, 1);
      if (up.phone) { box(-aw*.42, -L - aw*1.75, aw*.84, aw*1.2, s*.08, '#0a0a10'); box(-aw*.34, -L - aw*1.66, aw*.68, aw*1.0, s*.05, up.phone); }
      x.restore(); };
    if (o.left && !o.leftFront) arm(-1, o.left); if (o.right) arm(1, o.right);
    if (!o.left) arm(-1); if (!o.right) arm(1);
    lit(cx - tw/2, ty, tw, th, s * .13, shirt, .9);
    lit(cx - hw/2, top, hw, hh, s * .22, skin, .3);
    lit(cx - hw*.56, top - s*.1, hw * 1.12, hh * (o.long ? 1.06 : .84), s * .24, hair, 1);
    if (o.cap) { lit(cx - hw*.56, top - s*.12, hw*1.12, hh*.5, s*.22, tone(o.cap), 1); }
    if (o.left && o.leftFront) arm(-1, o.left);
  }
  const rows = [[1236, 24, .30, .38], [1262, 34, .40, .28], [1302, 48, .50, .18], [1358, 68, .58, .1], [1436, 98, .64, .05], [1540, 142, .7, 0]];
  for (const [y, s, dark, haze] of rows) for (let cx = -s + rnd()*s; cx < W + s; cx += s * (3.25 + rnd() * 1.1)) {
    const up = rnd() < .16 ? { angle: (rnd() - .5) * .5, len: 1.9 + rnd() * .6, phone: rnd() < .45 ? '#bfe9ff' : null } : null;
    person(cx, y + (rnd() - .5) * s * .5, s, { dark, haze, long: rnd() < .3, cap: rnd() < .12 ? pick(SHIRT) : null, [rnd() < .5 ? 'left' : 'right']: up || undefined, rim: .8 }); }
  // Hero figures up front. One arm reaches for the stage, like in the photo.
  person(250, 1650, 200, { dark: .74, hair: '#2a1b12', shirt: '#1f2c57', rim: .8 });
  person(1130, 1610, 215, { dark: .74, hair: '#0f0d10', shirt: '#5a1f2a', long: true, rim: .8, right: { angle: .28, len: 1.5, phone: '#ffd9b0' } });
  person(640, 1560, 190, { dark: .7, hair: '#6a4a22', shirt: '#2a5a6a', long: true, left: { angle: -.12, len: 2.1 }, leftFront: true, rim: 1 });
  person(1420, 1760, 240, { dark: .8, hair: '#1a1310', shirt: '#2f4a3a', rim: .6 });
  person(-10, 1790, 250, { dark: .82, hair: '#3a2616', shirt: '#3a3a46', rim: .6 });
  person(860, 1800, 255, { dark: .8, hair: '#23202c', shirt: '#14213f', rim: .7, cap: '#a33a2c' });

  // ── Finish: haze over the far crowd, and a soft dark edge ──
  x.globalCompositeOperation = 'lighter'; glow(420, 1270, 420, 'rgba(255,90,140,.22)'); glow(1050, 1270, 460, 'rgba(90,220,235,.2)'); x.globalCompositeOperation = 'source-over';
  g = x.createRadialGradient(720, 1000, 500, 720, 1000, 1250); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.55)'); x.fillStyle = g; x.fillRect(0, 0, W, H);
  return c.toDataURL('image/png');
});
fs.writeFileSync(out, Buffer.from(data.split(',')[1], 'base64'));
await b.close();
