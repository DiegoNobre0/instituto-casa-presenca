import { Component } from '@angular/core';
import { WhatsappService } from 'src/app/services/whatsapp.service';

@Component({
  selector: 'app-about',
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.scss']
})
export class AboutComponent {
  pillars = [
    {
      icon: 'pi pi-heart',
      title: 'Acolhimento na Essência',
      desc: 'Recebemos cada pessoa com respeito ao seu tempo, à sua história e aos limites do momento, criando um ambiente seguro para sentir e elaborar.'
    },
    {
      icon: 'pi pi-eye',
      title: 'Sensibilidade no Olhar',
      desc: 'Atenção aos processos emocionais, ao corpo e aos movimentos sutis que revelam como nos relacionamos conosco e com o outro.'
    },
    {
      icon: 'pi pi-shield',
      title: 'Responsabilidade no Cuidar',
      desc: 'Condução ética e fundamentada em formações consistentes na psicanálise clínica, psicologia transpessoal e práticas integrativas.'
    },
    {
      icon: 'pi pi-compass',
      title: 'Escuta & Olhar Transpessoal',
      desc: 'O projeto nasce da integração entre a profundidade da escuta psicanalítica e a amplitude do olhar transpessoal e sistêmico.'
    },
    {
      icon: 'pi pi-sun',
      title: 'A Casa faz Parte',
      desc: 'A forma de receber, a ambientação, os elementos naturais e a organização do espaço favorecem a desaceleração e a presença.'
    },
    {
      icon: 'pi pi-users',
      title: 'Vínculos & Consciência',
      desc: 'Acreditamos no encontro como possibilidade real de fortalecer vínculos e ampliar a consciência sobre nossa maneira de estar na vida.'
    }
  ];

  constructor(private whatsappService: WhatsappService) {}

  whatsapp(customMsg?: string): void {
    this.whatsappService.open(
      customMsg || 'Olá! Gostaria de conhecer melhor o Instituto Casa Presença e as próximas vivências.'
    );
  }
}
