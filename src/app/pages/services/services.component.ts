import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { WhatsappService } from 'src/app/services/whatsapp.service';

@Component({
  selector: 'app-services',
  templateUrl: './services.component.html',
  styleUrls: ['./services.component.scss']
})
export class ServicesComponent {
  audiences = [
    {
      icon: 'pi pi-sun',
      tag: 'EM RODA PARA MULHERES',
      title: 'Um Dia para a Vida',
      desc: 'Série de vivências em roda conduzida por Waleska Silveira e Érica Martins. Entre os temas já trabalhados estão a psicossomática e o feminino e o masculino.',
      featured: true,
      badge: 'DESTAQUE',
      cta: 'QUERO PARTICIPAR',
      action: () => this.whatsapp('Olá! Quero saber as próximas datas da vivência Um Dia para a Vida.')
    },
    {
      icon: 'pi pi-users',
      tag: 'OFICINAS, CURSOS & PÚBLICOS',
      title: 'Homens, Casais & Grupos',
      desc: 'O Instituto prevê também oficinas, cursos e experiências pensadas para diferentes públicos — incluindo encontros voltados a homens e casais.',
      featured: false,
      badge: '',
      cta: 'SABER SOBRE TURMAS',
      action: () => this.whatsapp('Olá! Gostaria de saber sobre oficinas, cursos e próximas vivências do Instituto Casa Presença.')
    },
    {
      icon: 'pi pi-briefcase',
      tag: 'AMBIENTE DE TRABALHO',
      title: 'Empresas & Equipes',
      desc: 'Experiências para empresas e grupos profissionais que querem dedicar tempo à escuta, à integração, ao pertencimento e ao bem-estar no trabalho.',
      featured: false,
      badge: '',
      cta: 'VER PROPOSTA CORPORATIVA',
      action: () => this.router.navigate(['/empresas'])
    }
  ];

  resources = [
    'Respiração e presença corporal',
    'Meditação e práticas de pausa',
    'Rodas temáticas e troca em grupo',
    'Escrita reflexiva e elaborativa',
    'Expressão corporal e simbólica',
    'Experiências sensoriais e integrativas'
  ];

  constructor(
    private router: Router,
    private whatsappService: WhatsappService
  ) {}

  goTo(path: string): void {
    this.router.navigate([path]);
  }

  whatsapp(customMsg?: string): void {
    this.whatsappService.open(
      customMsg || 'Olá! Gostaria de saber mais sobre as vivências e projetos do Instituto Casa Presença.'
    );
  }
}
