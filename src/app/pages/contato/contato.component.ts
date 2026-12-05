import { Component } from '@angular/core';
import { WhatsappService } from 'src/app/services/whatsapp.service';

@Component({
  selector: 'app-contato',
  templateUrl: './contato.component.html',
  styleUrls: ['./contato.component.scss']
})
export class ContatoComponent {
  constructor(private whatsappService: WhatsappService) {}

  whatsapp(customMsg?: string): void {
    this.whatsappService.open(customMsg);
  }
}
