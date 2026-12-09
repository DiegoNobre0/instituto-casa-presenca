import { Injectable } from '@angular/core';

export type FounderContact = 'waleska' | 'erica';

@Injectable({
  providedIn: 'root'
})
export class WhatsappService {
  readonly waleskaPhone = '5571992117598';
  readonly waleskaDisplayPhone = '(71) 99211-7598';
  readonly ericaPhone = '5571992886118';
  readonly ericaDisplayPhone = '(71) 99288-6118';

  readonly phoneNumber = this.waleskaPhone;
  readonly displayPhone = this.waleskaDisplayPhone;

  readonly instagramInstituto = 'https://www.instagram.com/casapresencainstituto';
  readonly instagramWaleska = 'https://www.instagram.com/waleskasilveirapsi';
  readonly instagramErica = 'https://www.instagram.com/ericamartins_terapeuta';

  getWhatsappUrl(person: FounderContact = 'waleska', customMessage?: string): string {
    const phone = person === 'erica' ? this.ericaPhone : this.waleskaPhone;
    const defaultMsg =
      person === 'erica'
        ? 'Olá Érica! Vim pelo link do Instagram do Instituto Casa Presença e gostaria de conversar.'
        : 'Olá Waleska! Vim pelo link do Instagram do Instituto Casa Presença e gostaria de conversar.';
    const message = encodeURIComponent(customMessage || defaultMsg);
    return `https://wa.me/${phone}?text=${message}`;
  }

  open(customMessage?: string, person: FounderContact = 'waleska'): void {
    const defaultMsg = 'Olá! Gostaria de saber mais sobre as vivências e atendimentos do Instituto Casa Presença.';
    window.open(this.getWhatsappUrl(person, customMessage || defaultMsg), '_blank', 'noopener,noreferrer');
  }
}
