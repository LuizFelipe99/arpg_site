import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { Specialization, heroOrders } from '../../data/heroes';

@Component({
  selector: 'app-hero-roster',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './hero-roster.html',
  styleUrl: './hero-roster.scss',
})
export class HeroRoster {
  protected readonly heroOrders = heroOrders;
  protected readonly selectedHero = signal<Specialization>(heroOrders[1].specializations[0]);
}
