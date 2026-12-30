export interface Act {
  readonly number: number;
  readonly name: string;
  readonly town: string;
  readonly summary: string;
  readonly huntingGrounds: readonly string[];
  readonly bossName: string;
  readonly bossTitle: string;
  readonly bossQuote: string;
  readonly mapCenter: number;
  readonly color: string;
}

export const acts: readonly Act[] = [
  {
    number: 1,
    name: 'Brasa',
    town: 'Vila do Carvalho',
    summary:
      'A primeira vila a sentir a Ruptura. Orcs saqueadores roubam toda brasa que encontram, e embaixo do bosque os mortos levantaram armados.',
    huntingGrounds: [
      'Bosque Sombrio',
      'Catacumbas Esquecidas',
      'Fenda das Brasas',
      'Minas da Pedra Rubra',
    ],
    bossName: 'Ignaroth',
    bossTitle: 'o Devorador de Brasas',
    bossQuote: 'Fogo… você tem fogo dentro de você. Dê para mim.',
    mapCenter: 0.115,
    color: '#ff9a4d',
  },
  {
    number: 2,
    name: 'Maré',
    town: 'Porto Cinzento',
    summary:
      'O porto vivia do mar morno. Agora a água é fria por cima e quente demais no fundo, e os marinheiros afogados voltaram à praia.',
    huntingGrounds: [
      'Praia dos Naufrágios',
      'Pântano Submerso',
      'Templo Afogado',
      'Gruta das Marés',
    ],
    bossName: 'Morvanna',
    bossTitle: 'a Mãe das Marés',
    bossQuote: 'Venha para o fundo, criança. Lá em cima tudo vai queimar.',
    mapCenter: 0.33,
    color: '#5fd0cf',
  },
  {
    number: 3,
    name: 'Inverno',
    town: 'Refúgio da Geada',
    summary:
      'O último abrigo antes da tundra. A rainha sentiu a brasa chegar e congelou o trono, a cidadela e a si mesma.',
    huntingGrounds: ['Tundra Uivante', 'Lago Congelado', 'Cidadela de Gelo', 'Cavernas de Cristal'],
    bossName: 'Eiravel',
    bossTitle: 'a Rainha do Inverno',
    bossQuote: 'Vá embora. Não consigo segurar por muito tempo.',
    mapCenter: 0.53,
    color: '#a9d4ff',
  },
  {
    number: 4,
    name: 'Forja',
    town: 'Bastião das Brasas',
    summary:
      'Construído pelos ferreiros que tentaram consertar o coração do mundo. A oficina deles foi engolida pelo próprio fogo que trabalhavam.',
    huntingGrounds: [
      'Campos de Cinza',
      'Rio de Lava',
      'Forja Submersa em Magma',
      'Caldeira de Obsidiana',
    ],
    bossName: 'Vulkhar',
    bossTitle: 'o Coração da Forja',
    bossQuote: 'Tum. Tum. TUM.',
    mapCenter: 0.68,
    color: '#ff6b3d',
  },
  {
    number: 5,
    name: 'Eclipse',
    town: 'Santuário da Última Luz',
    summary:
      'A leste, onde a chama acabou de vez, só uma vila resiste em volta de lamparinas que ninguém deixa apagar. Lá fora, as sombras andam sozinhas.',
    huntingGrounds: [
      'Bosque sem Aurora',
      'Necrópole do Eclipse',
      'Abismo Violeta',
      'Catedral sem Sol',
    ],
    bossName: 'Umbrael',
    bossTitle: 'o Eclipse Eterno',
    bossQuote: 'Você apagou todos eles por mim. Só falta a sua.',
    mapCenter: 0.885,
    color: '#c08bff',
  },
];
