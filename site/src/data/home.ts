/**
 * Conteúdo da home.
 *
 * FASE 0: estático. FASE 2: `niveis` vem da coleção `NiveisEnsino`,
 * `destaques` do app Wix Blog e `campanha` da coleção `BannersHome`.
 */

import { imagens, type ImagemWix } from '~/data/imagens';

export interface Nivel {
  /** Quebrado em linhas para preservar a composição do título no Figma. */
  titulo: string[];
  href: string;
  imagem: ImagemWix;
  /** Descreve a foto para quem usa leitor de tela. */
  alt: string;
}

export const niveis: Nivel[] = [
  {
    titulo: ['Educação', 'Infantil'],
    href: '/ensino/educacao-infantil',
    imagem: imagens.niveis_educacao_infantil,
    alt: 'Criança brincando com um guarda-chuva colorido no pátio do colégio',
  },
  {
    titulo: ['Fundamental I', 'Anos iniciais'],
    href: '/ensino/fundamental-i',
    imagem: imagens.niveis_fundamental_i,
    alt: 'Aluno sorrindo durante uma atividade em sala',
  },
  {
    titulo: ['Fundamental II', 'Anos finais'],
    href: '/ensino/fundamental-ii',
    imagem: imagens.niveis_fundamental_ii,
    alt: 'Duas alunas trabalhando juntas em um notebook',
  },
  {
    titulo: ['Ensino', 'Médio'],
    href: '/ensino/ensino-medio',
    imagem: imagens.niveis_ensino_medio,
    alt: 'Estudantes do Ensino Médio em atividade no colégio',
  },
  {
    titulo: ['Pré', 'Vestibular'],
    href: '/ensino/pre-vestibular',
    imagem: imagens.niveis_pre_vestibular,
    alt: 'Turma do Pré-Vestibular em aula',
  },
];

export interface Destaque {
  titulo: string;
  resumo: string;
  href: string;
  /** Objeto fixo daqui, ou o `wix:image://` que o campo IMAGE do CMS devolve. */
  imagem: ImagemWix | string;
  alt: string;
  /** Cor atrás da arte quando o PNG tem fundo transparente. */
  fundo?: string;
}

/**
 * Os destaques são agrupados por mês — a ordem cronológica é a informação.
 *
 * **Do mês mais recente para o mais antigo**, igual ao que `buscarDestaques`
 * devolve. Este array é o fallback de quando o CMS falha; se a ordem divergir,
 * a home muda de comportamento justamente no momento em que algo já deu errado.
 */
export interface GrupoDestaques {
  mes: string;
  itens: Destaque[];
}

export const destaques: GrupoDestaques[] = [
  {
    mes: 'Maio',
    itens: [
      {
        titulo: 'SIMUNA XVIII – 2025',
        resumo: 'Inscrições abertas para a nova edição do SIMUNA.',
        href: '/noticias/simuna-xviii-2025',
        imagem: imagens.noticias_simuna_xviii_2025,
        alt: 'Arte do SIMUNA XVIII com o tema O futuro é ancestral',
      },
      {
        titulo: 'Mostra de Profissões',
        resumo: 'Confira os horários e as palestras disponíveis.',
        href: '/noticias/mostra-de-profissoes',
        imagem: imagens.noticias_mostra_de_profissoes,
        alt: 'Arte da Mostra de Profissões',
        fundo: '#72c3b8',
      },
    ],
  },
  {
    mes: 'Abril',
    itens: [
      {
        titulo: 'Cobertura UFU 2025',
        resumo: 'Acompanhe todos os detalhes da #MELHORCOBERTURAUFU.',
        href: 'https://nacionalonline.nacionalnet.com.br/VESTIBULARUFU/?cod_system=1&cod_funcao=2&Param1=13620',
        imagem: imagens.noticias_cobertura_ufu_2025,
        alt: 'Arte da campanha Cobertura UFU 2025',
      },
    ],
  },
];

/** Bloco de campanha ativa. No Figma o espaço da mídia está vazio. */
export const campanha = {
  titulo: 'Nome campanha ativa',
  texto:
    'Espaço reservado para a campanha institucional em destaque — matrículas, ' +
    'processo seletivo ou comunicado. O texto e a mídia são trocados pelo ' +
    'colégio direto no painel, sem depender de publicação.',
  chamada: null as { label: string; href: string } | null,
};
