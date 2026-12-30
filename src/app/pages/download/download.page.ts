import {
  ChangeDetectionStrategy,
  Component,
  afterNextRender,
  computed,
  inject,
} from '@angular/core';
import { ModeStatus } from '../../components/mode-status/mode-status';
import { gameLinks, launcherFileName } from '../../core/game-links';
import { ReleaseService } from '../../core/release.service';

@Component({
  selector: 'app-download-page',
  imports: [ModeStatus],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './download.page.html',
  styleUrl: './download.page.scss',
})
export class DownloadPage {
  protected readonly gameLinks = gameLinks;
  protected readonly launcherFileName = launcherFileName;
  protected readonly release = inject(ReleaseService);
  protected readonly launcherSizeLabel = computed(() =>
    this.formatSize(this.release.launcherSize()),
  );
  protected readonly androidSizeLabel = computed(() => this.formatSize(this.release.androidSize()));

  constructor() {
    afterNextRender(() => this.release.loadLatestRelease());
  }

  private formatSize(size: string | null): string {
    return size ? ` (${size})` : '';
  }
}
