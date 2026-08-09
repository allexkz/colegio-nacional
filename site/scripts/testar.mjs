/** Verificações funcionais e de acessibilidade nas páginas construídas. */
import { chromium } from 'playwright';

// Aceita BASE como cls.mjs e shot.mjs, para rodar a bateria também contra um
// preview hospedado — foi lá que apareceram os 404 de rota que o local não pega.
const BASE = process.env.BASE ?? 'http://localhost:4321';
const nav = await chromium.launch();
let falhas = 0;

/**
 * A integração da Wix injeta chamadas externas em toda página. As de verdade
 * — wixapis.com/oauth2/token e o tag manager — passam normalmente aqui, para
 * que a bateria exercite o mesmo caminho que o visitante percorre.
 *
 * A exceção é o beacon de analytics em frog.wix.com, que recusa conexão fora
 * do ambiente hospedado e sozinho segura o `networkidle` por ~23 s a cada
 * navegação (medido: 24,8 s sem bloqueio, 1,5 s bloqueando só ele). Com a
 * bateria inteira isso estourava qualquer tempo limite.
 */
const abrirPagina = nav.newPage.bind(nav);
nav.newPage = async (...args) => {
  const page = await abrirPagina(...args);
  await page.route('**/*', (rota) =>
    rota.request().url().includes('frog.wix.com') ? rota.abort() : rota.continue(),
  );
  return page;
};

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

  // Fechado, o painel está recortado até sumir — e o recorte parte de baixo,
  // para o menu se desdobrar a partir do header em vez de descer de fora da tela.
  const painelNav = page.locator('.nav');
  const recorteFechado = await painelNav.evaluate((el) => getComputedStyle(el).clipPath);
  check('painel fechado usa recorte, não deslocamento', recorteFechado.includes('100%'), recorteFechado);
  const topoPainel = await painelNav.evaluate((el) => el.getBoundingClientRect().top);
  const alturaHeader = await page.locator('.header').evaluate((el) => el.getBoundingClientRect().height);
  check('painel começa exatamente sob o header', Math.abs(topoPainel - alturaHeader) < 1, `${topoPainel} vs ${alturaHeader}`);

  await toggle.click();
  await page.waitForTimeout(400);
  check('menu abre', (await toggle.getAttribute('aria-expanded')) === 'true');
  check('link do menu clicável com o menu aberto', await page.locator('#menu-principal a').first().isVisible());
  check(
    'painel aberto sem recorte',
    !(await painelNav.evaluate((el) => getComputedStyle(el).clipPath)).includes('100%'),
  );

  await toggle.click();
  await page.waitForTimeout(400);
  check('menu fecha', (await toggle.getAttribute('aria-expanded')) === 'false');
  await page.close();
}

// ---------- Quem somos: foto x painel ----------
{
  // Empilhados, o painel vem depois da foto e pinta por cima — subi-lo cortava
  // a base diagonal da imagem e encostava no título.
  for (const largura of [390, 540, 760, 900]) {
    const page = await nav.newPage({ viewport: { width: largura, height: 900 } });
    await page.goto(`${BASE}/quem-somos`, { waitUntil: 'networkidle' });
    const foto = await page.locator('.causa-foto').boundingBox();
    const titulo = await page.locator('.causa-titulo').boundingBox();
    const folga = titulo.y - (foto.y + foto.height);
    check(`foto não cobre o título em ${largura}px`, folga >= 0, `folga ${folga.toFixed(0)}px`);
    await page.close();
  }

  // Acima de 62rem a sobreposição é proposital: os dois dividem a célula do
  // grid e a foto tem z-index maior.
  const page = await nav.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto(`${BASE}/quem-somos`, { waitUntil: 'networkidle' });
  const foto = await page.locator('.causa-foto').boundingBox();
  const painel = await page.locator('.causa-painel').boundingBox();
  check(
    'no desktop foto e painel se sobrepõem de propósito',
    foto.x + foto.width > painel.x,
    `foto até ${(foto.x + foto.width).toFixed(0)}, painel desde ${painel.x.toFixed(0)}`,
  );
  await page.close();
}

