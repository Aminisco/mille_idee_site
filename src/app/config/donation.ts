import { InjectionToken } from '@angular/core';

export interface DonationConfig {
  holder: string;
  iban: string;
  bic: string;
  paymentLink: string;
  reference: string;
}

export const DONATION_CONFIG: DonationConfig = {
  holder: 'ASBL Mille Idées',
  iban: 'BE94 3632 8315 0114', // IBAN du compte de l'asbl, espaces acceptés
  bic: 'BBRUBEBB',
  // Lien de paiement Mollie (tableau de bord), réutilisable, montant libre : aucune clé d'API dans le site
  paymentLink: 'https://payment-links.mollie.com/payment/nGBa6F5qtseHzt4KgzCGt',
  // Format de communication affiché une seule fois, sous le QR code. Le QR, lui, envoie « Don <nom tapé> »
  reference: 'Don + «\u00a0Nom du projet si spécifique\u00a0» + ton nom',
};

export const DONATION = new InjectionToken<DonationConfig>('DONATION', {
  factory: () => DONATION_CONFIG,
});
