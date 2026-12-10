import { Injectable, computed, inject, signal } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';

/**
 * Centralized navigation service
 *
 * Exposes the current route state as Angular Signals, plus helper
 * methods for programmatic navigation between the home page and Postcard.
 */
@Injectable({
  providedIn: 'root',
})
export class NavigationService {
  private readonly router = inject(Router);

  readonly currentUrl = signal<string>(this.router.url || '/');
  readonly isPostcardRoute = computed(() =>
    this.currentUrl().startsWith('/postcard'),
  );
  readonly isHomeRoute = computed(() => {
    const cleanUrl = this.currentUrl().split('?')[0].split('#')[0];
    return cleanUrl === '' || cleanUrl === '/';
  });

  constructor() {
    this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe((event) => {
        this.currentUrl.set(event.urlAfterRedirects);
      });
  }

  goHome(): Promise<boolean> {
    return this.router.navigate(['/']);
  }

  goToPostcard(recommendedGame?: string): Promise<boolean> {
    return this.router.navigate(['/postcard'], {
      queryParams: recommendedGame ? { game: recommendedGame } : undefined,
    });
  }
}