// ---------- Item "Início" ----------
{
  const page = await nav.newPage({ viewport: { width: 1440, height: 900 } });

  await page.goto(BASE, { waitUntil: 'networkidle' });
  const primeiro = await page.locator('.nav > ul > li').first().locator('a').first();
  check('primeiro item do menu é o Início', (await primeiro.getAttribute('href')) === '/', await primeiro.innerText());

  // Com `startsWith`, "/" casaria com toda rota e o Início ficaria sempre ativo.
  const ativosNaHome = await page
    .locator('.nav a[aria-current="page"]')
    .evaluateAll((els) => els.map((e) => e.textContent.trim().split('\n')[0].trim()));
  check('na home só o Início fica ativo', ativosNaHome.length === 1 && ativosNaHome[0] === 'Início', ativosNaHome.join(', '));

  await page.goto(`${BASE}/quem-somos`, { waitUntil: 'networkidle' });
  const ativosFora = await page
    .locator('.nav a[aria-current="page"]')
    .evaluateAll((els) => els.map((e) => e.textContent.trim().split('\n')[0].trim()));
  check('fora da home o Início não fica ativo', !ativosFora.includes('Início'), ativosFora.join(', '));

  // Sete itens ainda precisam caber numa linha só, sem invadir o logo.
  const linhas = new Set(
    await page.locator('.nav > ul > li').evaluateAll((els) => els.map((e) => Math.round(e.getBoundingClientRect().top))),
  );
  const menu = await page.locator('.nav > ul').boundingBox();
  const logo = await page.locator('.header .brand').boundingBox();
  check('menu cabe em uma linha', linhas.size === 1, `${linhas.size} linha(s)`);
  check('menu não invade o logo', menu.x > logo.x + logo.width, `folga ${(menu.x - logo.x - logo.width).toFixed(0)}px`);
  await page.close();
}

// ---------- Fade de entrada de página ----------
{
  const page = await nav.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto(`${BASE}/quem-somos`, { waitUntil: 'commit' });

  const anim = await page
    .locator('main')
    .evaluate((el) => getComputedStyle(el).animationName)
    .catch(() => 'nenhuma');
  check('página tem animação de entrada', anim === 'entrada-pagina', anim);

  // Antes isto amostrava a opacidade cinco vezes a cada 70 ms e exigia pegar o
  // fade no meio do caminho. Funcionava em servidor local e falhava sempre
  // contra o site hospedado: a animação dura 0,45 s e, com a latência da rede,
  // a primeira medida já chegava em 1.00. O site estava certo, o teste é que
  // media relógio de parede. Agora a checagem é sobre a regra CSS, que é
  // determinística e vale em qualquer ambiente.
  const duracao = await page
    .locator('main')
    .evaluate((el) => parseFloat(getComputedStyle(el).animationDuration))
    .catch(() => 0);
  check('o fade não é instantâneo', duracao >= 0.3, `${duracao}s`);

  // Um transform no body quebraria o sticky do header — por isso só o main anima.
  const pos = await page.locator('.header').evaluate((el) => getComputedStyle(el).position);
  check('header continua sticky durante o fade', pos === 'sticky', pos);
  await page.close();
}

