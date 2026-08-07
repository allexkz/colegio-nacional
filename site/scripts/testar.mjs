/** Verificações funcionais e de acessibilidade nas páginas construídas. */
import { chromium } from 'playwright';

const BASE = 'http://localhost:4321';
const nav = await chromium.launch();
let falhas = 0;

const check = (nome, ok, extra = '') => {
  console.log(`${ok ? 'ok  ' : 'FALHA'}  ${nome}${extra ? ' — ' + extra : ''}`);
  if (!ok) falhas++;
};

// ---------- Carrossel ----------
{
  const page = await nav.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto(BASE, { waitUntil: 'networkidle' });

  const trilho = page.locator('[data-carousel-track]');
  const antes = await trilho.evaluate((el) => el.scrollLeft);
  check('carrossel começa no início', antes === 0, `scrollLeft=${antes}`);
  check('seta anterior desabilitada no início', await page.locator('[data-carousel-prev]').isDisabled());

  await page.locator('[data-carousel-next]').click();
  await page.waitForTimeout(700);
  const depois = await trilho.evaluate((el) => el.scrollLeft);
  check('seta próxima rola o trilho', depois > antes, `${antes} → ${depois}`);
  check('seta anterior habilita após rolar', !(await page.locator('[data-carousel-prev]').isDisabled()));

  // Rola até o fim e confere que a seta próxima desabilita.
  await trilho.evaluate((el) => el.scrollTo({ left: el.scrollWidth }));
  await page.waitForTimeout(500);
  check('seta próxima desabilita no fim', await page.locator('[data-carousel-next]').isDisabled());

  const cards = await page.locator('[data-carousel-track] .item').count();
  check('carrossel tem os 5 níveis', cards === 5, `${cards} cards`);

  // Margem consistente: o card não pode encostar na borda da tela.
  await trilho.scrollIntoViewIfNeeded();
  await trilho.evaluate((el) => el.scrollTo({ left: 0, behavior: 'instant' }));
  await page.waitForTimeout(300);
  const x = (await page.locator('[data-carousel-track] .item').first().boundingBox()).x;
  check('primeiro card recuado da borda', x > 40 && x < 100, `x=${x.toFixed(0)}px`);

  // O trilho ocupa a largura toda de propósito: os cards seguem até a borda
  // direita, que é o sinal de que há mais para rolar.
  const rec = await trilho.boundingBox();
  check('trilho ocupa a largura da tela', rec.x < 2 && rec.width > 1400, `${rec.x}..${rec.x + rec.width}`);

  // O card ampliado no hover não pode ser recortado pelo trilho.
  const card = page.locator('.card').first();
  const antesHover = await card.boundingBox();
  await card.hover();
  await page.waitForTimeout(500);
  const comHover = await card.boundingBox();
  const folgaTopo = comHover.y - rec.y;
  check('hover amplia o card', comHover.width > antesHover.width, `${antesHover.width.toFixed(0)} → ${comHover.width.toFixed(0)}px`);

  // Um token indefinido invalida a regra inteira e o CSS falha calado —
  // já aconteceu com --ease, que sumiu numa edição do tokens.css.
  const ease = await page.evaluate(() =>
    getComputedStyle(document.documentElement).getPropertyValue('--ease').trim(),
  );
  check('token --ease definido', ease.length > 0, ease || 'VAZIO');

  const trans = await card.evaluate((el) => {
    const g = getComputedStyle(el);
    return { prop: g.transitionProperty, dur: g.transitionDuration };
  });
  check(
    'card tem transição declarada',
    trans.prop.includes('scale') && !trans.dur.startsWith('0s'),
    `${trans.prop} / ${trans.dur}`,
  );

  // A ampliação precisa ser gradual, não um salto.
  await page.mouse.move(0, 0);
  await page.waitForTimeout(500);
  const largura0 = (await card.boundingBox()).width;
  await card.hover();
  await page.waitForTimeout(60);
  const largura1 = (await card.boundingBox()).width;
  await page.waitForTimeout(500);
  const largura2 = (await card.boundingBox()).width;
  check(
    'a ampliação é animada, não instantânea',
    largura1 > largura0 && largura1 < largura2 - 0.3,
    `${largura0.toFixed(1)} → ${largura1.toFixed(1)} → ${largura2.toFixed(1)}`,
  );
  check('card ampliado cabe sem corte', folgaTopo > 8, `folga no topo: ${folgaTopo.toFixed(0)}px`);

  // Arrastar com o mouse — a partir de cima de um card e da margem cinza.
  const zona = await page.locator('.wrap').boundingBox();
  const y = zona.y + zona.height / 2;
  // Puxa sempre para a esquerda, então parte-se de x alto — senão o ponteiro
  // sai da janela e o Playwright descarta o movimento.
  for (const [nome, x0] of [
    ['sobre o card', 700],
    ['na margem cinza', zona.x + zona.width - 20],
  ]) {
    await trilho.evaluate((el) => el.scrollTo({ left: 0, behavior: 'instant' }));
    await page.waitForTimeout(250);
    const a = await trilho.evaluate((el) => el.scrollLeft);
    await page.mouse.move(x0, y);
    await page.mouse.down();
    for (let i = 1; i <= 10; i++) {
      await page.mouse.move(x0 - i * 30, y);
      await page.waitForTimeout(10);
    }
    await page.mouse.up();
    await page.waitForTimeout(600);
    const d = await trilho.evaluate((el) => el.scrollLeft);
    check(`arrasta ${nome}`, d > a + 50, `${a} → ${d}`);
  }

  await page.close();
}

