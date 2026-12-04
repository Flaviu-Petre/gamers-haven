import { Component, computed, signal } from '@angular/core';
import { GAMES_CATALOG } from '../../data/games.data';
import { GameGenre } from '../../models/game.model';
import { GameCardComponent } from '../game-card/game-card';

type GenreFilter = 'Toate' | GameGenre;

/**
 * Galeria Interactivă de Jocuri (Membru 2).
 *
 * - Afișează cardurile într-un grid responsiv (3 coloane desktop, 2 tabletă, 1 mobil).
 * - Oferă filtrare rapidă după gen și un comutator global Copertă / Gameplay.
 * - Fiecare card schimbă sursa imaginii la hover (copertă -> captură de gameplay).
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
    'Toate',
    'Action',
    'RPG',
    'Sci-Fi',
    'Indie',
    'Racing',
  ];

  protected readonly selectedGenre = signal<GenreFilter>('Toate');
  protected readonly previewAllGameplay = signal<boolean>(false);

  protected readonly filteredGames = computed(() => {
    const genre = this.selectedGenre();
    if (genre === 'Toate') {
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
