import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { GameGalleryComponent } from '../../components/game-gallery/game-gallery';

/**
 * Home page of the Gamer's Haven app.
 * - Member 1: Hero section design, main visual structure and audio player integration.
 * - Member 2: Interactive gallery (<app-game-gallery />) and routing to Postcard.
 */
@Component({
  selector: 'app-home',
  imports: [RouterLink, GameGalleryComponent],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class HomeComponent {}
