/**
 * As três frentes da página Projetos.
 *
 * Vivem aqui, e não mais dentro de `projetos.astro`, para servirem de reserva
 * quando a coleção `Projetos` do CMS estiver indisponível. O conteúdo de
 * verdade vem do painel — é lá que o colégio troca as artes e os textos.
 *
 * No Figma os três cards repetem a mesma ilustração: era placeholder, e essa é
 * justamente a primeira coisa que o colégio precisa substituir.
 */
import { imagens, type ImagemWix } from '~/data/imagens';

export interface FrenteFixa {
  titulo: string;
  texto: string;
  imagem?: ImagemWix | string;
  alt: string;
}

export const frentes: FrenteFixa[] = [
  {
    titulo: 'Naçalê',
    texto:
      'A literatura juvenil é valorizada como forma de arte que desperta autoconhecimento, ' +
      'imaginação, sensibilidade estética, reflexão e autoconsciência, ampliando repertórios ' +
      'e fortalecendo a formação sensível e crítica dos estudantes.',
    imagem: imagens.projetos_ilustracao_projeto,
    alt: '',
  },
  {
    titulo: 'Inglês',
    texto:
      'A aprendizagem do inglês no Colégio Nacional segue uma abordagem antropológica que ' +
      'valoriza o sujeito em seu contexto social, cultural e linguístico. O programa amplia ' +
      'horizontes culturais, promove consciência intercultural e fortalece a identidade dos ' +
      'estudantes, estimulando a criticidade e a inserção social.',
    imagem: imagens.projetos_ilustracao_projeto,
    alt: '',
  },
  {
    titulo: 'Socioemocional',
    texto:
      'O Programa Socioemocional do Colégio Nacional integra o acolhimento ao dia a dia ' +
      'escolar, desenvolvendo competências essenciais como convivência, autonomia e gestão ' +
      'das emoções. Um olhar atento que fortalece a saúde mental, estimula a colaboração e ' +
      'prepara cada estudante para os desafios do futuro com equilíbrio e confiança.',
    imagem: imagens.projetos_ilustracao_projeto,
    alt: '',
  },
];
