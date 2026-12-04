import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { GameGalleryComponent } from '../../components/game-gallery/game-gallery';

/**
 * Pagina de pornire (Home) a aplicației Gamer's Haven.
 * - Membru 1: Designul secțiunii hero, structura vizuală principală și integrarea player-ului audio.
 * - Membru 2: Galeria interactivă (<app-game-gallery />) și rutarea către Postcard.
 */
@Component({
  selector: 'app-home',
  imports: [RouterLink, GameGalleryComponent],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class HomeComponent {}
