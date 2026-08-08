/**
 * As 36 imagens do site, hospedadas no Media Manager da Wix.
 *
 * Por que não ficam mais em `src/assets`: a hospedagem da Wix não roda sharp
 * em runtime, e as rotas precisam ser SSR para funcionarem (páginas
 * pré-renderizadas dão 404 fora da raiz). Sem sharp e sem prerender, o
 * `astro:assets` não tem como redimensionar nada — a caveat A9 da skill
 * oficial `wix-headless` diz que este fluxo serve URLs remotas da Wix por
 * `<img>` puro e nunca chama `<Image>`. Quem redimensiona agora é a CDN da
 * Wix, via `media.getScaledToFillImageUrl()` no componente `Foto.astro`.
 *
 * `largura` e `altura` são as dimensões do arquivo original. Servem para
 * montar o identificador `wix:image://` (sem elas o SDK calcula NaN) e para
 * os atributos do `<img>`, que reservam o espaço e evitam layout shift.
 *
 * GERADO — não editar à mão. Os arquivos de origem seguem versionados em
 * `src/assets/` como referência; o site não os consome mais.
 */
export type ImagemWix = { id: string; largura: number; altura: number };

export const imagens = {
  brand_logo_nacional_dark: { id: '69e7d2_3bb1870124e7403ab2ed4ceb443c42c4~mv2.png', largura: 3068, altura: 657 },
  brand_logo_nacional: { id: '69e7d2_e268be876f1c4d3eb199c16cdc675536~mv2.png', largura: 3068, altura: 657 },
  ensino_educacao_infantil_g1: { id: '69e7d2_4bb6d7b1a3e44f5e9c9203a0712fa8c1~mv2.webp', largura: 4096, altura: 2304 },
  ensino_educacao_infantil_g2: { id: '69e7d2_4fcf5d235c324dd2b2d835344f18dbde~mv2.webp', largura: 4096, altura: 2304 },
  ensino_educacao_infantil_g3: { id: '69e7d2_94b7bef41c244782948f2e9fe7179964~mv2.webp', largura: 4096, altura: 2305 },
  ensino_educacao_infantil_hero: { id: '69e7d2_4d38422644a4499aa8ef70a8c022c08c~mv2.webp', largura: 4096, altura: 2305 },
  ensino_ensino_medio_g1: { id: '69e7d2_42d6b4588ea04764840775d6957d360f~mv2.webp', largura: 4096, altura: 2731 },
  ensino_ensino_medio_g2: { id: '69e7d2_33d70bb95164494798812cb42ec00491~mv2.webp', largura: 4096, altura: 2305 },
  ensino_ensino_medio_g3: { id: '69e7d2_30c5752cb249425a86b709d057a77e57~mv2.webp', largura: 4096, altura: 2305 },
  ensino_ensino_medio_hero: { id: '69e7d2_056e57da023c42eea589505f772e572f~mv2.webp', largura: 4096, altura: 2731 },
  ensino_fundamental_i_g1: { id: '69e7d2_7659f287bbe24a879a07cf1aed418e7b~mv2.webp', largura: 4096, altura: 2305 },
  ensino_fundamental_i_g2: { id: '69e7d2_a7cf92261fbf4884a508a1e43881634e~mv2.webp', largura: 4096, altura: 2304 },
  ensino_fundamental_i_g3: { id: '69e7d2_8da85bbee86c4619b3adbf6aea63771c~mv2.webp', largura: 4096, altura: 2304 },
  ensino_fundamental_i_hero: { id: '69e7d2_12cabdd7af3e4f4eaab706758ce99b69~mv2.webp', largura: 4096, altura: 2304 },
  ensino_fundamental_ii_g1: { id: '69e7d2_635055c6ca22491ab2f0f03d4ef7ce47~mv2.webp', largura: 4096, altura: 2305 },
  ensino_fundamental_ii_g2: { id: '69e7d2_367be5809a7b4eb2accec8b43a469081~mv2.webp', largura: 4096, altura: 2304 },
  ensino_fundamental_ii_g3: { id: '69e7d2_7fa1080c5f284470808de9602e106a71~mv2.webp', largura: 4096, altura: 2305 },
  ensino_fundamental_ii_hero: { id: '69e7d2_209f8cca366346d98e75e868048c52e7~mv2.webp', largura: 4096, altura: 2305 },
  ensino_pre_vestibular_hero: { id: '69e7d2_10be300391cc41d2be72c2ca2c0999da~mv2.webp', largura: 4096, altura: 2305 },
  hero_Criancas_Correndo_Nacional: { id: '69e7d2_b94c8d2fe811499c8c7dbe1d13280e30~mv2.webp', largura: 4096, altura: 2731 },
  niveis_educacao_infantil: { id: '69e7d2_ddda41e7e81d4b0785f72a517c3141e3~mv2.webp', largura: 960, altura: 1280 },
  niveis_ensino_medio: { id: '69e7d2_38b400c92892494bb69fb061de30a96c~mv2.webp', largura: 4096, altura: 2731 },
  niveis_fundamental_i: { id: '69e7d2_1dc4d59837144dada0fa16f519a7be39~mv2.webp', largura: 2731, altura: 4096 },
  niveis_fundamental_ii: { id: '69e7d2_43bed36737e4487e914a136e831c22d9~mv2.webp', largura: 4096, altura: 2731 },
  niveis_pre_vestibular: { id: '69e7d2_4778cbb59f05431ebd185aea9f20f85f~mv2.webp', largura: 2919, altura: 4096 },
  noticias_cobertura_ufu_2025: { id: '69e7d2_1aac8b189cf54f37b2331c67cc9ce904~mv2.webp', largura: 1080, altura: 1920 },
  noticias_mostra_de_profissoes: { id: '69e7d2_c00264b239784bbbae2e91028b1da5aa~mv2.webp', largura: 1330, altura: 2315 },
  noticias_simuna_xviii_2025: { id: '69e7d2_819a9e9bcaed44ac98b6431ce2af1597~mv2.webp', largura: 1080, altura: 1350 },
  pages_quem_somos: { id: '69e7d2_0a5d0056ba324d94805c5d002d07b66e~mv2.webp', largura: 1080, altura: 992 },
  projetos_educa_te: { id: '69e7d2_c4d8ba9d0c46410384c2de74c5e98e62~mv2.webp', largura: 4096, altura: 2731 },
  projetos_ilustracao_projeto: { id: '69e7d2_019a3924d0964f07bc6e260d2f098cf1~mv2.webp', largura: 1500, altura: 920 },
  unidades_ibipora: { id: '69e7d2_670f49e021794981bf737c4889ad4bf4~mv2.webp', largura: 800, altura: 450 },
  unidades_mexico: { id: '69e7d2_288da94e540e43e0a57511c848e40ecb~mv2.webp', largura: 4096, altura: 2731 },
  unidades_pre_vest: { id: '69e7d2_7c9ef6dac647417a83411ee0ca75c6d7~mv2.webp', largura: 4096, altura: 2304 },
  unidades_rondon: { id: '69e7d2_e74ff5fbc82142b4a78314ece7c0d17b~mv2.webp', largura: 4096, altura: 2731 },
  unidades_uirapuru: { id: '69e7d2_69416e76f7fe437ba7ff9d4305dc4b12~mv2.webp', largura: 4096, altura: 2731 },
} as const satisfies Record<string, ImagemWix>;

export type ChaveImagem = keyof typeof imagens;
