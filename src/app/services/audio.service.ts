import { Injectable, signal } from '@angular/core';

/**
 * Shared AudioService for Gamer's Haven.
 *
 * - Membru 1: Implementează încărcarea fișierului audio (HTMLAudioElement),
 *   Play/Stop real și controlul volumului.
 * - Membru 3: Poate injecta acest serviciu și apela `stop()` automat
 *   la navigarea pe pagina Postcard.
 */
@Injectable({
  providedIn: 'root',
})
export class AudioService {
  readonly isPlaying = signal(false);
  readonly volume = signal(0.6);

  play(): void {
    // TODO (Membru 1): Pornește redarea muzicii de fundal
    this.isPlaying.set(true);
  }

  stop(): void {
    // TODO (Membru 1): Oprește redarea și resetează poziția audio
    this.isPlaying.set(false);
  }

  toggle(): void {
    if (this.isPlaying()) {
      this.stop();
    } else {
      this.play();
    }
  }

  setVolume(value: number): void {
    const clamped = Math.max(0, Math.min(1, value));
    // TODO (Membru 1): Actualizează volumul instanței HTMLAudioElement
    this.volume.set(clamped);
  }
}