// ---------- Submenu do Ensino ----------
{
  const page = await nav.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto(BASE, { waitUntil: 'networkidle' });

  const painel = page.locator('.item.tem-filhos .sub-wrap');
  const sub = page.locator('.item.tem-filhos .submenu');
  const links = await sub.locator('a').evaluateAll((a) => a.map((x) => x.getAttribute('href')));
  check('submenu lista os 5 níveis', links.length === 5, links.length + ' itens');

  // Os destinos precisam bater com as rotas reais geradas.
  const rotasOk = links.every((h) => h && h.startsWith('/ensino/'));
  check('destinos do submenu apontam para /ensino/*', rotasOk, links.join(' '));

  check('seta indica que há submenu', (await page.locator('.item.tem-filhos .seta-sub').count()) === 1);

  check(
    'submenu fechado por padrão',
    (await painel.evaluate((el) => getComputedStyle(el).visibility)) === 'hidden',
  );

  await page.locator('.item.tem-filhos > a').hover();
  await page.waitForTimeout(450);
  check(
    'submenu abre no hover',
    (await painel.evaluate((el) => getComputedStyle(el).visibility)) === 'visible',
  );
  check(
    'seta gira ao abrir',
    (await page.locator('.seta-sub').evaluate((el) => getComputedStyle(el).rotate)) === '180deg',
  );

  // Empilhado na vertical: a regra `.nav ul` já venceu o grid uma vez e
  // espalhou os itens na horizontal. Medir o topo de cada um é o teste real —
  // a proporção da caixa não serve, os rótulos são largos.
  const topos = await sub.locator('li').evaluateAll((els) =>
    els.map((e) => Math.round(e.getBoundingClientRect().top)),
  );
  const caixa = await sub.boundingBox();
  check(
    'itens do submenu empilhados na vertical',
    new Set(topos).size === topos.length,
    `${new Set(topos).size} linhas distintas em ${topos.length} itens`,
  );
  check('submenu não vaza pela direita', caixa.x + caixa.width <= 1441, `termina em ${(caixa.x + caixa.width).toFixed(0)}`);

  // Teclado: o foco no link pai já revela o painel.
  await page.mouse.move(0, 0);
  await page.waitForTimeout(400);
  await page.locator('.item.tem-filhos > a').focus();
  await page.waitForTimeout(400);
  check(
    'submenu abre com foco pelo teclado',
    (await painel.evaluate((el) => getComputedStyle(el).visibility)) === 'visible',
  );
  await page.close();
}

// ---------- Menu hambúrguer vira X simétrico ----------
{
  const page = await nav.newPage({ viewport: { width: 390, height: 844 } });
  await page.goto(BASE, { waitUntil: 'networkidle' });
  await page.locator('[data-menu-toggle]').click();
  await page.waitForTimeout(500);

  // As duas pernas precisam cruzar no mesmo ponto: os deslocamentos têm de ser
  // espelhados. Já foram -8/+5.5 e o X saía torto.
  const g = await page.locator('.bars').evaluate((el) => {
    const a = getComputedStyle(el, '::before');
    const b = getComputedStyle(el, '::after');
    const num = (s) => parseFloat(s) || 0;
    return {
      centroA: num(a.top) + num(a.translate.split(' ')[1] ?? a.translate),
      centroB: num(b.top) + num(b.translate.split(' ')[1] ?? b.translate),
      giroA: a.rotate,
      giroB: b.rotate,
    };
  });
  check(
    'as duas pernas do X cruzam no centro',
    Math.abs(g.centroA - g.centroB) < 0.5,
    `${g.centroA} vs ${g.centroB}`,
  );
  check('as pernas giram em sentidos opostos', g.giroA === '45deg' && g.giroB === '-45deg', `${g.giroA} / ${g.giroB}`);
  await page.close();
}

