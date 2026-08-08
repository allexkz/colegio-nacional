// @ts-check
import { defineConfig } from 'astro/config';

import react from '@astrojs/react';
import wix from '@wix/astro';
import wixPages from '@wix/astro-pages';
import wixHostingAdapter from '@wix/astro-wix-hosting-adapter';

export default defineConfig({
  site: 'https://www.colegionacional.com.br',

  image: {
    // As fotos originais do banco vêm em 8–22 MB. O build reamostra tudo.
    responsiveStyles: true,

    domains: ['static.wixstatic.com'],
  },

  build: {
    inlineStylesheets: 'auto',
  },

  // `wixPages()` gera o manifesto /_wix/pages.json que a plataforma da Wix
  // consome para saber quais rotas existem. O `headless link` NÃO o adiciona,
  // e sem ele todas as rotas fora da raiz respondem 404 no site hospedado —
  // foi exatamente o que aconteceu no primeiro preview. Não está na
  // documentação; está na caveat A2 da skill oficial `wix-headless`.
  integrations: [react(), wix(), wixPages()],

  adapter: wixHostingAdapter(),
  output: 'server',

  // Também da caveat A2: a verificação de origem do Astro 5 dá falso positivo
  // em POST legítimo atrás da hospedagem da Wix. Inócuo enquanto não houver
  // POST no servidor, mas obrigatório segundo a skill.
  security: { checkOrigin: false },
});