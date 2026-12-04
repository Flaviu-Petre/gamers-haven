import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

/**
 * Pagina Postcard ("Vedere / Scrisoare digitală").
 *
 * Responsabil: Membru 3
 * - Formular interactiv cu Nume, Prenume, Mesaj.
 * - Stări și validări dinamice (dezactivarea butonului "Trimitere" până la completarea corectă).
 * - Oprirea automată a muzicii de fundal (prin AudioService.stop()) la accesarea paginii.
 *
 * Integrare cu rutarea (Membru 2):
 * - Primește automat query param-ul `?game=<Titlu>` prin `withComponentInputBinding()`.
 */
@Component({
  selector: 'app-postcard',
  imports: [RouterLink],
  templateUrl: './postcard.html',
  styleUrl: './postcard.css',
})
export class PostcardComponent {
  /** Titlul jocului pre-selectat din galerie via /postcard?game=... (Membru 2 -> Membru 3) */
  readonly game = input<string | undefined>(undefined);
}
