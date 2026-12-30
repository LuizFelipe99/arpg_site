import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DiscordContact } from '../../components/discord-contact/discord-contact';
import { supportOptions } from '../../data/support-options';

@Component({
  selector: 'app-support-page',
  imports: [DiscordContact],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './support.page.html',
  styleUrl: './support.page.scss',
})
export class SupportPage {
  protected readonly supportOptions = supportOptions;
}
