import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DownloadOptions } from '../../components/download-options/download-options';
import { GameImage } from '../../components/game-image/game-image';
import {
  featureShowcases,
  itemRarities,
  mapMechanics,
  riftBosses,
  smallerFeatures,
} from '../../data/features';

@Component({
  selector: 'app-features-page',
  imports: [DownloadOptions, GameImage],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './features.page.html',
  styleUrl: './features.page.scss',
})
export class FeaturesPage {
  protected readonly featureShowcases = featureShowcases;
  protected readonly itemRarities = itemRarities;
  protected readonly mapMechanics = mapMechanics;
  protected readonly riftBosses = riftBosses;
  protected readonly smallerFeatures = smallerFeatures;
}
