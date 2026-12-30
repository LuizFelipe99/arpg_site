export interface GameUpdate {
  readonly isoDate: string;
  readonly date: string;
  readonly title: string;
  readonly changes: readonly string[];
}

export const gameUpdates: readonly GameUpdate[] = [
  {
    isoDate: '2026-12-30',
    date: '30 de dezembro',
    title: 'O jogo de cara nova',
    changes: [
      'Todas as janelas, botões e barras no visual sombrio, com pedra, ferro, ouro e osso.',
      'Tela de entrada com o card no centro e o elmo por cima.',
      'Inventário maior, que mostra mais linhas da mochila de uma vez.',
      'Launcher novo, com o portal em brasa.',
      'Janelas maiores e mais fáceis de ler, e Mercado ampliado.',
      'Ponteiros do mouse para escolher em Cosméticos, com efeito ao clicar.',
    ],
  },
  {
    isoDate: '2026-12-29',
    date: '29 de dezembro',
    title: 'Resistências, tiers e um launcher novo',
    changes: [
      'O herói ganhou resistência a Fogo, Gelo, Raio, Morte e Veneno, com teto de 75%. Cada monstro e chefe agora bate com um elemento.',
      'Sete gemas defensivas novas para engastar.',
      'Os bônus dos itens têm tiers de T1 a T5, limitados pelo nível do item.',
      'Bases de equipamento com um bônus fixo voltado para cada família de classe.',
      'O launcher tem visual novo e baixa só o que mudou, em vez do jogo inteiro.',
    ],
  },
  {
    isoDate: '2026-12-28',
    date: '28 de dezembro',
    title: 'ARPG Base no celular',
    changes: [
      'Primeira versão para Android, com controles de toque.',
      'O Necromante invoca também arqueiros e magos esqueletos, com contador na tela e o Pacto Eterno, que mantém as invocações de pé.',
      'Itens únicos caem sem identificar: você descobre os bônus na mochila.',
      'Escolha entre atacar e andar com o botão esquerdo.',
    ],
  },
  {
    isoDate: '2026-12-27',
    date: '27 de dezembro',
    title: 'Arte em alta resolução e conjuntos de itens',
    changes: [
      'Cenários, monstros, itens e heróis redesenhados em alta resolução.',
      'Heróis em 8 direções, com arma e escudo presos à mão.',
      'As nove especializações foram reequilibradas.',
      'Nove aparências novas, três por classe.',
      'Onze conjuntos de itens, com bônus em 2, 4 e 6 peças.',
      'Bancada de forja refeita, com tudo em uma janela só.',
      'O jogo inteiro em português e em inglês.',
    ],
  },
  {
    isoDate: '2026-12-26',
    date: '26 de dezembro',
    title: 'A história entra no jogo',
    changes: [
      'Cada especialização ganhou um estilo de combate próprio.',
      'Diário com missões opcionais nos cinco atos e falas dos chefes.',
      'Bestiário com a história e as fraquezas de 32 monstros.',
      'Auras, títulos e roupas para o Bolsinho, o companheiro que recolhe ouro e materiais.',
      'Clima nos mapas: folhas, neve, cinzas e vaga-lumes.',
    ],
  },
  {
    isoDate: '2026-12-22',
    date: '22 de dezembro',
    title: 'Ato 5, contratos e o chefe final das Fendas',
    changes: [
      'O ato do Eclipse: uma cidade, quatro mapas de caça e Umbrael.',
      'Contratos da semana, com recompensas na Caçadora.',
      'Tormento dos chefes da Fenda e Nyxhar, o chefe final.',
      'Itens focados em builds e equipamento que progride por nível.',
    ],
  },
  {
    isoDate: '2026-12-20',
    date: '20 de dezembro',
    title: 'Chefes da Fenda',
    changes: [
      "Gorrak, Vexara, Morvhal e Kael'thar, cada um com mecânicas próprias.",
      'Um quarto mapa de caça em cada ato, antes do covil do chefe.',
    ],
  },
  {
    isoDate: '2026-12-18',
    date: '18 de dezembro',
    title: 'Fendas e Paragon',
    changes: [
      'Fendas: um desafio sem nível máximo depois da campanha.',
      'Paragon: progressão que continua depois do nível 100.',
      'Strongbox: um armário de ferro que solta ondas de monstros quando você abre.',
    ],
  },
];
