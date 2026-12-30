import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

@Component({
  selector: 'app-game-image',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <img
      [src]="largeSource()"
      [attr.srcset]="sourceSet()"
      [attr.sizes]="sizes()"
      [alt]="description()"
      [attr.loading]="isPriority() ? 'eager' : 'lazy'"
      width="1600"
      height="900"
      decoding="async"
    />
  `,
  styles: `
    :host {
      display: block;
    }

    img {
      width: 100%;
    }
  `,
})
export class GameImage {
  readonly name = input.required<string>();
  readonly description = input.required<string>();
  readonly sizes = input('(min-width: 78rem) 74rem, 92vw');
  readonly isPriority = input(false);

  protected readonly largeSource = computed(() => `images/screenshots/${this.name()}-1600.webp`);
  protected readonly sourceSet = computed(
    () => `images/screenshots/${this.name()}-800.webp 800w, ${this.largeSource()} 1600w`,
  );
}
