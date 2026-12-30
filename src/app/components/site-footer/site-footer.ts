import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { gameName } from '../../core/game-links';

@Component({
  selector: 'app-site-footer',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <footer>
      <p>{{ gameName }} é grátis e está em desenvolvimento.</p>
      <p>
        Parte dos monstros usa arte adaptada do
        <a href="https://anokolisa.itch.io" rel="noopener">Pixel Crawler, de Anokolisa</a>. Parte
        dos ícones de item é adaptada do pacote gratuito de
        <a href="https://assetsmithy.itch.io" rel="noopener">AssetSmithy</a>.
      </p>
      <a routerLink="/baixar">Baixar o jogo</a>
      <a routerLink="/apoiar">Apoiar o projeto</a>
    </footer>
  `,
  styles: `
    footer {
      display: grid;
      gap: 0.75rem;
      width: min(100% - 2 * var(--gutter), var(--page-width));
      margin: calc(var(--section-space) / 2) auto 0;
      padding-block: 2rem 3rem;
      border-top: 1px solid var(--stone);
      color: var(--ash);
      font-size: 1.0625rem;
    }

    p {
      max-width: 44rem;
    }

    footer > a {
      justify-self: start;
    }
  `,
})
export class SiteFooter {
  protected readonly gameName = gameName;
}
