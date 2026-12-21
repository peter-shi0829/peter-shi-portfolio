import puppeteer from 'puppeteer-core';
import fs from 'node:fs';
const [,, deskPath, photoPath, outPath] = process.argv;
const uri = (p, t) => `data:${t};base64,${fs.readFileSync(p).toString('base64')}`;
const b = await puppeteer.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless:true});
const p = await b.newPage();
await p.setContent('<canvas id=c width=1672 height=941></canvas>');
const data = await p.evaluate(async (desk, photo) => {
  const load = s => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = s; });
  const [d, ph] = await Promise.all([load(desk), load(photo)]);
  const c = document.getElementById('c'), x = c.getContext('2d');
  x.drawImage(d, 0, 0);
  // Opening of the frame, a touch generous so no old photo shows at the edge.
  const Q = [[1081,473],[1269,471],[1238.5,716],[1043.5,710.5]];
  x.save();
  x.beginPath(); Q.forEach(([a,b],i)=> i?x.lineTo(a,b):x.moveTo(a,b)); x.closePath(); x.clip();
  // The frame leans, so the photo is drawn on a matching slanted grid.
  const O=[1078,468], U=[196,1], V=[-37,251];
  const lu=Math.hypot(...U), lv=Math.hypot(...V);
  x.transform(U[0]/lu, U[1]/lu, V[0]/lv, V[1]/lv, O[0], O[1]);
  const s=Math.max(lu/ph.width, lv/ph.height), w=ph.width*s, h=ph.height*s;
  x.imageSmoothingQuality='high';
  x.drawImage(ph, (lu-w)/2, (lv-h)*0.62, w, h);
  // Shadow the frame casts along the top and left of the print.
  let g=x.createLinearGradient(0,0,0,16); g.addColorStop(0,'rgba(5,8,30,.6)'); g.addColorStop(1,'rgba(5,8,30,0)'); x.fillStyle=g; x.fillRect(0,0,lu,lv);
  g=x.createLinearGradient(0,0,10,0); g.addColorStop(0,'rgba(5,8,30,.4)'); g.addColorStop(1,'rgba(5,8,30,0)'); x.fillStyle=g; x.fillRect(0,0,lu,lv);
  // Warm evening light on the glass so the print sits in the room.
  g=x.createLinearGradient(lu,0,0,lv); g.addColorStop(0,'rgba(255,196,140,.26)'); g.addColorStop(.45,'rgba(255,196,140,.07)'); g.addColorStop(1,'rgba(255,196,140,.02)'); x.fillStyle=g; x.fillRect(0,0,lu,lv);
  x.restore();
  return [ph.width, ph.height, c.toDataURL('image/jpeg', 0.9)];
}, uri(deskPath,'image/png'), uri(photoPath, photoPath.endsWith('.png') ? 'image/png' : 'image/jpeg'));
console.log('photo as the browser sees it', data[0], data[1]);
fs.writeFileSync(outPath, Buffer.from(data[2].split(',')[1], 'base64'));
await b.close();
