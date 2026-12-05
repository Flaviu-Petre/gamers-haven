import { Component, computed, inject } from '@angular/core';
import { AudioService } from '../../services/audio.service';

/**
 * Player Audio: Play/Stop + bară de volum.
 */
@Component({
  selector: 'app-audio-player',
  imports: [],
  templateUrl: './audio-player.html',
  styleUrl: './audio-player.css',
})
export class AudioPlayerComponent {
  protected readonly audio = inject(AudioService);

  protected readonly volumeIcon = computed(() => {
    const v = this.audio.volume();
    return v === 0 ? '🔇' : v < 0.5 ? '🔈' : '🔊';
  });

  protected onVolumeInput(event: Event): void {
    this.audio.setVolume(Number((event.target as HTMLInputElement).value) / 100);
  }
}
