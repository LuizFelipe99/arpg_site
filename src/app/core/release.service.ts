import { Injectable, computed, signal } from '@angular/core';
import { androidFileName, gameLinks, launcherFileName } from './game-links';

interface ReleaseAsset {
  readonly name: string;
  readonly size: number;
}

interface PublishedRelease {
  readonly tag_name: string;
  readonly published_at: string;
  readonly assets: readonly ReleaseAsset[];
}

const bytesPerMegabyte = 1_000_000;
const releaseDateFormat = new Intl.DateTimeFormat('pt-BR', {
  day: 'numeric',
  month: 'long',
  timeZone: 'America/Sao_Paulo',
});

@Injectable({ providedIn: 'root' })
export class ReleaseService {
  private readonly release = signal<PublishedRelease | null>(null);
  private hasRequestedRelease = false;

  readonly versionSummary = computed(() => {
    const release = this.release();
    if (!release) {
      return null;
    }

    const versionNumber = release.tag_name.replace(/^v/, '');
    const publishedDate = releaseDateFormat.format(new Date(release.published_at));
    return `Versão ${versionNumber}, publicada em ${publishedDate}`;
  });

  readonly launcherSize = computed(() => this.describeSize(launcherFileName));
  readonly androidSize = computed(() => this.describeSize(androidFileName));

  async loadLatestRelease(): Promise<void> {
    if (this.hasRequestedRelease) {
      return;
    }

    this.hasRequestedRelease = true;
    this.release.set(await this.fetchLatestRelease());
  }

  private async fetchLatestRelease(): Promise<PublishedRelease | null> {
    try {
      const response = await fetch(gameLinks.latestReleaseApi);
      return response.ok ? await response.json() : null;
    } catch {
      return null;
    }
  }

  private describeSize(fileName: string): string | null {
    const asset = this.release()?.assets.find((candidate) => candidate.name === fileName);
    if (!asset) {
      return null;
    }

    return `${Math.round(asset.size / bytesPerMegabyte)} MB`;
  }
}
