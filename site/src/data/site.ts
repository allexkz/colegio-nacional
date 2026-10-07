/**
 * Dados institucionais do site.
 *
 * FASE 0: valores estáticos, extraídos do Figma e do site atual.
 * FASE 2: `unidades` passa a vir da coleção CMS `Unidades` e `nav` de uma
 * configuração de menu. As formas dos objetos aqui já espelham os schemas
 * previstos no HANDOFF, então a troca não deve mexer nos componentes.
 */

export interface NavItem {
  label: string;
  href: string;
}

export const nav: NavItem[] = [
  { label: 'Início', href: '/' },
  { label: 'Quem somos', href: '/quem-somos' },
  { label: 'Projetos', href: '/projetos' },
  { label: 'Ensino', href: '/ensino' },
  { label: 'Unidades', href: '/unidades' },
  { label: 'Central de atendimento', href: '/central-de-atendimento' },
  { label: 'Notícias', href: '/noticias' },
];

export interface Unidade {
  nome: string;
  segmento: string | null;
  endereco: string;
}

/**
 * A ordem importa: o rodapé preenche duas colunas de cima para baixo, e o
 * Figma agrupa Ibiporã/Uirapuru/Pré-Vest na primeira e México/Rondon na
 * segunda. Mudar a ordem aqui muda o arranjo do rodapé.
 */
export const unidades: Unidade[] = [
  {
    nome: 'Unidade Ibiporã',
    segmento: 'Ed. Infantil e Fund I',
    endereco: 'Av. Felipe Bueno Campos, 1 - Shopping Park, Uberlândia.',
  },
  {
    nome: 'Unidade Uirapuru',
    segmento: null,
    endereco: 'Av. Uirapuru, 20 - Cidade Jardim, Uberlândia.',
  },
  {
    nome: 'Unidade Pré-Vest',
    segmento: 'Pré-vestibular',
    endereco: 'Av. Araguari, 100 - Martins, Uberlândia.',
  },
  {
    nome: 'Unidade México',
    segmento: 'Fund II e Ensino Médio',
    endereco: 'R. México, 208 - Martins, Uberlândia.',
  },
  {
    nome: 'Unidade Rondon',
    segmento: null,
    endereco: 'Av. Rondon Pacheco, 350 - Copacabana, Uberlândia.',
  },
];

export const contato = {
  telefone: '(34) 4009-5900',
  telefoneHref: 'tel:+553440095900',
  whatsappHref: 'https://wa.me/553440095900',
  instagram: '@colegionacional',
  instagramHref: 'https://www.instagram.com/colegionacional/',
  facebook: 'Colégio Nacional',
  facebookHref: 'https://www.facebook.com/colegionacional/',
};

export interface Canal {
  titulo: string;
  /** Texto antes do link, quando houver (ex.: o app Layers). */
  prefixo?: string;
  destaque?: string;
  /** Texto exibido no link — um telefone, "WhatsApp", o que o colégio quiser. */
  texto: string;
  /** `tel:`, `https://wa.me/...`, `mailto:` ou qualquer URL. */
  href: string;
}

/**
 * Fallback da coleção CMS `Atendimento` (ver `buscarCanais` em
 * `~/lib/conteudo`). Só aparece no site se o CMS falhar ou estiver vazio.
 */
export const canaisAtendimento: Canal[] = [
  {
    titulo: 'Atendimento comercial',
    texto: '(34) 4009-5900',
    href: 'tel:+553440095900',
  },
  {
    titulo: 'Financeiro',
    texto: '(34) 4009-5901',
    href: 'tel:+553440095901',
  },
  {
    titulo: 'Atendimento pedagógico',
    prefixo: 'Entre em contato pelo aplicativo',
    destaque: 'Layers',
    texto: '(34) 4009-5902',
    href: 'tel:+553440095902',
  },
  {
    titulo: 'Matrículas',
    texto: '(34) 4009-5973',
    href: 'tel:+553440095973',
  },
];

export const site = {
  nome: 'Colégio Nacional',
  assinatura: 'Educação sempre',
  descricao:
    'Colégio Nacional em Uberlândia: Educação Infantil ao Pré-Vestibular, com projetos que formam para a vida.',
};
