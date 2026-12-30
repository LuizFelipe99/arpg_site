export interface Specialization {
  readonly id: string;
  readonly name: string;
  readonly portrait: string;
  readonly summary: string;
  readonly styleName: string;
  readonly styleDescription: string;
  readonly signatureSkills: readonly string[];
}

export interface HeroOrder {
  readonly name: string;
  readonly specializations: readonly Specialization[];
}

export const heroOrders: readonly HeroOrder[] = [
  {
    name: 'Mago',
    specializations: [
      {
        id: 'elementalista',
        name: 'Elementalista',
        portrait: 'archmage',
        summary: 'Fogo, gelo e raio, sempre de longe e sempre alternando.',
        styleName: 'Convergência',
        styleDescription:
          'Trocar de elemento acumula até 3 cargas de dano. Repetir o mesmo zera tudo.',
        signatureSkills: ['Chuva de Meteoros', 'Nevasca', 'Sol Moribundo'],
      },
      {
        id: 'ceifador',
        name: 'Ceifador',
        portrait: 'mage_void',
        summary: 'Um mago que entra no meio da briga, amaldiçoa e colhe.',
        styleName: 'Almas',
        styleDescription:
          'De perto, causa mais dano e se cura. Cada abate guarda uma alma que fortalece você.',
        signatureSkills: ['Colheita', 'Chuva de Almas', 'Abismo'],
      },
      {
        id: 'necromante',
        name: 'Necromante',
        portrait: 'mage_druid',
        summary: 'Ergue esqueletos para lutar e apanhar no lugar dele.',
        styleName: 'Legião',
        styleDescription: 'Cada esqueleto de pé reduz o dano que você recebe.',
        signatureSkills: ['Erguer Esqueletos', 'Explosão Pútrida', 'Chuva Tóxica'],
      },
    ],
  },
  {
    name: 'Guerreiro',
    specializations: [
      {
        id: 'viking',
        name: 'Viking',
        portrait: 'viking_raider',
        summary: 'Salta para o meio dos inimigos e só melhora a partir daí.',
        styleName: 'Cercado',
        styleDescription: 'Cada inimigo colado em você dá mais dano e mais resistência, até 8.',
        signatureSkills: ['Salto Esmagador', 'Redemoinho de Machados', 'Ragnarök'],
      },
      {
        id: 'guardiao',
        name: 'Guardião',
        portrait: 'warrior_sun',
        summary: 'Chama todo mundo para o escudo e devolve de uma vez.',
        styleName: 'Castigo',
        styleDescription: 'Os golpes que você recebe ou bloqueia carregam a Retaliação.',
        signatureSkills: ['Escudo Arremessado', 'Muralha de Escudos', 'Retaliação'],
      },
      {
        id: 'duelista',
        name: 'Duelista',
        portrait: 'warrior_ronin',
        summary: 'Um rival por vez, sem dar descanso.',
        styleName: 'Ritmo',
        styleDescription:
          'Bater sem parar no mesmo alvo aumenta o dano. Aparar garante um crítico.',
        signatureSkills: ['Golpe Cintilante', 'Dança das Lâminas', 'Mil Cortes'],
      },
    ],
  },
  {
    name: 'Arqueiro',
    specializations: [
      {
        id: 'saraivada',
        name: 'Saraivada',
        portrait: 'archer_elf',
        summary: 'Cobre o céu de flechas e limpa o mapa.',
        styleName: 'Cadência',
        styleDescription: 'Quanto mais inimigos acerta, mais rápido dispara.',
        signatureSkills: ['Tiro Múltiplo', 'Chuva de Flechas', 'Tempestade de Aço'],
      },
      {
        id: 'peconha',
        name: 'Peçonha',
        portrait: 'archer_nomad',
        summary: 'Bate, corre e deixa o veneno terminar o serviço.',
        styleName: 'Embalo',
        styleDescription: 'Enquanto você não para, fica mais rápido e o veneno mais forte.',
        signatureSkills: ['Flecha Envenenada', 'Veneno Saltitante', 'Toxina Letal'],
      },
      {
        id: 'atirador',
        name: 'Atirador de Elite',
        portrait: 'archer_raven',
        summary: 'Para, mira e resolve com uma flecha só.',
        styleName: 'Mira',
        styleDescription: 'Ficar parado enche a Mira. Um tiro poderoso gasta tudo de uma vez.',
        signatureSkills: ['Tiro Preciso', 'Flecha Perfurante', 'Disparo Final'],
      },
    ],
  },
];
