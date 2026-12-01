// Genera le icone PNG della web app (iOS richiede PNG per l'icona della schermata Home).
// Uso: node tools/make_icons.js
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

const OUT = path.join(__dirname, '..', 'icons');
const svg = (pad) => `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 512 512' width='512' height='512'>
<defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='#2f5bea'/><stop offset='1' stop-color='#7a5af8'/></linearGradient></defs>
<rect width='512' height='512' fill='url(#g)'/>
<g transform='translate(256 256) scale(${pad}) translate(-256 -256)'>
<text x='256' y='330' font-size='300' text-anchor='middle' font-family='Georgia, DejaVu Serif, serif' font-weight='700' fill='#fff'>§</text>
<text x='256' y='440' font-size='62' text-anchor='middle' font-family='Helvetica, Arial, DejaVu Sans, sans-serif' font-weight='700' letter-spacing='4' fill='#dfe4ff'>DIRITTO</text>
</g></svg>`;

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const b = await chromium.launch();
  const p = await b.newPage();
  const jobs = [
    ['icon-512.png', 512, 1], ['icon-192.png', 192, 1], ['apple-touch-icon.png', 180, 1],
    ['icon-maskable-512.png', 512, 0.78]
  ];
  for (const [name, size, pad] of jobs) {
    await p.setViewportSize({ width: size, height: size });
    await p.setContent(`<html><body style="margin:0"><img src="data:image/svg+xml;base64,${Buffer.from(svg(pad)).toString('base64')}" style="width:${size}px;height:${size}px;display:block"></body></html>`);
    await p.waitForTimeout(100);
    await p.screenshot({ path: path.join(OUT, name), clip: { x: 0, y: 0, width: size, height: size } });
  }
  await b.close();
  console.log('icone create in', OUT);
})();
