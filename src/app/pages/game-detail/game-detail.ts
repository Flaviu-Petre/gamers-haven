import { Component, computed, effect, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Title } from '@angular/platform-browser';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { GAMES_CATALOG } from '../../data/games.data';

/**
 * Pagina individuală a unui joc (`/game/:id`).
 * Datele sunt luate din catalogul local, fără backend.
 */
@Component({
  selector: 'app-game-detail',
  imports: [RouterLink],
  templateUrl: './game-detail.html',
  styleUrl: './game-detail.css',
})
export class GameDetailComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly titleService = inject(Title);

  private readonly gameId = toSignal(this.route.paramMap.pipe(map((p) => p.get('id'))), {
    initialValue: this.route.snapshot.paramMap.get('id'),
  });

  protected readonly game = computed(() => GAMES_CATALOG.find((g) => g.id === this.gameId()));

  protected readonly slideIndex = signal(0);

  /** Imaginile jocului, în ordinea în care se parcurg în carusel. */
  protected readonly slides = computed(() => {
    const g = this.game();
    return g
      ? [
          { src: g.gameplayImage, alt: `${g.title} — Captură de gameplay`, label: 'Gameplay' },
          { src: g.coverImage, alt: `${g.title} — Copertă oficială`, label: 'Copertă' },
        ]
      : [];
  });

  protected next(): void {
    this.step(1);
  }

  protected prev(): void {
    this.step(-1);
  }

  protected goTo(index: number): void {
    this.slideIndex.set(index);
  }

  protected onKey(event: KeyboardEvent): void {
    if (event.key === 'ArrowRight') {
      this.next();
    } else if (event.key === 'ArrowLeft') {
      this.prev();
    }
  }

  private step(delta: number): void {
    const count = this.slides().length;
    if (count > 0) {
      this.slideIndex.update((i) => (i + delta + count) % count);
    }
  }

  constructor() {
    // Revenim la primul slide când se schimbă jocul (navigare între pagini de joc)
    effect(() => {
      this.gameId();
      this.slideIndex.set(0);
    });

    effect(() => {
      const game = this.game();
      this.titleService.setTitle(
        game ? `Gamer's Haven — ${game.title}` : "Gamer's Haven — Joc negăsit",
      );
    });
  }
}
