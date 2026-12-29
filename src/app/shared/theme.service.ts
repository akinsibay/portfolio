import { Injectable, signal } from '@angular/core';

export type Theme = 'light' | 'dark';

const STORAGE_KEY = 'theme';
const BROWSER_BAR_COLORS: Record<Theme, string> = { light: '#e9ebef', dark: '#1a1c20' };

/** Holds the active colour theme; index.html applies the stored one before first paint. */
@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly current = signal<Theme>(document.documentElement.dataset['theme'] === 'dark' ? 'dark' : 'light');
  readonly theme = this.current.asReadonly();

  toggle(): void {
    const next: Theme = this.current() === 'dark' ? 'light' : 'dark';

    this.current.set(next);
    document.documentElement.dataset['theme'] = next;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', BROWSER_BAR_COLORS[next]);

    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Storage can be blocked; the choice then lasts until reload.
    }
  }
}
