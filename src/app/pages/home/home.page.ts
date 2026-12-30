import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ActJourney } from '../../components/act-journey/act-journey';
import { DownloadOptions } from '../../components/download-options/download-options';
import { HeroRoster } from '../../components/hero-roster/hero-roster';
import { ModeStatus } from '../../components/mode-status/mode-status';
import { ShotGallery } from '../../components/shot-gallery/shot-gallery';
import { gameName } from '../../core/game-links';

@Component({
  selector: 'app-home-page',
  imports: [RouterLink, ActJourney, DownloadOptions, HeroRoster, ModeStatus, ShotGallery],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './home.page.html',
  styleUrl: './home.page.scss',
})
export class HomePage {
  protected readonly gameName = gameName;
}
