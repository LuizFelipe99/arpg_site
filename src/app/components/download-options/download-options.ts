import { ChangeDetectionStrategy, Component, afterNextRender, inject } from '@angular/core';
import { gameLinks } from '../../core/game-links';
import { ReleaseService } from '../../core/release.service';

@Component({
  selector: 'app-download-options',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="button-row">
      <a class="button button-primary" [href]="gameLinks.windowsLauncher">Baixar para Windows</a>
      <a class="button" [href]="gameLinks.androidPackage">Baixar para Android</a>
    </div>
    <p>{{ release.versionSummary() ?? 'Grátis, sempre na versão mais recente' }}</p>
  `,
  styles: `
    :host {
      display: grid;
      gap: 0.9rem;
    }

    p {
      color: var(--mist);
    }

    @media (max-width: 30rem) {
      .button {
        width: 100%;
      }
    }
  `,
})
export class DownloadOptions {
  protected readonly gameLinks = gameLinks;
  protected readonly release = inject(ReleaseService);

  constructor() {
    afterNextRender(() => this.release.loadLatestRelease());
  }
}
