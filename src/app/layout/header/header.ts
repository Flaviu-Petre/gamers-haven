import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AudioPlayerComponent } from '../../components/audio-player/audio-player';

/**
 * Main header of the Gamer's Haven app.
 */
@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive, AudioPlayerComponent],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class HeaderComponent {
  protected readonly mobileMenuOpen = signal(false);

  toggleMobileMenu(): void {
    this.mobileMenuOpen.update((open) => !open);
  }

  closeMobileMenu(): void {
    this.mobileMenuOpen.set(false);
  }
}
