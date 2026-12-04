import { Component, inject } from '@angular/core';
import { AudioService } from '../../services/audio.service';

/**
 * Placeholder component pentru Player-ul Audio.
 * Responsabil: Membru 1 (Play/Stop + ajustarea volumului).
 */
@Component({
  selector: 'app-audio-player',
  imports: [],
  templateUrl: './audio-player.html',
  styleUrl: './audio-player.css',
})
export class AudioPlayerComponent {
  protected readonly audio = inject(AudioService);
}
