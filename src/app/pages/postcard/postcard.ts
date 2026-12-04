import { Component } from '@angular/core';

/**
 * Pagina Postcard ("Vedere / Scrisoare digitală").
 * Responsabil: Membru 3
 * - Formular interactiv cu Nume, Prenume, Mesaj.
 * - Stări și validări dinamice (dezactivarea butonului "Trimitere" până la completarea corectă).
 * - Oprirea automată a muzicii de fundal (prin AudioService.stop()) la accesarea paginii.
 */
@Component({
  selector: 'app-postcard',
  imports: [],
  templateUrl: './postcard.html',
  styleUrl: './postcard.css',
})
export class PostcardComponent {}
