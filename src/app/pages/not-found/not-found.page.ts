import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found-page',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="page-section page-intro">
      <h1>Este caminho não leva a lugar nenhum</h1>
      <p class="lead">A página não existe ou mudou de endereço.</p>
      <div class="button-row">
        <a class="button" routerLink="/">Voltar ao início</a>
      </div>
    </section>
  `,
})
export class NotFoundPage {}
