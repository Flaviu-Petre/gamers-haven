import { Component, OnInit, computed, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Game } from '../../models/game.model';

/**
 * Card interactiv de joc (Membru 2).
 *
 * Implementează schimbarea dinamică a sursei imaginii (`[src]`) la hover
 * (copertă -> captură de gameplay), suportă preîncărcare pentru tranziție
 * instantanee, accesibilitate prin tastatură (`focusin`/`focusout`) și
 * comutare prin atingere (`click`) pe dispozitive mobile/touch.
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
      ? `${this.game().title} — Captură de gameplay`
      : `${this.game().title} — Copertă oficială`,
  );

  ngOnInit(): void {
    // Preîncărcăm imaginea de gameplay pentru a elimina orice latență la primul hover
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
