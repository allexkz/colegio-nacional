/**
 * Captura screenshots headless das páginas em várias larguras e reporta o peso
 * real transferido. Uso:  node scripts/shot.mjs [rota...]
 */
import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';

const BASE = process.env.BASE ?? 'http://localhost:4321';
const OUT = process.env.OUT ?? 'shots';
const rotas = process.argv.slice(2).length ? process.argv.slice(2) : ['/'];

const viewports = [
  { nome: 'desktop', width: 1440, height: 900 },
  { nome: 'tablet', width: 820, height: 1100 },
  { nome: 'mobile', width: 390, height: 844 },
];

mkdirSync(OUT, { recursive: true });

const navegador = await chromium.launch();

for (const rota of rotas) {
  const slug = rota === '/' ? 'home' : rota.replace(/^\/|\/$/g, '').replace(/\//g, '-');

  for (const vp of viewports) {
    const ctx = await navegador.newContext({
      viewport: { width: vp.width, height: vp.height },
      deviceScaleFactor: 1,
    });
    const page = await ctx.newPage();

    let bytes = 0;
    const porTipo = {};
    page.on('response', async (res) => {
      try {
        const buf = await res.body();
        const tipo = (res.request().resourceType() || 'outro');
        bytes += buf.length;
        porTipo[tipo] = (porTipo[tipo] ?? 0) + buf.length;
      } catch {
        /* respostas sem corpo */
      }
    });

    await page.goto(`${BASE}${rota}`, { waitUntil: 'networkidle' });
    // Rola até o fim para disparar o lazy-load, depois volta ao topo.
    await page.evaluate(async () => {
      await new Promise((r) => {
        let y = 0;
        const t = setInterval(() => {
          window.scrollTo(0, (y += 400));
          if (y >= document.body.scrollHeight) {
            clearInterval(t);
            r();
          }
        }, 40);
      });
    });
    await page.waitForTimeout(600);
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(300);

    await page.screenshot({ path: `${OUT}/${slug}-${vp.nome}.png`, fullPage: true });

    const kb = (n) => (n / 1024).toFixed(0) + 'kB';
    const detalhe = Object.entries(porTipo)
      .sort((a, b) => b[1] - a[1])
      .map(([t, n]) => `${t} ${kb(n)}`)
      .join(', ');
    console.log(`${slug.padEnd(12)} ${vp.nome.padEnd(8)} total ${kb(bytes).padStart(8)}  [${detalhe}]`);

    await ctx.close();
  }
}

await navegador.close();
