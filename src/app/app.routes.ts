import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home';

/**
 * Arhitectura de rutare a aplicației Gamer's Haven (Membru 2).
 *
 * - ''          -> Pagina principală cu Hero, Audio Player și Galeria Interactivă
 * - 'home'      -> Redirect curat către ''
 * - 'postcard'  -> Pagina Postcard (încărcată lazy); acceptă query param ?game=...
 *                  și expune metadata `pauseAudio: true` pentru integrarea Membrului 3
 * - 'game/:id'  -> Pagina individuală a unui joc (încărcată lazy, date din catalogul local)
 * - '**'        -> Pagină dedicată 404 (NotFound) cu navigare rapidă înapoi
 */
export const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
    title: "Gamer's Haven — Indie & Action Game Showcase",
    data: { routeKey: 'home', pauseAudio: false },
  },
  {
    path: 'home',
    redirectTo: '',
    pathMatch: 'full',
  },
  {
    path: 'postcard',
    loadComponent: () =>
      import('./pages/postcard/postcard').then((m) => m.PostcardComponent),
    title: "Gamer's Haven — Trimite un Postcard",
    data: { routeKey: 'postcard', pauseAudio: true },
  },
  {
    path: 'game/:id',
    loadComponent: () =>
      import('./pages/game-detail/game-detail').then((m) => m.GameDetailComponent),
    title: "Gamer's Haven — Detalii joc",
    data: { routeKey: 'game-detail', pauseAudio: false },
  },
  {
    path: '**',
    loadComponent: () =>
      import('./pages/not-found/not-found').then((m) => m.NotFoundComponent),
    title: "Gamer's Haven — Pagină negăsită (404)",
    data: { routeKey: 'not-found', pauseAudio: false },
  },
];