// ---------- Menu mobile ----------
{
  const page = await nav.newPage({ viewport: { width: 390, height: 844 } });
  await page.goto(BASE, { waitUntil: 'networkidle' });

  const toggle = page.locator('[data-menu-toggle]');
  check('botão do menu visível no mobile', await toggle.isVisible());
  check('menu começa fechado', (await toggle.getAttribute('aria-expanded')) === 'false');

  await toggle.click();
  await page.waitForTimeout(400);
  check('menu abre', (await toggle.getAttribute('aria-expanded')) === 'true');
  check('link do menu clicável com o menu aberto', await page.locator('#menu-principal a').first().isVisible());

  await toggle.click();
  await page.waitForTimeout(400);
  check('menu fecha', (await toggle.getAttribute('aria-expanded')) === 'false');
  await page.close();
}

// ---------- Header sobreposto ----------
{
  const page = await nav.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto(BASE, { waitUntil: 'networkidle' });
  const header = page.locator('.header');
  check('header inicia transparente', !(await header.evaluate((el) => el.classList.contains('is-stuck'))));
  await page.evaluate(() => window.scrollTo(0, 1200));
  await page.waitForTimeout(500);
  check('header ganha fundo ao rolar', await header.evaluate((el) => el.classList.contains('is-stuck')));
  await page.close();
}

// ---------- Estrutura e acessibilidade ----------
for (const rota of [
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
]) {
  const page = await nav.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto(`${BASE}${rota}`, { waitUntil: 'networkidle' });

  const h1 = await page.locator('h1').count();
  check(`${rota} tem exatamente um h1`, h1 === 1, `${h1} encontrados`);

  const semAlt = await page.locator('img:not([alt])').count();
  check(`${rota} toda imagem tem alt`, semAlt === 0, `${semAlt} sem alt`);

  const lang = await page.locator('html').getAttribute('lang');
  check(`${rota} idioma declarado`, lang === 'pt-BR', lang ?? 'ausente');

  const titulo = await page.title();
  check(`${rota} tem title`, titulo.length > 10, titulo);

  // Nenhuma barra de rolagem horizontal no mobile.
  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForTimeout(300);
  const estoura = await page.evaluate(
    () => document.documentElement.scrollWidth > window.innerWidth + 1,
  );
  check(`${rota} sem scroll horizontal no mobile`, !estoura);

  await page.close();
}

await nav.close();
console.log(falhas ? `\n${falhas} falha(s).` : '\nTudo passou.');
process.exit(falhas ? 1 : 0);
