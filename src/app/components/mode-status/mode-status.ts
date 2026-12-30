import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-mode-status',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './mode-status.html',
  styleUrl: './mode-status.scss',
})
export class ModeStatus {
  protected readonly availableNow: readonly string[] = [
    'Campanha completa, com os cinco atos',
    'Nove especializações, até o nível 100',
    'Forja, conjuntos, Fendas e chefes',
    'Personagens salvos no seu aparelho, sem precisar de conta',
  ];

  protected readonly underConstruction: readonly string[] = [
    'Conta com personagens salvos no servidor',
    'Mercado entre jogadores',
    'Chat global',
  ];
}
