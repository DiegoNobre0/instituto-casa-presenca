import { Component } from '@angular/core';
import { FounderContact, WhatsappService } from 'src/app/services/whatsapp.service';

@Component({
  selector: 'app-contato',
  templateUrl: './contato.component.html',
  styleUrls: ['./contato.component.scss']
})
export class ContatoComponent {
  constructor(public whatsappService: WhatsappService) {}

  whatsapp(customMsg?: string, person: FounderContact = 'waleska'): void {
    this.whatsappService.open(customMsg, person);
  }
}
