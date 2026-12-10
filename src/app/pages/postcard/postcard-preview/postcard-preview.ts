import { Component, computed, input } from '@angular/core';
import { Game } from '../../../models/game.model';

/**
 * Live preview of the digital postcard (Member 3).
 * Purely presentational component: receives the form data through inputs.
 */
@Component({
  selector: 'app-postcard-preview',
  templateUrl: './postcard-preview.html',
  styleUrl: './postcard-preview.css',
})
export class PostcardPreviewComponent {
  readonly game = input<Game | undefined>(undefined);
  readonly lastName = input('');
  readonly firstName = input('');
  readonly message = input('');

  protected readonly text = computed(() => this.message().trim());

  protected readonly signature = computed(() =>
    [this.firstName().trim(), this.lastName().trim()].filter(Boolean).join(' '),
  );
}
