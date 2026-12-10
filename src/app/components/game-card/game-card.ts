import { Component, OnInit, computed, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Game } from '../../models/game.model';

/**
 * Interactive game card (Member 2).
 *
 * Implements dynamically swapping the image source (`[src]`) on hover
 * (cover -> gameplay screenshot), preloads for an instant transition,
 * supports keyboard accessibility (`focusin`/`focusout`) and
 * tap toggling (`click`) on mobile/touch devices.
 */
@Component({
  selector: 'app-game-card',
  imports: [RouterLink],
  templateUrl: './game-card.html',
  styleUrl: './game-card.css',
})
export class GameCardComponent implements OnInit {
  readonly game = input.required<Game>();
  readonly forceGameplay = input<boolean>(false);

  protected readonly isHovered = signal(false);
  protected readonly isTouchToggled = signal(false);

  protected readonly showingGameplay = computed(
    () => this.forceGameplay() || this.isHovered() || this.isTouchToggled(),
  );

  protected readonly currentImageSrc = computed(() =>
    this.showingGameplay() ? this.game().gameplayImage : this.game().coverImage,
  );

  protected readonly currentImageAlt = computed(() =>
    this.showingGameplay()
      ? `${this.game().title} — Gameplay screenshot`
      : `${this.game().title} — Official cover`,
  );

  ngOnInit(): void {
    // Preload the gameplay image to remove any delay on the first hover
    if (typeof Image !== 'undefined') {
      const preload = new Image();
      preload.src = this.game().gameplayImage;
    }
  }

  protected onMouseEnter(): void {
    this.isHovered.set(true);
  }

  protected onMouseLeave(): void {
    this.isHovered.set(false);
  }

  protected togglePreview(): void {
    this.isTouchToggled.update((active) => !active);
  }
}
