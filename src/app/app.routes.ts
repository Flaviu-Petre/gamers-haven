import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home';

/**
 * Routing architecture of the Gamer's Haven app.
 *
 * - ''          -> Main page with the Hero, Audio Player and the interactive gallery
 * - 'home'      -> Clean redirect to ''
 * - 'postcard'  -> Postcard page (lazy loaded); accepts the ?game=... query param
 *                  and exposes `pauseAudio: true` metadata for Member 3's integration
 * - 'game/:id'  -> Individual game page (lazy loaded, data from the local catalog)
 * - '**'        -> Dedicated 404 page (NotFound) with quick navigation back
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
    title: "Gamer's Haven — Send a Postcard",
    data: { routeKey: 'postcard', pauseAudio: true },
  },
  {
    path: 'game/:id',
    loadComponent: () =>
      import('./pages/game-detail/game-detail').then((m) => m.GameDetailComponent),
    title: "Gamer's Haven — Game details",
    data: { routeKey: 'game-detail', pauseAudio: false },
  },
  {
    path: '**',
    loadComponent: () =>
      import('./pages/not-found/not-found').then((m) => m.NotFoundComponent),
    title: "Gamer's Haven — Page not found (404)",
    data: { routeKey: 'not-found', pauseAudio: false },
  },
];
