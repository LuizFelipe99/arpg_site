import { Routes } from '@angular/router';
import { HomePage } from './pages/home/home.page';

export const routes: Routes = [
  {
    path: '',
    component: HomePage,
    title: 'ARPG Base: RPG de ação grátis para Windows e Android',
    data: {
      description:
        'O coração do mundo rachou e cada pedaço virou um monstro. Nove especializações, cinco atos e saque até o fim. Baixe grátis e jogue offline.',
    },
  },
  {
    path: 'historia',
    loadComponent: () => import('./pages/story/story.page').then((module) => module.StoryPage),
    title: 'A história de ARPG Base',
    data: {
      description:
        'A Forja Primeva rachou, e o calor de Valdren virou monstro. Conheça o mundo e os Despertos.',
    },
  },
  {
    path: 'o-jogo',
    loadComponent: () =>
      import('./pages/features/features.page').then((module) => module.FeaturesPage),
    title: 'O que tem em ARPG Base',
    data: {
      description:
        'Magias que mudam de forma, itens, forja, conjuntos, Fendas sem fim e dez chefes com mecânicas próprias.',
    },
  },
  {
    path: 'novidades',
    loadComponent: () =>
      import('./pages/updates/updates.page').then((module) => module.UpdatesPage),
    title: 'Novidades de ARPG Base',
    data: { description: 'O que entrou em cada atualização de ARPG Base.' },
  },
  {
    path: 'baixar',
    loadComponent: () =>
      import('./pages/download/download.page').then((module) => module.DownloadPage),
    title: 'Baixar ARPG Base para Windows e Android',
    data: { description: 'Baixe ARPG Base grátis para Windows ou Android e jogue offline.' },
  },
  {
    path: 'apoiar',
    loadComponent: () =>
      import('./pages/support/support.page').then((module) => module.SupportPage),
    title: 'Apoie o ARPG Base',
    data: { description: 'Ajude o ARPG Base testando, dando ideias, divulgando ou doando.' },
  },
  {
    path: '404',
    loadComponent: () =>
      import('./pages/not-found/not-found.page').then((module) => module.NotFoundPage),
    title: 'Página não encontrada',
  },
  { path: '**', redirectTo: '404' },
];
