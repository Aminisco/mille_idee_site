export type ProjectTag = 'maraude' | 'citoyen' | 'sport' | 'financement';

/** « projet » : action avec filtre par thème ; « atelier » : activité récurrente, listée à part */
export type ProjectType = 'projet' | 'atelier';

export type PhotoShape = 'pebble' | 'pebble-2' | 'leaf' | 'arch' | 'cut';

export interface Project {
  slug: string;
  title: string;
  tag: ProjectTag;
  type: ProjectType;
  /** ISO, le jour 01 veut dire « mois entier » */
  date: string;
  /** Période affichée à la place de la date (ex. « 2025-2026 ») ; `date` ne sert alors qu'au tri */
  period?: string;
  /** Version courte, pour l'accueil */
  summary: string;
  description: string;
  /** position: 'top' pour les affiches, dont le titre est en haut */
  photo?: { src: string; alt: string; shape: PhotoShape; position?: 'top' };
  /** Grand dessin si le projet n'a aucune photo, autocollant sinon */
  doodle: string;
}

export const TAG_LABELS: Record<ProjectTag, string> = {
  maraude: 'Maraude',
  citoyen: 'Citoyen',
  sport: 'Sport',
  financement: 'Financement',
};

export const PROJECTS: Project[] = [
  {
    slug: 'basket',
    title: 'Basket',
    tag: 'sport',
    type: 'projet',
    date: '2026-07-01',
    summary: 'Atelier découverte «\u00a0basket-ball\u00a0», ouvert à tous les niveaux.',
    description: 'Atelier découverte «\u00a0basket-ball\u00a0», ouvert à tous les niveaux.',
    doodle: 'illustrations/huddle.svg',
  },
  {
    slug: 'foot',
    title: 'Football',
    tag: 'sport',
    type: 'projet',
    date: '2026-05-01',
    summary: "Activité de fin d'année scolaire, tournoi de football organisé avec nos jeunes.",
    description: "Activité de fin d'année scolaire, tournoi de football organisé avec nos jeunes.",
    doodle: 'illustrations/megaphone.svg',
  },
  {
    slug: 'atelier-ecriture-canada',
    title: "Ateliers d'écriture : projet Canada",
    tag: 'citoyen',
    type: 'atelier',
    // Sert au tri seulement : la page affiche `period` à la place de cette date
    date: '2025-09-01',
    period: '2025-2026',
    summary: "Ateliers d'espace collectif mis en place pour que les jeunes puissent être pleinement acteurs du projet Canada auquel ils veulent prendre part.",
    description: "Ateliers d'espace collectif mis en place pour que les jeunes puissent être pleinement acteurs du projet Canada auquel ils veulent prendre part. Chacun produit des textes et soumet des idées à la création du projet, sous l'encadrement des intervenants.",
    doodle: 'illustrations/plane.svg',
  },
  {
    slug: 'gaufres',
    title: 'Vente de gaufres',
    tag: 'financement',
    type: 'projet',
    date: '2026-06-01',
    summary: 'Pour financer nos prochains projets. Tu veux en commander ? Écris-nous.',
    description: "Pour financer nos prochains projets. Envie d'en commander ? Écris-nous depuis la page contact, on te répond rapidement.",
    photo: {
      src: 'assets/photos/gaufres.webp',
      alt: 'Affiche de la vente de gaufres : 10 € la boîte, vanille ou chocolat',
      shape: 'pebble',
      position: 'top',
    },
    doodle: 'illustrations/waffle.svg',
  },
  {
    slug: 'hiver-partage',
    title: 'Hiver Partagé',
    tag: 'maraude',
    type: 'projet',
    date: '2026-03-01',
    summary: 'Un repas et un moment de partage avec les sans-abris de Bruxelles, pour sensibiliser nos jeunes à la précarité.',
    description: 'Un repas et un moment de partage avec les sans-abris de Bruxelles, pour sensibiliser nos jeunes à la précarité.',
    photo: {
      src: 'assets/photos/hiver-partage.webp',
      alt: "Photo de groupe des jeunes et des bénévoles, le soir d'Hiver Partagé",
      shape: 'cut',
    },
    doodle: 'illustrations/bowl.svg',
  },
  {
    slug: 'boxe',
    title: 'Atelier boxe anglaise',
    tag: 'sport',
    type: 'projet',
    date: '2025-12-24',
    summary: "Atelier découverte avec l'asbl Mosaïc, ouvert à tous les niveaux.",
    description: "Atelier découverte organisé avec l'asbl Mosaïc, ouvert à tous les niveaux.",
    photo: {
      src: 'assets/photos/boxe-atelier.webp',
      alt: 'Des jeunes enchaînent les exercices de boxe, gants aux mains, devant un mur de briques orange',
      shape: 'arch',
    },
    doodle: 'illustrations/gloves.svg',
  },
  {
    slug: 'bonbons',
    title: 'Vente de bonbons',
    tag: 'financement',
    type: 'projet',
    date: '2025-12-06',
    summary: 'Vente dans les rues de Bruxelles pour financer notre voyage culturel au Canada.',
    description: 'Vente dans les rues de Bruxelles pour financer notre voyage culturel au Canada.',
    photo: {
      src: 'assets/photos/bonbons.webp',
      alt: 'Sachets de bonbons préparés pour la vente',
      shape: 'leaf',
    },
    doodle: 'illustrations/candy.svg',
  },
  {
    slug: 'clean-walking',
    title: 'Clean Walking à Saint-Gilles',
    tag: 'citoyen',
    type: 'projet',
    date: '2025-08-01',
    summary: 'Ramassage des déchets dans les rues du quartier, pour un Bruxelles plus propre et plus solidaire.',
    description: 'Ramassage des déchets dans les rues du quartier, pour un Bruxelles plus propre et plus solidaire.',
    photo: {
      src: 'assets/photos/cleanwalking.webp',
      alt: 'Deux jeunes ramassent des déchets dans un parc à Saint-Gilles',
      shape: 'pebble',
    },
    doodle: 'illustrations/bag.svg',
  },
  {
    slug: 'maraude-estivale',
    title: 'Maraude estivale',
    tag: 'maraude',
    type: 'projet',
    date: '2025-06-01',
    summary: "L'été, la précarité reste. Sortie en équipe à travers Bruxelles, avec eau, vivres et discussion.",
    description: "L'été, la précarité reste. Sortie en équipe à travers Bruxelles, avec eau, vivres et discussion.",
    photo: {
      src: 'assets/photos/maraude-estivale.webp',
      alt: "Affiche illustrée de la maraude estivale devant l'hôtel de ville de Bruxelles",
      shape: 'pebble-2',
      position: 'top',
    },
    doodle: 'illustrations/sunbottle.svg',
  },
  // Pas de photo : l'ancienne « première-maraude.jpeg » était l'affiche d'Hiver Partagé
  // (renommée hiver-partage-affiche.jpeg)
  {
    slug: 'premiere-maraude',
    title: 'Première maraude',
    tag: 'maraude',
    type: 'projet',
    date: '2024-11-01',
    summary: "Notre toute première sortie maraude à Bruxelles : repas chauds, vêtements et un temps d'écoute avec les personnes à la rue.",
    description: "Notre toute première sortie maraude à Bruxelles : repas chauds, vêtements et un temps d'écoute avec les personnes à la rue.",
    doodle: 'illustrations/thermos.svg',
  },
];

const MONTHS = [
  'janvier', 'février', 'mars', 'avril', 'mai', 'juin',
  'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre',
];

/** « Juin 2026 », ou « 24 décembre 2025 » quand le jour est connu */
export function formatProjectDate(iso: string): string {
  const [year, month, day] = iso.split('-').map(Number);
  const label = day === 1 ? `${MONTHS[month - 1]} ${year}` : `${day} ${MONTHS[month - 1]} ${year}`;
  return label.charAt(0).toUpperCase() + label.slice(1);
}

/** Libellé affiché : la période si le projet en a une, sinon la date formatée */
export function projectDateLabel(project: Pick<Project, 'date' | 'period'>): string {
  return project.period ?? formatProjectDate(project.date);
}

export function findProject(slug: string): Project {
  const project = PROJECTS.find(p => p.slug === slug);
  if (!project) throw new Error(`Projet inconnu : ${slug}`);
  return project;
}
