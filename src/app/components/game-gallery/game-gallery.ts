import { Component, computed, signal } from '@angular/core';
import { GAMES_CATALOG } from '../../data/games.data';
import { GameGenre } from '../../models/game.model';
import { GameCardComponent } from '../game-card/game-card';

type GenreFilter = 'All' | GameGenre;

/**
 * Interactive game gallery.
 * - Shows the cards in a responsive grid (3 columns desktop, 2 tablet, 1 mobile).
 * - Offers quick filtering by genre and a global Cover / Gameplay toggle.
 * - Each card swaps its image source on hover (cover -> gameplay screenshot).
 */
@Component({
  selector: 'app-game-gallery',
  imports: [GameCardComponent],
  templateUrl: './game-gallery.html',
  styleUrl: './game-gallery.css',
})
export class GameGalleryComponent {
  protected readonly allGames = GAMES_CATALOG;
  protected readonly genres: GenreFilter[] = [
    'All',
    'Action',
    'RPG',
    'Sci-Fi',
    'Indie',
    'Racing',
  ];

  protected readonly selectedGenre = signal<GenreFilter>('All');
  protected readonly previewAllGameplay = signal<boolean>(false);

  protected readonly filteredGames = computed(() => {
    const genre = this.selectedGenre();
    if (genre === 'All') {
      return this.allGames;
    }
    return this.allGames.filter((game) => game.genre === genre);
  });

  protected selectGenre(genre: GenreFilter): void {
    this.selectedGenre.set(genre);
  }

  protected toggleAllGameplay(): void {
    this.previewAllGameplay.update((active) => !active);
  }
}
