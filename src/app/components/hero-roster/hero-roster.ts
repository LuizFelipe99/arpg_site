import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { Specialization, heroOrders } from '../../data/heroes';
import { initialSkillTree, loadSkillTree } from '../../data/skill-trees';
import { SkillTreeView } from '../skill-tree/skill-tree';

@Component({
  selector: 'app-hero-roster',
  imports: [SkillTreeView],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './hero-roster.html',
  styleUrl: './hero-roster.scss',
})
export class HeroRoster {
  protected readonly heroOrders = heroOrders;
  protected readonly requestedHero = signal<Specialization>(heroOrders[1].specializations[0]);
  protected readonly displayedHero = signal(this.requestedHero());
  protected readonly displayedTree = signal(initialSkillTree);

  protected async selectHero(hero: Specialization): Promise<void> {
    this.requestedHero.set(hero);
    const skillTree = await loadSkillTree(hero.id);
    if (hero !== this.requestedHero()) {
      return;
    }

    this.displayedHero.set(hero);
    this.displayedTree.set(skillTree);
  }
}
