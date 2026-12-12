export interface ProductImage {
  src: string;
  alt: string;
}

export interface Product {
  slug: string;
  name: string;
  /** Prix en euros, null tant qu'il n'est pas décidé. */
  price: number | null;
  /** Photo du produit, format paysage 4:3. null : cadre vide à la place. */
  photo: ProductImage | null;
  /** Affiche de la vente, format portrait 3:4, à côté de la photo. null ou absent : cadre vide à la place. */
  poster?: ProductImage | null;
  /** Lien de paiement en https (Mollie, Stripe Payment Link...). Absent tant qu'il n'existe pas. */
  paymentLink?: string;
}

export const PRODUCTS: Product[] = [
  {
    slug: 'bic-bleu-metallique',
    name: 'Bic Mille Idées bleu métallique',
    // TODO prix à fournir par l'asbl ; null affiche « Prix à venir »
    price: null,
    // TODO photo du bic : déposer src/assets/photos/boutique/bic-bleu-metallique.webp (paysage 4:3, ~1200×900),
    // puis photo: { src: 'assets/photos/boutique/bic-bleu-metallique.webp', alt: '<ce que montre la photo>' }
    photo: null,
    // TODO affiche de la vente des bics : déposer src/assets/photos/boutique/affiche-bics.webp (portrait 3:4, ~900×1200),
    // puis poster: { src: 'assets/photos/boutique/affiche-bics.webp', alt: "<texte principal de l'affiche>" }
    poster: null,
    // paymentLink: 'TODO lien de paiement en https',
  },
];

const euro = new Intl.NumberFormat('fr-BE', { style: 'currency', currency: 'EUR' });

export function formatPrice(price: number | null): string {
  return price === null ? 'Prix à venir' : euro.format(price);
}
