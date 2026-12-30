import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { acts } from '../../data/acts';
import { GameImage } from '../game-image/game-image';

@Component({
  selector: 'app-act-journey',
  imports: [GameImage],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './act-journey.html',
  styleUrl: './act-journey.scss',
  host: {
    '[style.--act-color]': 'selectedAct().color',
    '[style.--map-center]': 'selectedAct().mapCenter',
  },
})
export class ActJourney {
  protected readonly acts = acts;
  protected readonly selectedAct = signal(acts[0]);
}
