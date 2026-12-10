import { Injectable, signal } from '@angular/core';

/** Path of the background audio file (place it in `public/assets/audio/`). */
const SOUNDTRACK_SRC = 'assets/audio/soundtrack.mp3';

/**
 * Shared AudioService for Gamer's Haven.
 *
 * - Member 1: Implements loading the audio file (HTMLAudioElement),
 *   real Play/Stop and volume control.
 * - Member 3: Can inject this service and call `stop()` automatically
 *   when navigating to the Postcard page.
 */
@Injectable({
  providedIn: 'root',
})
export class AudioService {
  readonly isPlaying = signal(false);
  readonly volume = signal(0.6);

  private element: HTMLAudioElement | null = null;

  play(): void {
    const audio = this.getElement();
    this.isPlaying.set(true);
    audio.play().catch(() => this.isPlaying.set(false));
  }

  stop(): void {
    if (this.element) {
      this.element.pause();
      this.element.currentTime = 0;
    }
    this.isPlaying.set(false);
  }

  pause(): void {
    this.element?.pause();
    this.isPlaying.set(false);
  }

  toggle(): void {
    if (this.isPlaying()) {
      this.pause();
    } else {
      this.play();
    }
  }

  setVolume(value: number): void {
    const clamped = Math.max(0, Math.min(1, value));
    if (this.element) {
      this.element.volume = clamped;
    }
    this.volume.set(clamped);
  }

  private getElement(): HTMLAudioElement {
    if (!this.element) {
      this.element = new Audio(SOUNDTRACK_SRC);
      this.element.loop = true;
      this.element.volume = this.volume();
    }
    return this.element;
  }
}
