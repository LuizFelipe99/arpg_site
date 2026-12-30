import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  computed,
  input,
  linkedSignal,
  viewChild,
} from '@angular/core';
import { SkillTree, TreeSkill } from '../../data/skill-trees';
import { SkillDetails } from '../skill-details/skill-details';

interface SkillConnection {
  readonly id: string;
  readonly startX: number;
  readonly startY: number;
  readonly endX: number;
  readonly endY: number;
}

const cellCenter = 0.5;
const visibleDetailsLimit = 0.75;

@Component({
  selector: 'app-skill-tree',
  imports: [SkillDetails],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './skill-tree.html',
  styleUrl: './skill-tree.scss',
  host: { class: 'window' },
})
export class SkillTreeView {
  readonly tree = input.required<SkillTree>();

  private readonly details = viewChild.required('details', { read: ElementRef<HTMLElement> });

  protected readonly selectedSkill = linkedSignal(() => this.tree().skills[0]);
  protected readonly rowCount = computed(
    () => Math.max(...this.tree().skills.map((skill) => skill.row)) + 1,
  );
  protected readonly connections = computed(() =>
    this.tree().skills.flatMap((skill) => this.connectToRequired(skill)),
  );

  protected selectSkill(skill: TreeSkill): void {
    this.selectedSkill.set(skill);
    this.revealDetails();
  }

  private revealDetails(): void {
    const detailsElement: HTMLElement = this.details().nativeElement;
    if (detailsElement.getBoundingClientRect().top < window.innerHeight * visibleDetailsLimit) {
      return;
    }

    detailsElement.scrollIntoView({ block: 'start' });
  }

  private connectToRequired(skill: TreeSkill): readonly SkillConnection[] {
    const requiredSkill = this.tree().skills.find(
      (candidate) => candidate.id === skill.requiredSkillId,
    );
    if (!requiredSkill) {
      return [];
    }

    return [
      {
        id: skill.id,
        startX: requiredSkill.column + cellCenter,
        startY: requiredSkill.row + cellCenter,
        endX: skill.column + cellCenter,
        endY: skill.row + cellCenter,
      },
    ];
  }
}
