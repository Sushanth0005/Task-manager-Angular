import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  theme = signal<'light'|'dark'>(this.load());

  toggle() {
    const next = this.theme() === 'light' ? 'dark' : 'light';
    this.theme.set(next);
    this.save(next);
  }

  private load(): 'light'|'dark' {
    if (typeof window === 'undefined') return 'light';
    const v = localStorage.getItem('theme');
    return (v === 'dark' || v === 'light') ? v : 'light';
    }

  private save(v: 'light'|'dark') {
    if (typeof window !== 'undefined') localStorage.setItem('theme', v);
  }
}
