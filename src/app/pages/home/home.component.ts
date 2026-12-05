import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { WhatsappService } from 'src/app/services/whatsapp.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent {
  processSteps = [
    {
      num: '01',
      title: 'Acolhimento e presença',
      desc: 'Recebemos o grupo e propomos uma prática breve de atenção para marcar a passagem da rotina para o encontro.'
    },
    {
      num: '02',
      title: 'Vivência, reflexão e elaboração',
      desc: 'Conduzimos uma atividade ligada ao tema e abrimos espaço para refletir sobre o que surgiu, com respeito ao ritmo e aos limites do grupo.'
    },
    {
      num: '03',
      title: 'Integração e fechamento',
      desc: 'Encerramos retomando o que foi vivido e como essas percepções podem chegar ao cotidiano pessoal, relacional ou profissional.'
    }
  ];

  constructor(
    private router: Router,
    private whatsappService: WhatsappService
  ) {}

  navigateTo(path: string, fragment?: string): void {
    if (fragment) {
      this.router.navigate([path], { fragment });
    } else {
      this.router.navigate([path]);
    }
  }

  whatsapp(customMsg?: string): void {
    this.whatsappService.open(customMsg);
  }
}
