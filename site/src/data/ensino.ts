/**
 * Os cinco níveis de ensino. As páginas são o mesmo template preenchido com
 * dados diferentes — é o "template reutilizável" previsto no escopo.
 *
 * Pré-Vestibular é o caso à parte: tem os parágrafos, mas não o título
 * "PROJETO ..." nem a galeria. Por isso `projeto` e `galeria` são opcionais.
 *
 * FASE 2: vem da coleção CMS `NiveisEnsino`.
 */
import type { ImageMetadata } from 'astro';

import inf from '~/assets/ensino/educacao-infantil/hero.webp';
import infG1 from '~/assets/ensino/educacao-infantil/g1.webp';
import infG2 from '~/assets/ensino/educacao-infantil/g2.webp';
import infG3 from '~/assets/ensino/educacao-infantil/g3.webp';

import f1 from '~/assets/ensino/fundamental-i/hero.webp';
import f1G1 from '~/assets/ensino/fundamental-i/g1.webp';
import f1G2 from '~/assets/ensino/fundamental-i/g2.webp';
import f1G3 from '~/assets/ensino/fundamental-i/g3.webp';

import f2 from '~/assets/ensino/fundamental-ii/hero.webp';
import f2G1 from '~/assets/ensino/fundamental-ii/g1.webp';
import f2G2 from '~/assets/ensino/fundamental-ii/g2.webp';
import f2G3 from '~/assets/ensino/fundamental-ii/g3.webp';

import em from '~/assets/ensino/ensino-medio/hero.webp';
import emG1 from '~/assets/ensino/ensino-medio/g1.webp';
import emG2 from '~/assets/ensino/ensino-medio/g2.webp';
import emG3 from '~/assets/ensino/ensino-medio/g3.webp';

import pv from '~/assets/ensino/pre-vestibular/hero.webp';

export interface Foto {
  src: ImageMetadata;
  alt: string;
}

export interface Nivel {
  slug: string;
  /** Texto do selo sobre o hero. */
  selo: string;
  /** Título curto usado em menus e listagens. */
  curto: string;
  hero: Foto;
  /** Título da seção de texto, ex.: PROJETO “EU”. Ausente no Pré-Vestibular. */
  projeto?: string;
  paragrafos?: string[];
  /** Duas fotos lado a lado e uma larga embaixo. */
  galeria?: [Foto, Foto, Foto];
  descricao: string;
}

