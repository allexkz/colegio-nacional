/**
 * Leitura do conteúdo editável pelo colégio (CMS da Wix).
 *
 * Vive aqui, e não nas páginas, porque Notícias alimenta dois lugares — o bloco
 * "Fique por dentro" da home e a aba /noticias. Uma consulta, duas superfícies.
 *
 * Regras que valem para toda função deste arquivo:
 *
 * 1. `try/catch` sempre. A caveat A3 da skill `wix-headless` avisa que um throw
 *    solto no frontmatter `.astro` trunca a resposta no meio e entrega tela
 *    branca ao visitante.
 * 2. Falha ou coleção vazia cai no conteúdo fixo de `~/data/*`. Um site de
 *    colégio não pode perder as notícias porque um serviço piscou.
 * 3. Consulta que volta vazia SEM erro é quase sempre permissão: a coleção
 *    precisa de `read: ANYONE`. O frontend lê com token de visitante e não eleva.
 * 4. Os campos vêm na raiz do item (`item.titulo`), não em `item.data.titulo`.
 */
import { items } from '@wix/data';

import { destaques as destaquesFixos, campanha as campanhaFixa } from '~/data/home';
import type { GrupoDestaques } from '~/data/home';
import { frentes as frentesFixas } from '~/data/projetos';
import type { ImagemWix } from '~/data/imagens';

export interface Noticia {
  titulo: string;
  resumo: string;
  href: string;
  imagem: ImagemWix | string;
  alt: string;
  fundo?: string;
  data?: string;
}

/** Sem Intl: nomes fixos evitam depender do locale do runtime da Wix. */
const MESES = [
  'Janeiro',
  'Fevereiro',
  'Março',
  'Abril',
  'Maio',
  'Junho',
  'Julho',
  'Agosto',
  'Setembro',
  'Outubro',
  'Novembro',
  'Dezembro',
];

function mesDe(valor: unknown): string {
  if (!valor) return 'Sem data';
  // O campo DATE volta como string 'AAAA-MM-DD' ou como { $date }.
  const bruto = typeof valor === 'string' ? valor : ((valor as { $date?: string }).$date ?? '');
  const mes = Number(bruto.slice(5, 7));
  return MESES[mes - 1] ?? 'Sem data';
}

function paraNoticia(registro: Record<string, any>): Noticia {
  return {
    titulo: registro.titulo,
    resumo: registro.resumo ?? '',
    href: registro.link ?? '#',
    imagem: registro.imagem,
    alt: registro.alt ?? '',
    fundo: registro.fundo || undefined,
    data: typeof registro.data === 'string' ? registro.data : registro.data?.$date,
  };
}

/** Lista plana, da mais recente para a mais antiga. Usada em /noticias. */
export async function buscarNoticias(): Promise<Noticia[]> {
  try {
    const { items: registros } = await items.query('Noticias').descending('data').limit(100).find();
    return registros.map(paraNoticia);
  } catch (erro) {
    console.error('[conteudo] consulta de Notícias falhou:', erro);
    return [];
  }
}

/**
 * Agrupado por mês, como o Figma desenha — o mês é a informação, não enfeite.
 * O colégio escolhe só a data; o agrupamento sai daqui.
 */
export async function buscarDestaques(): Promise<GrupoDestaques[]> {
  try {
    const { items: registros } = await items
      .query('Noticias')
      .eq('naHome', true)
      .ascending('data')
      .limit(50)
      .find();

    if (registros.length === 0) return destaquesFixos;

    const grupos: GrupoDestaques[] = [];
    for (const registro of registros) {
      const mes = mesDe(registro.data);
      const grupo = grupos.find((g) => g.mes === mes);
      const item = paraNoticia(registro);
      if (grupo) grupo.itens.push(item);
      else grupos.push({ mes, itens: [item] });
    }
    return grupos;
  } catch (erro) {
    console.error('[conteudo] consulta de destaques falhou, usando conteúdo fixo:', erro);
    return destaquesFixos;
  }
}

export interface FrenteProjeto {
  titulo: string;
  texto: string;
  imagem?: ImagemWix | string;
  alt: string;
}

/**
 * As frentes da página Projetos. No Figma as três repetiam a mesma ilustração —
 * era placeholder, e o colégio troca cada uma pelo painel.
 * Sem registros, a página cai nas frentes fixas de `~/data/projetos`.
 */
export async function buscarFrentes(): Promise<FrenteProjeto[]> {
  try {
    const { items: registros } = await items.query('Projetos').ascending('ordem').limit(20).find();
    if (registros.length === 0) return frentesFixas;

    return registros.map((registro) => ({
      titulo: registro.titulo,
      texto: registro.texto ?? '',
      imagem: registro.imagem || undefined,
      alt: registro.alt ?? '',
    }));
  } catch (erro) {
    console.error('[conteudo] consulta de Projetos falhou, usando conteúdo fixo:', erro);
    return frentesFixas;
  }
}

export interface Campanha {
  titulo: string;
  texto: string;
  imagem?: ImagemWix | string;
  alt?: string;
  chamada: { label: string; href: string } | null;
}

/** Só a campanha marcada como ativa. Sem nenhuma ativa, cai na fixa. */
export async function buscarCampanha(): Promise<Campanha> {
  try {
    const { items: registros } = await items.query('Campanha').eq('ativa', true).limit(1).find();
    const registro = registros[0];
    if (!registro) return { ...campanhaFixa };

    return {
      titulo: registro.titulo ?? campanhaFixa.titulo,
      texto: registro.texto ?? campanhaFixa.texto,
      imagem: registro.imagem || undefined,
      alt: registro.alt ?? '',
      chamada:
        registro.chamadaLabel && registro.chamadaHref
          ? { label: registro.chamadaLabel, href: registro.chamadaHref }
          : null,
    };
  } catch (erro) {
    console.error('[conteudo] consulta da campanha falhou, usando conteúdo fixo:', erro);
    return { ...campanhaFixa };
  }
}
