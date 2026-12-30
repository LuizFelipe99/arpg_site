import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DownloadOptions } from '../../components/download-options/download-options';
import { GameImage } from '../../components/game-image/game-image';
import { acts } from '../../data/acts';

interface BalanceForce {
  readonly name: string;
  readonly duty: string;
}

@Component({
  selector: 'app-story-page',
  imports: [DownloadOptions, GameImage],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './story.page.html',
  styleUrl: './story.page.scss',
})
export class StoryPage {
  protected readonly acts = acts;
  protected readonly balanceForces: readonly BalanceForce[] = [
    { name: 'A brasa', duty: 'alimentava as fogueiras e as forjas das vilas.' },
    { name: 'A maré', duty: 'levava o calor pelas águas até o litoral.' },
    { name: 'O inverno', duty: 'esfriava o excesso e guardava o norte.' },
    { name: 'A forja', duty: 'era o próprio coração, que batia no centro de tudo.' },
  ];
}
