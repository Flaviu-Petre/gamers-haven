import { Component } from '@angular/core';
import { AudioPlayerComponent } from '../../components/audio-player/audio-player';

/**
 * Header principal al aplicației Gamer's Haven.
 * - Membru 1: Design vizual de bază și integrare player audio.
 * - Membru 2: Conectarea legăturilor de navigare (Angular Router) și responsivitate.
 */
@Component({
  selector: 'app-header',
  imports: [AudioPlayerComponent],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class HeaderComponent {}
