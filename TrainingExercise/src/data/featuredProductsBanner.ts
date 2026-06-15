import type { FeaturedProductBannerItem } from '@/types/featuredProductsBanner';
import { editorialProductAnchorId } from '@/lib/content';
import cutRustico from '@/assets/cutout-rustico.png';
import cutBiscotto from '@/assets/cutout-biscotto.png';
import cutCioccolatino from '@/assets/cutout-cioccolatino.png';

/**
 * Mock iniziale: ogni `href` punta a una scheda prodotto già presente nel catalogo editoriale.
 * (Route reale: `/dolce/...` o `/salato/...` + hash `#categoria-prodotto`.)
 */
export const featuredProductsBannerItems: FeaturedProductBannerItem[] = [
  {
    id: 'feat-rustico-leccese',
    sortOrder: 1,
    productSlug: 'leccese',
    categorySlug: 'rustici',
    catalogSection: 'salato' as const,
    category: 'Salato',
    title: 'Rustico Leccese',
    description:
      'Pasta sfoglia friabile con cuore di mozzarella, besciamella e pomodoro: l’icona salata della tradizione pugliese.',
    ctaLabel: 'Scopri il Rustico Leccese',
    imageSrc: cutRustico,
    imageAlt: 'Rustico leccese Dolcegel Elite',
    href: `/salato/rustici#${editorialProductAnchorId('rustici', 'leccese')}`,
  },
  {
    id: 'feat-biscotto-mandorle',
    sortOrder: 2,
    productSlug: 'mandorle',
    categorySlug: 'biscotti',
    catalogSection: 'dolce' as const,
    category: 'Dolce',
    title: 'Biscotto alle Mandorle',
    description:
      'Mandorle selezionate e una croccantezza delicata, preparato ogni giorno nel nostro laboratorio.',
    ctaLabel: 'Scopri i Biscotti',
    imageSrc: cutBiscotto,
    imageAlt: 'Biscotti alle mandorle Dolcegel Elite',
    href: `/dolce/biscotti#${editorialProductAnchorId('biscotti', 'mandorle')}`,
  },
  {
    id: 'feat-pralina-agrumi',
    sortOrder: 3,
    productSlug: 'agrumi',
    categorySlug: 'cioccolatini',
    catalogSection: 'dolce' as const,
    category: 'Cioccolateria',
    title: 'Pralina agli Agrumi',
    description:
      'Cioccolato fine e note fresche di agrumi, un piccolo gioiello di pasticceria da gustare in un solo morso.',
    ctaLabel: 'Scopri le Praline',
    imageSrc: cutCioccolatino,
    imageAlt: 'Praline agli agrumi Dolcegel Elite',
    href: `/dolce/cioccolatini#${editorialProductAnchorId('cioccolatini', 'agrumi')}`,
  },
].sort((a, b) => a.sortOrder - b.sortOrder);
