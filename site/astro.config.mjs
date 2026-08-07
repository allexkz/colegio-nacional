// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.colegionacional.com.br',
  image: {
    // As fotos originais do banco vêm em 8–22 MB. O build reamostra tudo.
    responsiveStyles: true,
  },
  build: {
    inlineStylesheets: 'auto',
  },
});
