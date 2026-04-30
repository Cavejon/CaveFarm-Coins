/*
  ==========================================
  🛤️ Rotas — Configuração de Navegação
  ==========================================

  📚 CONCEITO: Rotas no Angular

  Uma ROTA é a relação entre uma URL e um componente.
  Quando o usuário acessa "/mercado", o Angular mostra o componente Market.

  O Angular é uma SPA (Single Page Application):
  - O navegador carrega UMA ÚNICA página (index.html)
  - As "trocas de página" são feitas via JavaScript, sem recarregar
  - O <router-outlet> no app.html é onde o conteúdo da rota aparece

  📚 CONCEITO: Lazy Loading

  Podemos carregar componentes de duas formas:

  1. EAGER (ansioso): import { Home } from './home' → carrega TUDO de uma vez
  2. LAZY (preguiçoso): loadComponent: () => import('./home') → carrega SÓ quando acessar

  Lazy Loading é melhor porque:
  - O app abre mais rápido (carrega menos código no início)
  - O usuário só baixa o código das páginas que visitar
  - Para projetos grandes, a diferença é ENORME
*/

import { Routes } from '@angular/router';

export const routes: Routes = [
  /*
    Cada objeto define uma rota:
    - path: a URL (sem a barra inicial)
    - loadComponent: função que importa o componente (Lazy Loading!)
    - title: título da aba do navegador
  */

  {
    path: '',
    loadComponent: () =>
      import('./features/home/home.component').then((m) => m.HomeComponent),
    title: 'CaveFarm — Início',
    /*
      📚 O que acontece aqui:

      1. path: '' → Rota raiz (quando acessar localhost:4200/)
      2. loadComponent → Lazy Loading:
         - import('./features/home/home.component') → importa o ARQUIVO
         - .then((m) => m.HomeComponent) → pega a classe HomeComponent exportada do arquivo
      3. title → Define o <title> da aba do navegador automaticamente
    */
  },

  // {
  //   path: 'mercado',
  //   loadComponent: () =>
  //     import('./features/market/market.component').then((m) => m.MarketComponent),
  //   title: 'CaveFarm — Mercado',
  // },

  // {
  //   path: 'favoritos',
  //   loadComponent: () =>
  //     import('./features/favorites/favorites.component').then((m) => m.FavoritesComponent),
  //   title: 'CaveFarm — Favoritos',
  // },

  /*
    📚 Rota curinga (**) — Redireciona rotas inválidas

    Se o usuário digitar qualquer URL que não existe (ex: /xyz),
    redireciona para a home. O ** pega QUALQUER caminho.

    ⚠️ IMPORTANTE: a rota ** DEVE ser a ÚLTIMA!
    O Angular verifica as rotas de cima para baixo.
    Se colocar ** primeiro, todas as rotas cairiam nela.
  */
  {
    path: '**',
    redirectTo: '',
  },
];
