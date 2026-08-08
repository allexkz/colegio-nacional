/**
 * Mede Cumulative Layout Shift em todas as rotas, no desktop e no mobile,
 * e aponta qual elemento se moveu. Uso: node scripts/cls.mjs
 */
import { chromium } from 'playwright';

const BASE = process.env.BASE ?? 'http://localhost:4321';

const ROTAS = [
  '/',
  '/quem-somos',
  '/unidades',
  '/projetos',
  '/central-de-atendimento',
  '/noticias',
  '/ensino',
  '/ensino/educacao-infantil',
  '/ensino/fundamental-i',
  '/ensino/fundamental-ii',
  '/ensino/ensino-medio',
  '/ensino/pre-vestibular',
];

const VIEWPORTS = [
  { nome: 'desktop', width: 1440, height: 900 },
  { nome: 'mobile', width: 390, height: 844 },
];

// Coletor instalado antes de qualquer pintura, para não perder os primeiros
// deslocamentos — que costumam ser justamente os piores.
const COLETOR = `
  window.__cls = { total: 0, eventos: [] };
  new PerformanceObserver((lista) => {
    for (const e of lista.getEntries()) {
      if (e.hadRecentInput) continue;            // gesto do usuário não conta
      window.__cls.total += e.value;
      window.__cls.eventos.push({
        valor: e.value,
        alvos: (e.sources || []).map((s) => {
          const n = s.node;
          if (!n || !n.tagName) return '(nó removido)';
          const cls = typeof n.className === 'string' && n.className
            ? '.' + n.className.trim().split(/\\s+/).slice(0, 2).join('.')
            : '';
          const de = s.previousRect, para = s.currentRect;
          return n.tagName.toLowerCase() + cls +
            ' [' + de.x + ',' + de.y + ' ' + de.width + 'x' + de.height + ']' +
            ' -> [' + para.x + ',' + para.y + ' ' + para.width + 'x' + para.height + ']';
        }),
      });
    }
  }).observe({ type: 'layout-shift', buffered: true });
`;

const navegador = await chromium.launch();
let pior = 0;
const problemas = [];

for (const vp of VIEWPORTS) {
  for (const rota of ROTAS) {
    const ctx = await navegador.newContext({
      viewport: { width: vp.width, height: vp.height },
    });
    await ctx.addInitScript(COLETOR);
    const page = await ctx.newPage();

    await page.goto(`${BASE}${rota}`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(900); // deixa fontes e animações assentarem

    // Rola a página inteira: lazy-load e sticky também podem deslocar.
    await page.evaluate(async () => {
      await new Promise((r) => {
        let y = 0;
        const t = setInterval(() => {
          window.scrollTo(0, (y += 500));
          if (y >= document.body.scrollHeight) {
            clearInterval(t);
            r();
          }
        }, 60);
      });
    });
    await page.waitForTimeout(700);

    const cls = await page.evaluate(() => window.__cls);
    const nota = cls.total < 0.1 ? 'bom' : cls.total < 0.25 ? 'MELHORAR' : 'RUIM';
    if (cls.total > pior) pior = cls.total;

    const marca = cls.total >= 0.01 ? '!' : ' ';
    console.log(
      `${marca} ${vp.nome.padEnd(8)} ${rota.padEnd(28)} CLS ${cls.total.toFixed(4).padStart(8)}  ${nota}`,
    );

    if (cls.total >= 0.01) {
      problemas.push({ rota, vp: vp.nome, cls });
      for (const e of cls.eventos.filter((x) => x.valor >= 0.001).slice(0, 4)) {
        console.log(`      ${e.valor.toFixed(4)}  ${e.alvos.join(' | ') || '(sem origem)'}`);
      }
    }

    await ctx.close();
  }
}

await navegador.close();
console.log('');
console.log(`pior CLS: ${pior.toFixed(4)} — ${problemas.length} rota(s) acima de 0,01`);
process.exit(pior >= 0.1 ? 1 : 0);
