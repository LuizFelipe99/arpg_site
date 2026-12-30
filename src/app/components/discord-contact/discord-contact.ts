import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { discordUsername } from '../../core/game-links';

@Component({
  selector: 'app-discord-contact',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './discord-contact.html',
  styleUrl: './discord-contact.scss',
  host: { class: 'window' },
})
export class DiscordContact {
  protected readonly username = discordUsername;
  protected readonly copyFeedback = signal('');

  protected async copyUsername(): Promise<void> {
    this.copyFeedback.set(await this.writeUsernameToClipboard());
  }

  private async writeUsernameToClipboard(): Promise<string> {
    try {
      await navigator.clipboard.writeText(this.username);
      return 'Usuário copiado. Agora é só colar no Discord.';
    } catch {
      return 'Não deu para copiar. Selecione o usuário e copie.';
    }
  }
}
