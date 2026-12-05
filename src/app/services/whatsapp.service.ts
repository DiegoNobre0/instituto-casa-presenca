import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class WhatsappService {
  readonly phoneNumber = '5571992117598';
  readonly displayPhone = '(71) 99211-7598';
  readonly instagramInstituto = 'https://www.instagram.com/casapresencainstituto';
  readonly instagramWaleska = 'https://www.instagram.com/waleskasilveirapsi';
  readonly instagramErica = 'https://www.instagram.com/ericamartins_terapeuta';

  open(customMessage?: string): void {
    const defaultMsg = 'Olá! Gostaria de saber mais sobre as vivências e atendimentos do Instituto Casa Presença.';
    const message = encodeURIComponent(customMessage || defaultMsg);
    window.open(`https://wa.me/${this.phoneNumber}?text=${message}`, '_blank', 'noopener,noreferrer');
  }
}