// ---------- Menu mobile em cascata ----------
{
  const page = await nav.newPage({ viewport: { width: 390, height: 844 } });
  await page.goto(BASE, { waitUntil: 'networkidle' });

  check(
    'submenu fica embutido no mobile',
    (await page.locator('.nav .sub-wrap').evaluate((el) => getComputedStyle(el).position)) === 'static',
  );

  await page.locator('[data-menu-toggle]').click();
  await page.waitForTimeout(900);

  // Os links do topo ficam sobre o painel vermelho: precisam ser brancos.
  const cores = await page
    .locator('.nav > ul > li > a')
    .evaluateAll((els) => [...new Set(els.map((e) => getComputedStyle(e).color))]);
  check('links do menu são brancos no mobile', cores.length === 1 && cores[0] === 'rgb(255, 255, 255)', cores.join(' '));

  // O submenu começa recolhido e o + comanda.
  const botao = page.locator('[data-sub-toggle]');
  const altura = () => page.locator('.sub-wrap').evaluate((el) => el.getBoundingClientRect().height);
  check('submenu começa recolhido no mobile', (await altura()) < 1, `${(await altura()).toFixed(0)}px`);
  check('botão + anuncia estado fechado', (await botao.getAttribute('aria-expanded')) === 'false');

  await botao.click();
  await page.waitForTimeout(500);
  check('o + expande o submenu', (await altura()) > 100, `${(await altura()).toFixed(0)}px`);
  check('botão + anuncia estado aberto', (await botao.getAttribute('aria-expanded')) === 'true');

  await botao.click();
  await page.waitForTimeout(500);
  check('o − recolhe de volta', (await altura()) < 1, `${(await altura()).toFixed(0)}px`);

  await page.reload({ waitUntil: 'networkidle' });
  await page.locator('[data-menu-toggle]').click();
  const atrasos = await page
    .locator('.nav .item')
    .evaluateAll((els) => els.map((e) => parseFloat(getComputedStyle(e).transitionDelay)));
  const crescente = atrasos.every((d, i) => i === 0 || d > atrasos[i - 1]);
  check('itens abrem em cascata', crescente && atrasos.at(-1) > atrasos[0], atrasos.map((d) => d.toFixed(2)).join(' '));

  await page.waitForTimeout(900);
  const visiveis = await page
    .locator('.nav .item')
    .evaluateAll((els) => els.every((e) => +getComputedStyle(e).opacity > 0.95));
  check('todos os itens ficam visíveis ao final', visiveis);
  await page.close();
}

// ---------- Estabilidade de layout ----------
{
  for (const [rota, vp] of [
    ['/', { width: 1440, height: 900 }],
    ['/', { width: 390, height: 844 }],
    ['/central-de-atendimento', { width: 390, height: 844 }],
  ]) {
    const ctx = await nav.newContext({ viewport: vp });
    await ctx.addInitScript(
      'window.__c=0;new PerformanceObserver(l=>{for(const e of l.getEntries())if(!e.hadRecentInput)window.__c+=e.value}).observe({type:"layout-shift",buffered:true});',
    );
    const page = await ctx.newPage();
    await page.goto(`${BASE}${rota}`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(1400); // espera a fonte trocar, se for trocar
    const cls = await page.evaluate(() => window.__c);
    check(
      `CLS baixo em ${rota} (${vp.width}px)`,
      cls < 0.05,
      cls.toFixed(4),
    );
    await ctx.close();
  }

  // A família de fallback precisa existir: sem ela o texto reflui quando a
  // fonte real chega, e o menu inteiro se desloca.
  const page = await nav.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto(BASE, { waitUntil: 'networkidle' });
  const pilha = await page.evaluate(() =>
    getComputedStyle(document.documentElement).getPropertyValue('--ff-display').trim(),
  );
  check('pilha de fontes tem fallback com métrica casada', pilha.includes('Alumni Fallback'), pilha);

  const temFace = await page.evaluate(() => {
    for (const ss of document.styleSheets) {
      try {
        for (const r of ss.cssRules) {
          if (r.type === CSSRule.FONT_FACE_RULE && r.style.fontFamily.includes('Alumni Fallback')) {
            return r.style.getPropertyValue('size-adjust');
          }
        }
      } catch {
        /* folha de outro domínio */
      }
    }
    return '';
  });
  check('fallback declara size-adjust', temFace.length > 0, temFace || 'ausente');

  // O fade não pode deslocar o hero: ele sobe com margem negativa e qualquer
  // empurrão abre uma faixa branca no topo.
  const anim = await page.evaluate(() => {
    for (const ss of document.styleSheets) {
      try {
        for (const r of ss.cssRules) {
          if (r.type === CSSRule.KEYFRAMES_RULE && r.name === 'entrada-pagina') return r.cssText;
        }
      } catch {
        /* folha de outro domínio */
      }
    }
    return '';
  });
  check('entrada de página não usa deslocamento', anim.length > 0 && !anim.includes('translate'), anim ? 'só opacidade' : 'keyframes não encontrado');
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
