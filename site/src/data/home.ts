/**
 * Conteúdo da home.
 *
 * FASE 0: estático. FASE 2: `niveis` vem da coleção `NiveisEnsino`,
 * `destaques` do app Wix Blog e `campanha` da coleção `BannersHome`.
 */

import type { ImageMetadata } from 'astro';

import educacaoInfantil from '~/assets/niveis/educacao-infantil.webp';
import fundamentalI from '~/assets/niveis/fundamental-i.webp';
import fundamentalII from '~/assets/niveis/fundamental-ii.webp';
import ensinoMedio from '~/assets/niveis/ensino-medio.webp';
import preVestibular from '~/assets/niveis/pre-vestibular.webp';

import coberturaUfu from '~/assets/noticias/cobertura-ufu-2025.webp';
import mostraProfissoes from '~/assets/noticias/mostra-de-profissoes.webp';
import simuna from '~/assets/noticias/simuna-xviii-2025.webp';

export interface Nivel {
  /** Quebrado em linhas para preservar a composição do título no Figma. */
  titulo: string[];
  href: string;
  imagem: ImageMetadata;
  /** Descreve a foto para quem usa leitor de tela. */
  alt: string;
}

export const niveis: Nivel[] = [
  {
    titulo: ['Educação', 'Infantil'],
    href: '/ensino/educacao-infantil',
    imagem: educacaoInfantil,
    alt: 'Criança brincando com um guarda-chuva colorido no pátio do colégio',
  },
  {
    titulo: ['Fundamental I', 'Anos iniciais'],
    href: '/ensino/fundamental-i',
    imagem: fundamentalI,
    alt: 'Aluno sorrindo durante uma atividade em sala',
  },
  {
    titulo: ['Fundamental II', 'Anos finais'],
    href: '/ensino/fundamental-ii',
    imagem: fundamentalII,
    alt: 'Duas alunas trabalhando juntas em um notebook',
  },
  {
    titulo: ['Ensino', 'Médio'],
    href: '/ensino/ensino-medio',
    imagem: ensinoMedio,
    alt: 'Estudantes do Ensino Médio em atividade no colégio',
  },
  {
    titulo: ['Pré', 'Vestibular'],
    href: '/ensino/pre-vestibular',
    imagem: preVestibular,
    alt: 'Turma do Pré-Vestibular em aula',
  },
];

export interface Destaque {
  titulo: string;
  resumo: string;
  href: string;
  imagem: ImageMetadata;
  alt: string;
  /** Cor atrás da arte quando o PNG tem fundo transparente. */
  fundo?: string;
}

/** Os destaques são agrupados por mês — a ordem cronológica é a informação. */
export interface GrupoDestaques {
  mes: string;
  itens: Destaque[];
}

export const destaques: GrupoDestaques[] = [
  {
    mes: 'Abril',
    itens: [
      {
        titulo: 'Cobertura UFU 2025',
        resumo: 'Acompanhe todos os detalhes da #MELHORCOBERTURAUFU.',
        href: 'https://nacionalonline.nacionalnet.com.br/VESTIBULARUFU/?cod_system=1&cod_funcao=2&Param1=13620',
        imagem: coberturaUfu,
        alt: 'Arte da campanha Cobertura UFU 2025',
      },
    ],
  },
  {
    mes: 'Maio',
    itens: [
      {
        titulo: 'Mostra de Profissões',
        resumo: 'Confira os horários e as palestras disponíveis.',
        href: '/noticias/mostra-de-profissoes',
        imagem: mostraProfissoes,
        alt: 'Arte da Mostra de Profissões',
        fundo: '#72c3b8',
      },
      {
        titulo: 'SIMUNA XVIII – 2025',
        resumo: 'Inscrições abertas para a nova edição do SIMUNA.',
        href: '/noticias/simuna-xviii-2025',
        imagem: simuna,
        alt: 'Arte do SIMUNA XVIII com o tema O futuro é ancestral',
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
