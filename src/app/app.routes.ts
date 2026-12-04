import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home';

/**
 * Configurația de bază a rutelor.
 * TODO (Membru 2): Configurează arhitectura completă de rutare
 * (Home, Postcard, fallback 404, titluri dinamice și tranziții/navigare).
 */
export const routes: Routes = [
  { path: '', component: HomeComponent },
];
