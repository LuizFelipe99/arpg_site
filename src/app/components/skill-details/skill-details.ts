import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { TreeSkill, UpgradeLevels } from '../../data/skill-trees';

const levelListFormat = new Intl.ListFormat('pt-BR', { type: 'conjunction' });

@Component({
  selector: 'app-skill-details',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './skill-details.html',
  styleUrl: './skill-details.scss',
  host: { '[style.--skill-color]': 'skill().color' },
})
export class SkillDetails {
  readonly skill = input.required<TreeSkill>();
  readonly upgradeLevels = input.required<UpgradeLevels>();

  protected listLevels(levels: readonly number[]): string {
    return levelListFormat.format(levels.map(String));
  }
}
