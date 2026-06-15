/**
 * CMS-ready: vetrina home — ordine, copy, media, riferimento catalogo e URL risolto.
 */
export type FeaturedProductBannerItem = {
  id: string;
  sortOrder: number;
  /** Slug prodotto nel catalogo editoriale */
  productSlug: string;
  /** Slug categoria (es. `rustici`, `biscotti`) */
  categorySlug: string;
  /** Prefisso path: `dolce` | `salato` */
  catalogSection: 'dolce' | 'salato';
  /** Eyebrow sopra il titolo (es. "Salato") */
  category: string;
  title: string;
  description: string;
  ctaLabel: string;
  imageSrc: string;
  imageAlt: string;
  /** Scheda catalogo esistente (path + hash editoriale se applicabile) */
  href: string;
};
