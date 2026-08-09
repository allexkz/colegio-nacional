/**
 * Página Nossas Unidades. FASE 2: vem da coleção CMS `Unidades`.
 * A ordem segue o Figma: Uirapuru e Ibiporã, México e Rondon, e o
 * Pré-Vest ocupando a largura toda.
 */
import { imagens, type ImagemWix } from '~/data/imagens';

export interface UnidadeCard {
  nome: string;
  segmento: string;
  /** Objeto fixo daqui, ou o `wix:image://` que o campo IMAGE do CMS devolve. */
  imagem: ImagemWix | string;
  alt: string;
  /** O último card ocupa a linha inteira, como no Figma. */
  largo?: boolean;
}

const infantilFund1 = 'Educação Infantil e Fundamental I – anos iniciais';
const fund2Medio = 'Ensino Fundamental II – anos finais e Ensino Médio';

export const unidadesCards: UnidadeCard[] = [
  {
    nome: 'Unidade Uirapuru',
    segmento: infantilFund1,
    imagem: imagens.unidades_uirapuru,
    alt: 'Fachada da Unidade Uirapuru, com entrada vermelha e árvores na calçada',
  },
  {
    nome: 'Unidade Ibiporã',
    segmento: infantilFund1,
    imagem: imagens.unidades_ibipora,
    alt: 'Vista aérea da Unidade Ibiporã, cercada por área verde',
  },
  {
    nome: 'Unidade México',
    segmento: fund2Medio,
    imagem: imagens.unidades_mexico,
    alt: 'Fachada da Unidade México, com estrutura vermelha e árvore em frente',
  },
  {
    nome: 'Unidade Rondon',
    segmento: fund2Medio,
    imagem: imagens.unidades_rondon,
    alt: 'Entrada da Unidade Rondon, com palmeiras ao redor',
  },
  {
    nome: 'Unidade Pré-Vest',
    segmento: 'Pré-vestibular',
    imagem: imagens.unidades_pre_vest,
    alt: 'Fachada da Unidade Pré-Vest, em prédio vermelho e branco',
    largo: true,
  },
];
