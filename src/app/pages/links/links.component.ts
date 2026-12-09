import { Component } from '@angular/core';
import { WhatsappService } from 'src/app/services/whatsapp.service';

@Component({
  selector: 'app-links',
  templateUrl: './links.component.html',
  styleUrls: ['./links.component.scss']
})
export class LinksComponent {
  siteLinks = [
    {
      title: 'Um Dia para a Vida & Vivências',
      subtitle: 'Encontros em roda, oficinas e livro autoral',
      route: '/vivencias',
      icon: 'pi pi-sun'
    },
    {
      title: 'Casa Presença para Equipes',
      subtitle: 'Experiências sob medida para empresas',
      route: '/empresas',
      icon: 'pi pi-users'
    },
    {
      title: 'Método ORIGEM',
      subtitle: 'Metodologia autoral de autoconhecimento',
      route: '/metodo-origem',
      icon: 'pi pi-compass'
    },
    {
      title: 'O Instituto & Fundadoras',
      subtitle: 'Conheça Waleska Silveira e Érica Martins',
      route: '/sobre',
      icon: 'pi pi-heart'
    }
  ];

  constructor(public whatsappService: WhatsappService) {}

  openWhatsapp(person: 'erica' | 'waleska'): void {
    this.whatsappService.open(
      person === 'erica'
        ? 'Olá Érica! Vim pelo Instagram do Instituto Casa Presença e gostaria de mais informações.'
        : 'Olá Waleska! Vim pelo Instagram do Instituto Casa Presença e gostaria de mais informações.',
      person
    );
  }
}
