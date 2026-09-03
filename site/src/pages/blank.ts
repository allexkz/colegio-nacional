/**
 * Redirect da única URL herdada do site antigo.
 *
 * `colegionacional.com.br` publicava exatamente duas páginas: a raiz e
 * `/blank` — uma sobra do editor, sem link apontando para ela. A raiz continua
 * sendo a raiz depois da virada de domínio, então este é o único 301 que a
 * migração exige.
 *
 * É um endpoint, e não uma página `.astro`, de propósito: página entraria no
 * manifesto `/_wix/pages.json` e a Wix a colocaria no sitemap. Um destino de
 * redirect não deve ser anunciado ao Google.
 */
import type { APIRoute } from 'astro';

export const GET: APIRoute = () =>
  new Response(null, {
    status: 301,
    headers: { Location: '/' },
  });
