import { Component } from '@angular/core';

/**
 * Footer-ul aplicației Gamer's Haven.
 */
@Component({
  selector: 'app-footer',
  imports: [],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class FooterComponent {
  protected readonly currentYear = new Date().getFullYear();
}
