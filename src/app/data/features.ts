export interface FeatureShowcase {
  readonly title: string;
  readonly text: string;
  readonly image: string;
  readonly imageDescription: string;
}

export interface NamedDetail {
  readonly name: string;
  readonly text: string;
}

export interface ItemRarity {
  readonly name: string;
  readonly color: string;
}

export const featureShowcases: readonly FeatureShowcase[] = [
  {
    title: 'Magias que mudam de forma',
    text: 'Cada magia tem a própria árvore de aprimoramento, e dá para combinar até dois caminhos. A mesma Bola de Fogo pode explodir em fragmentos, ricochetear entre os inimigos, deixar o chão em chamas ou sair em leque.',
    image: 'window-skills',
    imageDescription: 'Janela do personagem com atributos, status e a árvore de magias',
  },
  {
    title: 'Saque que vale a pena olhar',
    text: 'São cinco raridades e bônus em tiers de T1 a T5. Os chefes soltam itens únicos que caem sem identificar, e onze conjuntos ganham força com 2, 4 e 6 peças. Com 6, a magia da build muda.',
    image: 'window-inventory',
    imageDescription: 'Janela do inventário com equipamentos e mochila',
  },
  {
    title: 'Uma bancada que respeita o seu item',
    text: 'Junte três peças do mesmo tipo em uma melhor. Use essências para sortear, travar ou trocar um bônus de cada vez, abra encaixes e engaste gemas. A janela mostra o que pode mudar antes de você confirmar.',
    image: 'window-forge',
    imageDescription: 'Janela da Bancada de Forja',
  },
  {
    title: 'Um mundo para abrir a pé',
    text: 'São vinte mapas de caça. Ache a saída, toque na pedra de caminho e siga. Depois do último chefe, o mundo se repete em Pesadelo e Inferno, com monstros mais fortes e itens melhores.',
    image: 'window-map',
    imageDescription: 'Mapa do mundo com as áreas do primeiro ato',
  },
];

export const itemRarities: readonly ItemRarity[] = [
  { name: 'Comum', color: '#c9c9d1' },
  { name: 'Mágico', color: '#5b9dff' },
  { name: 'Raro', color: '#ffd54a' },
  { name: 'Lendário', color: '#ff7a2f' },
  { name: 'Profano', color: '#ff4a5b' },
];

export const mapMechanics: readonly NamedDetail[] = [
  {
    name: 'Strongbox',
    text: 'Um armário de ferro com raridade própria. Abra e aguente as ondas de guardas para ficar com o tesouro.',
  },
  { name: 'Altar', text: 'Um bônus e um risco, os dois por 60 segundos. Você decide se aceita.' },
  {
    name: 'Mini-chefe',
    text: 'O monstro mais forte do mapa, com seis vezes a vida e um golpe que avisa antes de cair.',
  },
  {
    name: 'Monstro do tesouro',
    text: 'Não ataca, só foge. Você tem 20 segundos para derrubar tudo o que ele engoliu. Aparece a partir do Pesadelo.',
  },
];

export const riftBosses: readonly NamedDetail[] = [
  {
    name: 'Gorrak, o Abalo da Terra',
    text: 'Salta, racha o chão e paralisa. Esconda-se atrás das rochas que ele mesmo derruba.',
  },
  {
    name: 'Vexara, a Tecelã do Vazio',
    text: 'Some e volta com três cópias. Só a verdadeira faz sombra no chão.',
  },
  {
    name: 'Morvhal, o Arauto da Peste',
    text: 'Uma nuvem venenosa persegue você enquanto os esporos crescem nos cantos.',
  },
  {
    name: "Kael'thar, o Relojoeiro Partido",
    text: 'Marca onde você está e, quatro segundos depois, traz você de volta para lá.',
  },
  {
    name: 'Nyxhar, o Coração da Fenda',
    text: 'Junta as mecânicas dos quatro. Só aparece para quem reuniu os quatro Selos.',
  },
];

export const smallerFeatures: readonly NamedDetail[] = [
  {
    name: 'Paragon',
    text: 'Depois do nível 100, uma constelação de pontos que fortalece as mecânicas de mapa.',
  },
  {
    name: 'Bolsinho',
    text: 'O companheiro que recolhe ouro, essências e gemas enquanto você luta.',
  },
  { name: 'Contratos da semana', text: 'Três objetivos por semana, com recompensas na Caçadora.' },
  {
    name: 'Aparências',
    text: 'Dezesseis visuais, onze auras e onze títulos. Nada disso custa dinheiro.',
  },
  {
    name: 'Bestiário',
    text: 'A história e as fraquezas de 32 monstros, liberadas conforme você os derrota.',
  },
  {
    name: 'Conforto visual',
    text: 'Câmera que não treme, sem clarões por padrão e um controle de brilho das magias.',
  },
  { name: 'Dois idiomas', text: 'O jogo inteiro em português ou em inglês.' },
  { name: 'Celular', text: 'O mesmo jogo no Android, com controles de toque.' },
];