export const niveisEnsino: Nivel[] = [
  {
    slug: 'educacao-infantil',
    selo: 'Educação Infantil',
    curto: 'Educação Infantil',
    hero: { src: inf, alt: 'Crianças pintando juntas em uma mesa da Educação Infantil' },
    projeto: 'Projeto “EU”',
    paragrafos: [
      'O Projeto “EU” na Educação Infantil reforça direitos fundamentais da criança, especialmente o desenvolvimento da identidade, da autonomia e das múltiplas formas de expressão. Inspirado no princípio da UNESCO de “aprender a ser”, valoriza o brincar como eixo essencial da aprendizagem, estimulando capacidades motoras, emocionais e cognitivas de forma integrada.',
      'Suas atividades são pensadas para promover bem-estar, cuidado e experiências significativas, fortalecendo a cidadania desde cedo e construindo as bases do desenvolvimento integral de cada criança.',
    ],
    galeria: [
      { src: infG1, alt: 'Criança pintando um painel de azulejos com tinta azul' },
      { src: infG2, alt: 'Crianças tocando instrumentos de percussão em roda' },
      { src: infG3, alt: 'Aluna concentrada em atividade de artes com a professora' },
    ],
    descricao:
      'Educação Infantil no Colégio Nacional: o Projeto “EU”, o brincar como eixo da aprendizagem e o desenvolvimento da identidade e da autonomia.',
  },
  {
    slug: 'fundamental-i',
    selo: 'Fundamental I - anos iniciais',
    curto: 'Fundamental I',
    hero: { src: f1, alt: 'Alunas dos anos iniciais organizando materiais em uma estante' },
    projeto: 'Projeto “EU EM”',
    paragrafos: [
      'O Projeto “EU EM”, nos anos iniciais do Fundamental, fortalece o sentimento de pertencimento e se alinha aos pilares da UNESCO, especialmente o “aprender a conviver”.',
      'O projeto garante os direitos de aprendizagem em leitura, escrita e matemática, ao mesmo tempo em que amplia o desenvolvimento socioemocional por meio da interação com o ambiente escolar, familiar e social.',
      'Nessa fase, as crianças aprofundam sua curiosidade, criatividade e pensamento crítico, construindo competências essenciais para avançarem com segurança nas próximas etapas da formação.',
    ],
    galeria: [
      { src: f1G1, alt: 'Turma sentada em roda no chão durante atividade em grupo' },
      { src: f1G2, alt: 'Crianças lendo livros ilustrados recostadas em almofadas' },
      { src: f1G3, alt: 'Alunos correndo em atividade esportiva na área externa' },
    ],
    descricao:
      'Fundamental I no Colégio Nacional: o Projeto “EU EM”, os direitos de aprendizagem e o desenvolvimento socioemocional nos anos iniciais.',
  },
  {
    slug: 'fundamental-ii',
    selo: 'Fundamental II - anos finais',
    curto: 'Fundamental II',
    hero: { src: f2, alt: 'Estudantes dos anos finais em atividade na sala de aula' },
    projeto: 'Projeto “EU COM”',
    paragrafos: [
      'O Projeto “EU COM”, no Ensino Fundamental II, integra as diretrizes pedagógicas aos diferentes momentos de desenvolvimento dos estudantes, promovendo acolhimento, convivência e construção de autonomia.',
      'A proposta reconhece as particularidades de cada ciclo, da interdisciplinaridade dos anos iniciais à organização por áreas do conhecimento nos anos finais, e considera as necessidades individuais de alunos e famílias. Ao valorizar as experiências vividas, o projeto estimula a consciência social, o desenvolvimento psicossocial, a linguagem e a ética, fortalecendo a inteligência relacional e a capacidade de tomada de decisão.',
      'Nesse período de transição entre infância e adolescência, o “EU COM” apoia estudantes, professores e famílias, ajudando-os a superar desafios e a avançar com segurança para as novas etapas da formação.',
    ],
    galeria: [
      { src: f2G1, alt: 'Estudantes trabalhando em grupo durante uma aula' },
      { src: f2G2, alt: 'Alunos em atividade prática no laboratório' },
      { src: f2G3, alt: 'Turma reunida em atividade na área externa do colégio' },
    ],
    descricao:
      'Fundamental II no Colégio Nacional: o Projeto “EU COM”, acolhimento, convivência e construção de autonomia nos anos finais.',
  },
  {
    slug: 'ensino-medio',
    selo: 'Ensino Médio',
    curto: 'Ensino Médio',
    hero: { src: em, alt: 'Estudantes do Ensino Médio no ambiente do colégio' },
    projeto: 'Projeto “EU PARA”',
    paragrafos: [
      'O Projeto “EU PARA” consolida os conhecimentos construídos nas etapas anteriores e promove uma formação cidadã crítica, ética e socialmente responsável.',
      'Voltado para o jovem que se prepara para o mundo do trabalho e para o ensino superior, o projeto fortalece a autonomia intelectual e moral, incentivando escolhas conscientes e sentido de propósito.',
    ],
    galeria: [
      { src: emG1, alt: 'Estudantes do Ensino Médio em atividade colaborativa' },
      { src: emG2, alt: 'Alunos durante aula prática' },
      { src: emG3, alt: 'Turma do Ensino Médio reunida no pátio do colégio' },
    ],
    descricao:
      'Ensino Médio no Colégio Nacional: o Projeto “EU PARA”, formação cidadã crítica e preparo para o ensino superior.',
  },
  {
    slug: 'pre-vestibular',
    selo: 'Pré-Vestibular',
    curto: 'Pré-Vestibular',
    hero: {
      src: pv,
      alt: 'Turma e equipe do Pré-Vestibular reunidas em evento do colégio',
    },
    // Sem título de projeto: no Figma o texto vem direto, sem o "PROJETO ...".
    paragrafos: [
      'O Pré-Vestibular do Colégio Nacional prepara estudantes para o ingresso nas principais universidades, ampliando conhecimentos, corrigindo lacunas e desenvolvendo habilidades essenciais para enfrentar vestibulares e o Enem com segurança e estratégia.',
      'Partimos do princípio de que todo aluno já possui saberes importantes. Nosso trabalho é ajudá-lo a articular conteúdo e experiência de vida, estabelecer relações entre as áreas, aplicar conceitos e aprimorar técnicas de estudo e pesquisa.',
    ],
    descricao:
      'Pré-Vestibular do Colégio Nacional: preparação para os principais vestibulares e para o Enem, em Uberlândia.',
  },
];
