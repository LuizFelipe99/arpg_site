import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { GameImage } from '../game-image/game-image';

interface GalleryShot {
  readonly image: string;
  readonly caption: string;
}

const galleryShots: readonly GalleryShot[] = [
  { image: 'combat-ember', caption: 'Elementalista cercado de orcs na Fenda das Brasas' },
  { image: 'combat-lava', caption: 'Viking no meio da briga, no Rio de Lava' },
  { image: 'combat-tundra', caption: 'Elementalista na Tundra Uivante' },
  { image: 'combat-necropolis', caption: 'Necromante e seus esqueletos na Necrópole do Eclipse' },
  { image: 'combat-beach', caption: 'Arqueira de Saraivada na Praia dos Naufrágios' },
  { image: 'combat-abyss', caption: 'Ceifador no Abismo Violeta' },
];

@Component({
  selector: 'app-shot-gallery',
  imports: [GameImage],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './shot-gallery.html',
  styleUrl: './shot-gallery.scss',
})
export class ShotGallery {
  protected readonly shots = galleryShots;
  protected readonly selectedShot = signal(galleryShots[0]);
}
