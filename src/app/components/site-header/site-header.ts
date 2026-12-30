import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { gameName } from '../../core/game-links';

interface NavigationLink {
  readonly path: string;
  readonly label: string;
}

@Component({
  selector: 'app-site-header',
  imports: [RouterLink, RouterLinkActive],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './site-header.html',
  styleUrl: './site-header.scss',
  host: { '(keydown.escape)': 'closeMenu()' },
})
export class SiteHeader {
  protected readonly gameName = gameName;
  protected readonly isMenuOpen = signal(false);
  protected readonly navigationLinks: readonly NavigationLink[] = [
    { path: '/historia', label: 'História' },
    { path: '/o-jogo', label: 'O jogo' },
    { path: '/novidades', label: 'Novidades' },
    { path: '/apoiar', label: 'Apoiar' },
  ];

  protected toggleMenu(): void {
    this.isMenuOpen.update((isOpen) => !isOpen);
  }

  protected closeMenu(): void {
    this.isMenuOpen.set(false);
  }
}
