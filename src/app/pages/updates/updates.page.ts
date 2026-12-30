import { ChangeDetectionStrategy, Component, afterNextRender, inject } from '@angular/core';
import { ReleaseService } from '../../core/release.service';
import { gameUpdates } from '../../data/updates';

@Component({
  selector: 'app-updates-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './updates.page.html',
  styleUrl: './updates.page.scss',
})
export class UpdatesPage {
  protected readonly gameUpdates = gameUpdates;
  protected readonly release = inject(ReleaseService);

  constructor() {
    afterNextRender(() => this.release.loadLatestRelease());
  }
}
