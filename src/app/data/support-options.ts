export interface SupportOption {
  readonly name: string;
  readonly text: string;
}

export const supportOptions: readonly SupportOption[] = [
  {
    name: 'Jogue e conte o que achou',
    text: 'Travou, achou um bug ou uma build forte demais? Mande um print e diga o que estava fazendo.',
  },
  {
    name: 'Dê ideias',
    text: 'Uma magia, um chefe, um item ou algo que incomoda na tela. O jogo muda quase todo dia.',
  },
  {
    name: 'Chame os amigos',
    text: 'Mande o site para quem gosta de RPG de ação. Quanto mais gente testando, melhor o jogo fica.',
  },
  {
    name: 'Doe quanto quiser',
    text: 'A doação ajuda a manter os servidores do modo online. Chame no Discord para combinar.',
  },
];
