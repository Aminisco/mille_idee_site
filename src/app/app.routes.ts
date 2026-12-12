import { Routes } from '@angular/router';
import { PageAsbl } from './pages/page-asbl/page-asbl';
import { Home } from './pages/home/home';
import { Contact } from './pages/contact/contact';
import { ProjectsComponent } from './pages/projets/projets';
import { Don } from './pages/don/don';
import { Boutique } from './pages/boutique/boutique';
import { NotFound } from './pages/not-found/not-found';
import { Confidentialite } from './pages/confidentialite/confidentialite';

// Les descriptions apparaissent sous le titre dans Google et dans les aperçus de partage (~155 caractères max)
export const routes: Routes = [
  {
    path: '',
    component: Home,
    pathMatch: 'full',
    title: 'Mille Idées, asbl de jeunes à Bruxelles',
    data: {
      description: 'Asbl portée par les jeunes de Bruxelles : sport, art, maraudes, projets citoyens. Rendez-vous tous les samedis de 16h à 19h au Centre Benenzon, à Schaerbeek.',
    },
  },
  // Ancienne adresse de l'accueil, redirigée en 301 par Netlify
  { path: 'home', redirectTo: '', pathMatch: 'full' },
  {
    path: 'asbl',
    component: PageAsbl,
    title: 'Qui on est · Mille Idées, asbl de jeunes à Bruxelles',
    data: {
      description: "Lutter contre l'exclusion sociale et aider les jeunes de Bruxelles à s'affirmer comme citoyens. Ce qu'on veut, comment on travaille, et l'équipe bénévole.",
    },
  },
  {
    path: 'projets',
    component: ProjectsComponent,
    title: 'Projets et ateliers : maraudes, sport, actions citoyennes · Mille Idées',
    data: {
      description: "Maraudes, sport, actions citoyennes, ateliers d'écriture : les projets montés par et pour les jeunes de Bruxelles depuis 2024.",
    },
  },
  {
    path: 'contact',
    component: Contact,
    title: 'Contact · Mille Idées, asbl à Schaerbeek',
    data: {
      description: 'Une question, une idée de projet ? Écris-nous, ou passe le samedi de 16h à 19h au Centre Benenzon, avenue Général Eisenhower 132, à Schaerbeek.',
    },
  },
  {
    path: 'don',
    component: Don,
    title: 'Faire un don · Mille Idées, asbl de jeunes à Bruxelles',
    data: {
      description: 'Soutiens les projets des jeunes de Bruxelles : don par Bancontact, carte, virement ou QR code à scanner avec ton appli bancaire.',
    },
  },
  // Boutique masquée tant qu'elle n'a ni prix ni photos : accessible par son adresse, absente des menus,
  // du sitemap et des moteurs (noindex). À l'ouverture : retirer noindex, remettre les liens et l'entrée du sitemap.
  {
    path: 'boutique',
    component: Boutique,
    title: 'Boutique : des bics pour financer nos projets · Mille Idées',
    data: {
      description: 'Commande des bics Mille Idées et finance les projets des jeunes de Bruxelles : choisis ton modèle, indique la quantité, on te recontacte par mail.',
      noindex: true,
    },
  },
  {
    path: 'confidentialite',
    component: Confidentialite,
    title: 'Confidentialité · Mille Idées',
    data: {
      description: 'Ce que le site de Mille Idées fait de tes données : formulaire de contact, dons via Mollie, commandes, aucun cookie ni statistique. Tes droits.',
    },
  },
  { path: '**', component: NotFound, title: 'Page introuvable · Mille Idées', data: { noindex: true } },
];
