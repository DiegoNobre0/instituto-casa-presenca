import { Component } from '@angular/core';
import { WhatsappService } from 'src/app/services/whatsapp.service';

@Component({
  selector: 'app-empresas',
  templateUrl: './empresas.component.html',
  styleUrls: ['./empresas.component.scss']
})
export class EmpresasComponent {
  pillars = [
    {
      icon: 'pi pi-comments',
      title: 'Comunicação e escuta',
      desc: 'Rodas e atividades em duplas para refletir sobre como as pessoas se escutam e se expressam no cotidiano da equipe.'
    },
    {
      icon: 'pi pi-users',
      title: 'Integração e pertencimento',
      desc: 'Dinâmicas de grupo voltadas às relações interpessoais, ao fortalecimento de vínculos e à colaboração.'
    },
    {
      icon: 'pi pi-sun',
      title: 'Presença e bem-estar',
      desc: 'Práticas de pausa, respiração e reflexão sobre autocuidado, autorregulação e qualidade de vida no trabalho.'
    }
  ];

  steps = [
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

  constructor(private whatsappService: WhatsappService) {}

  whatsapp(customMsg?: string): void {
    this.whatsappService.open(
      customMsg || 'Olá! Gostaria de saber mais sobre as experiências do Instituto Casa Presença para empresas e equipes.'
    );
  }
}
