// ============================================================
// Dolcegel Elite — Content tree
// CMS-ready: every product belongs to a (section, category) pair.
// Replace these arrays with API calls when the CMS is connected.
// ============================================================

import dolceImg from '@/assets/category-dolce.jpg';
import salatoImg from '@/assets/category-salato.jpg';
import torteImg from '@/assets/category-torte.jpg';
import cateringImg from '@/assets/category-catering.jpg';
import cake1 from '@/assets/cake-1.jpg';
import cake2 from '@/assets/cake-2.jpg';
import cake3 from '@/assets/cake-3.jpg';
import gelato from '@/assets/gallery-gelato.jpg';
import flavPistacchio from '@/assets/flavor-pistacchio.jpg';
import flavRedVelvet from '@/assets/flavor-redvelvet.jpg';
import flavCioccolato from '@/assets/flavor-cioccolato.jpg';
import flavNocciola from '@/assets/flavor-nocciola.jpg';
import flavVaniglia from '@/assets/flavor-vaniglia.jpg';
import flavFrutti from '@/assets/flavor-frutti.jpg';

// Cutout (transparent-bg) product imagery
import cutPizzetta from '@/assets/cutout-pizzetta.png';
import cutFocaccina from '@/assets/cutout-focaccina.png';
import cutRustico from '@/assets/cutout-rustico.png';
import cutPanino from '@/assets/cutout-panino.png';
import cutMignon from '@/assets/cutout-mignon.png';
import cutBiscotto from '@/assets/cutout-biscotto.png';
import cutCioccolatino from '@/assets/cutout-cioccolatino.png';
import cutMonoporzione from '@/assets/cutout-monoporzione.png';

export type Product = {
  slug: string;
  name: string;
  desc: string;
  img: string;
  /** Optional ingredient list for editorial breakdown */
  ingredients?: string[];
};

export type SubCategory = {
  slug: string;
  title: string;
  desc: string;
  /** Category cover (rectangular) */
  cover: string;
  /** Cutout image used in the index card (square) */
  hero: string;
  products: Product[];
};

// ---------- SALATO ----------
export const salatoCategories: SubCategory[] = [
  {
    slug: 'pizzette',
    title: 'Pizzette',
    desc: 'Pizzette artigianali preparate con impasto senza lattosio. Circa 18 pezzi per kg.',
    cover: salatoImg,
    hero: cutPizzetta,
    products: [
      {
        slug: 'rossa-pomodoro',
        name: 'Pizzetta Rossa',
        desc: 'La classica.',
        img: cutPizzetta,
        ingredients: ['Pomodoro'],
      },
      {
        slug: 'rossa-mozzarella',
        name: 'Pizzetta Rossa & Mozzarella',
        desc: 'Pomodoro e fior di latte.',
        img: cutPizzetta,
        ingredients: ['Pomodoro', 'Mozzarella'],
      },
      {
        slug: 'bianca-origano',
        name: 'Pizzetta Bianca',
        desc: 'Olio e origano.',
        img: cutPizzetta,
        ingredients: ['Origano'],
      },
      {
        slug: 'bianca-formaggio',
        name: 'Bianca Origano & Formaggio',
        desc: 'Profumo mediterraneo.',
        img: cutPizzetta,
        ingredients: ['Origano', 'Formaggio'],
      },
      {
        slug: 'salamino',
        name: 'Pizzetta Salamino',
        desc: 'Per i palati decisi.',
        img: cutPizzetta,
        ingredients: ['Formaggio', 'Mozzarella', 'Salamino'],
      },
      {
        slug: 'wurstel',
        name: 'Pizzetta Würstel',
        desc: 'Una sfumatura nordica.',
        img: cutPizzetta,
        ingredients: ['Formaggio', 'Mozzarella', 'Würstel'],
      },
      {
        slug: 'tonno',
        name: 'Pizzetta al Tonno',
        desc: 'Materia ittica selezionata.',
        img: cutPizzetta,
        ingredients: ['Formaggio', 'Mozzarella', 'Tonno'],
      },
      {
        slug: 'melanzane',
        name: 'Pizzetta Melanzane',
        desc: 'Vegetale e morbida.',
        img: cutPizzetta,
        ingredients: ['Formaggio', 'Mozzarella', 'Melanzane'],
      },
      {
        slug: 'funghi',
        name: 'Pizzetta Funghi',
        desc: 'Profumo di bosco.',
        img: cutPizzetta,
        ingredients: ['Formaggio', 'Mozzarella', 'Funghi'],
      },
    ],
  },
  {
    slug: 'focaccine',
    title: 'Focaccine',
    desc: 'Impasto soffice, salsa tonnata, prosciutto crudo, mozzarella e insalata. Circa 15 pezzi per kg.',
    cover: salatoImg,
    hero: cutFocaccina,
    products: [
      {
        slug: 'classica',
        name: 'Focaccina Classica',
        desc: 'Prosciutto crudo, pomodoro, mozzarella, insalata.',
        img: cutFocaccina,
        ingredients: ['Prosciutto', 'Pomodoro', 'Mozzarella'],
      },
      {
        slug: 'tonnata',
        name: 'Focaccina Tonnata',
        desc: 'Salsa tonnata e insalata fresca.',
        img: cutFocaccina,
        ingredients: ['Salsa tonnata', 'Insalata'],
      },
      {
        slug: 'vegetale',
        name: 'Focaccina Vegetale',
        desc: 'Verdure grigliate e formaggio.',
        img: cutFocaccina,
        ingredients: ['Verdure grigliate', 'Formaggio'],
      },
      {
        slug: 'salmone',
        name: 'Focaccina al Salmone',
        desc: 'Salmone affumicato e crema fresca.',
        img: cutFocaccina,
        ingredients: ['Salmone', 'Crema fresca'],
      },
    ],
  },
  {
    slug: 'rustici',
    title: 'Rustici',
    desc: 'La tradizione lucana, in formato bottega. Sfoglia dorata, ripieni di stagione.',
    cover: salatoImg,
    hero: cutRustico,
    products: [
      {
        slug: 'leccese',
        name: 'Rustico Leccese',
        desc: 'Béchamel, pomodoro e mozzarella in sfoglia dorata.',
        img: cutRustico,
        ingredients: ['Sfoglia', 'Béchamel', 'Pomodoro', 'Mozzarella'],
      },
      {
        slug: 'spinaci',
        name: 'Rustico Spinaci',
        desc: 'Spinaci, ricotta e una nota di noce moscata.',
        img: cutRustico,
        ingredients: ['Spinaci', 'Ricotta'],
      },
      {
        slug: 'salsiccia',
        name: 'Rustico Salsiccia',
        desc: 'Salsiccia di Basilicata e provola.',
        img: cutRustico,
        ingredients: ['Salsiccia', 'Provola'],
      },
      {
        slug: 'patate',
        name: 'Rustico Patate',
        desc: 'Patate al rosmarino e scamorza affumicata.',
        img: cutRustico,
        ingredients: ['Patate', 'Scamorza'],
      },
    ],
  },
  {
    slug: 'panini',
    title: 'Panini',
    desc: 'Pane soffice e farciture curate, perfetti per ogni momento della giornata.',
    cover: salatoImg,
    hero: cutPanino,
    products: [
      {
        slug: 'mortadella',
        name: 'Panino Mortadella',
        desc: 'Mortadella di Bologna e stracciatella pugliese.',
        img: cutPanino,
        ingredients: ['Mortadella', 'Stracciatella'],
      },
      {
        slug: 'crudo',
        name: 'Panino Crudo',
        desc: 'Prosciutto crudo San Daniele e burrata.',
        img: cutPanino,
        ingredients: ['Prosciutto crudo', 'Burrata'],
      },
      {
        slug: 'vegetariano',
        name: 'Panino Vegetariano',
        desc: 'Hummus, verdure grigliate, rucola.',
        img: cutPanino,
        ingredients: ['Hummus', 'Verdure', 'Rucola'],
      },
      {
        slug: 'tonno-cipolla',
        name: 'Panino Tonno e Cipolla',
        desc: 'Tonno, cipolla rossa di Tropea, olive nere.',
        img: cutPanino,
        ingredients: ['Tonno', 'Cipolla', 'Olive'],
      },
    ],
  },
  {
    slug: 'buffet',
    title: 'Buffet',
    desc: 'Selezione di finger food assortiti per aperitivi e ricevimenti.',
    cover: salatoImg,
    hero: cutPizzetta,
    products: [
      {
        slug: 'stuzzicheria',
        name: 'Stuzzicheria Mista',
        desc: 'Mini tartine, vol-au-vent, pizzette mignon.',
        img: cutPizzetta,
      },
      {
        slug: 'fritti',
        name: "Fritti d'Autore",
        desc: 'Arancini, crocchè, mozzarelle in carrozza.',
        img: cutPizzetta,
      },
      {
        slug: 'salumi',
        name: 'Tagliere di Salumi',
        desc: 'Selezione di salumi e formaggi lucani.',
        img: cutFocaccina,
      },
      {
        slug: 'verdure',
        name: 'Verdure in Pinzimonio',
        desc: 'Verdure di stagione e salse della casa.',
        img: cutFocaccina,
      },
    ],
  },
];

// ---------- DOLCE ----------
// "torte" is a special subcategory: it has its own sub-tree, not a flat product list.
export const dolceCategories: SubCategory[] = [
  {
    slug: 'mignon',
    title: 'Mignon',
    desc: 'Selezione quotidiana di mignon di pasticceria, ognuno un piccolo gesto.',
    cover: dolceImg,
    hero: cutMignon,
    products: [
      {
        slug: 'rosa',
        name: 'Mignon Rosa',
        desc: 'Glassa rosata, foglia oro, frolla croccante.',
        img: cutMignon,
      },
      {
        slug: 'cioccolato',
        name: 'Mignon al Cioccolato',
        desc: 'Ganache fondente e frolla al cacao.',
        img: cutMignon,
      },
      {
        slug: 'frutta',
        name: 'Mignon alla Frutta',
        desc: 'Frutta fresca, crema chantilly, frolla.',
        img: cutMignon,
      },
      {
        slug: 'pistacchio',
        name: 'Mignon Pistacchio',
        desc: 'Crema di pistacchio di Bronte.',
        img: cutMignon,
      },
      {
        slug: 'lampone',
        name: 'Mignon al Lampone',
        desc: 'Confettura naturale di lampone.',
        img: cutMignon,
      },
      {
        slug: 'vaniglia',
        name: 'Mignon Vaniglia',
        desc: 'Bourbon del Madagascar, panna fresca.',
        img: cutMignon,
      },
    ],
  },
  {
    slug: 'biscotti',
    title: 'Biscotti',
    desc: "Biscotteria secca: mandorle, nocciole, frutta candita. Per la colazione e l'accompagnamento.",
    cover: dolceImg,
    hero: cutBiscotto,
    products: [
      {
        slug: 'mandorle',
        name: 'Biscotti alle Mandorle',
        desc: 'Mandorle intere e zucchero a velo.',
        img: cutBiscotto,
        ingredients: ['Mandorle'],
      },
      {
        slug: 'nocciole',
        name: 'Biscotti alle Nocciole',
        desc: 'Nocciole Piemonte IGP.',
        img: cutBiscotto,
        ingredients: ['Nocciole IGP'],
      },
      {
        slug: 'cantucci',
        name: 'Cantucci della Casa',
        desc: 'Ricetta toscana rivisitata.',
        img: cutBiscotto,
        ingredients: ['Mandorle', 'Vino dolce'],
      },
      {
        slug: 'frollini',
        name: 'Frollini al Burro',
        desc: 'Burro francese e farina selezionata.',
        img: cutBiscotto,
      },
      {
        slug: 'amaretti',
        name: 'Amaretti Morbidi',
        desc: 'Mandorle dolci e amare in equilibrio.',
        img: cutBiscotto,
      },
      {
        slug: 'baci-dama',
        name: 'Baci di Dama',
        desc: 'Due frollini, una nuvola di cioccolato.',
        img: cutBiscotto,
      },
    ],
  },
  {
    slug: 'gelato',
    title: 'Gelato',
    desc: 'Gelato artigianale. Materie prime selezionate, produzione giornaliera.',
    cover: dolceImg,
    hero: gelato,
    products: [
      {
        slug: 'fior-di-latte',
        name: 'Fior di Latte',
        desc: 'Solo latte fresco e zucchero.',
        img: gelato,
      },
      {
        slug: 'pistacchio',
        name: 'Pistacchio di Bronte',
        desc: 'Pasta pura di pistacchio siciliano.',
        img: gelato,
      },
      {
        slug: 'cioccolato',
        name: 'Cioccolato Monorigine',
        desc: 'Cacao 70% del Sud America.',
        img: gelato,
      },
      {
        slug: 'nocciola',
        name: 'Nocciola',
        desc: 'Piemonte IGP, praliné fatto in casa.',
        img: gelato,
      },
      {
        slug: 'frutti-bosco',
        name: 'Frutti di Bosco',
        desc: 'Sorbetto naturale, senza aromi aggiunti.',
        img: gelato,
      },
      {
        slug: 'limone',
        name: 'Limone di Sorrento',
        desc: 'Sorbetto al limone IGP.',
        img: gelato,
      },
    ],
  },
  {
    slug: 'torte',
    title: 'Torte',
    desc: 'Cake design e creazioni su misura. Sotto-pagina dedicata con categorie per occasione.',
    cover: torteImg,
    hero: cake1,
    products: [], // handled separately via torteCategories
  },
  {
    slug: 'cioccolatini',
    title: 'Cioccolatini',
    desc: 'Praline e tavolette di cioccolato monorigine, lavorate a mano.',
    cover: dolceImg,
    hero: cutCioccolatino,
    products: [
      {
        slug: 'fondente',
        name: 'Praline Fondenti',
        desc: 'Ganache 70% e foglia oro.',
        img: cutCioccolatino,
      },
      {
        slug: 'gianduja',
        name: 'Gianduja',
        desc: 'Cioccolato al latte e nocciola Piemonte IGP.',
        img: cutCioccolatino,
      },
      {
        slug: 'agrumi',
        name: 'Praline agli Agrumi',
        desc: 'Scorza candita di arancia e limone.',
        img: cutCioccolatino,
      },
      {
        slug: 'caramello',
        name: 'Caramello Salato',
        desc: 'Caramello al fior di sale di Cervia.',
        img: cutCioccolatino,
      },
      {
        slug: 'tartufo',
        name: 'Tartufi al Cacao',
        desc: 'Cuore morbido, esterno polveroso.',
        img: cutCioccolatino,
      },
      {
        slug: 'tavoletta',
        name: 'Tavoletta Monorigine',
        desc: 'Cacao venezuelano 75%.',
        img: cutCioccolatino,
      },
    ],
  },
  {
    slug: 'monoporzioni',
    title: 'Monoporzioni',
    desc: 'Piccole architetture di gusto. Un solo morso, una sola voce.',
    cover: dolceImg,
    hero: cutMonoporzione,
    products: [
      {
        slug: 'fondente',
        name: 'Fondente al Lampone',
        desc: 'Glassa specchio, cuore di lampone.',
        img: cutMonoporzione,
      },
      {
        slug: 'vaniglia-frutti',
        name: 'Vaniglia e Frutti Rossi',
        desc: 'Bavarese alla vaniglia, frutti rossi freschi.',
        img: cutMonoporzione,
      },
      {
        slug: 'pistacchio',
        name: 'Pistacchio e Cioccolato',
        desc: 'Croccante di pistacchio, ganache fondente.',
        img: cutMonoporzione,
      },
      {
        slug: 'caramello',
        name: 'Caramello e Nocciola',
        desc: 'Praliné di nocciola e caramello fondente.',
        img: cutMonoporzione,
      },
      {
        slug: 'agrumi',
        name: 'Agrumi',
        desc: 'Cremoso di limone e arancia di Sicilia.',
        img: cutMonoporzione,
      },
      {
        slug: 'tiramisu',
        name: "Tiramisù d'Autore",
        desc: 'Mascarpone fresco e savoiardo della casa.',
        img: cake3,
      },
    ],
  },
];

// ---------- TORTE: categories by occasion ----------
export type TortaCategory = {
  slug: string;
  title: string;
  desc: string;
  cover: string;
  cakes: Product[];
};

export const torteCategories: TortaCategory[] = [
  {
    slug: 'compleanno',
    title: 'Compleanno',
    desc: "Creazioni per celebrare ogni anno. Dal classico al cake design d'autore.",
    cover: cake2,
    cakes: [
      {
        slug: 'fondente-bday',
        name: 'Fondente',
        desc: 'Glassa specchio al cacao, frutti rossi.',
        img: cake2,
      },
      {
        slug: 'vaniglia-bday',
        name: 'Vaniglia & Lampone',
        desc: 'Pan di Spagna alla vaniglia, cuore di lampone.',
        img: cake1,
      },
      {
        slug: 'cioccolato-bday',
        name: 'Cioccolato Trionfo',
        desc: 'Tre cioccolati e ganache fondente.',
        img: cake3,
      },
    ],
  },
  {
    slug: 'comunione',
    title: 'Comunione',
    desc: 'Torte eleganti e luminose per un giorno di luce.',
    cover: cake1,
    cakes: [
      {
        slug: 'ametista-c',
        name: 'Ametista',
        desc: 'Pasta di zucchero bianca, foglia oro, due piani.',
        img: cake1,
      },
      {
        slug: 'luna-c',
        name: 'Luna',
        desc: 'Glassa avorio, decoro a fiore di mandorlo.',
        img: cake1,
      },
    ],
  },
  {
    slug: 'cresima',
    title: 'Cresima',
    desc: 'Linee pulite e simboli misurati per la cresima.',
    cover: cake1,
    cakes: [
      {
        slug: 'colomba-cr',
        name: 'Colomba',
        desc: 'Velo bianco, dettaglio dorato.',
        img: cake1,
      },
      {
        slug: 'spirito-cr',
        name: 'Spirito',
        desc: 'Drappi di pasta di zucchero, fiamma in oro.',
        img: cake1,
      },
    ],
  },
  {
    slug: 'battesimo',
    title: 'Battesimo',
    desc: 'Toni pastello e dolcezza per il primo dei giorni.',
    cover: cake1,
    cakes: [
      {
        slug: 'nuvola-b',
        name: 'Nuvola Rosa',
        desc: 'Glassa rosata, perline di zucchero.',
        img: cake1,
      },
      {
        slug: 'nuvola-azzurra-b',
        name: 'Nuvola Azzurra',
        desc: "Glassa celeste, stelline d'argento.",
        img: cake1,
      },
    ],
  },
  {
    slug: 'matrimonio',
    title: 'Matrimonio',
    desc: 'Torte nuziali a più piani. Ogni dettaglio, una promessa.',
    cover: cake1,
    cakes: [
      {
        slug: 'white-w',
        name: 'White Cascade',
        desc: 'Tre piani in pasta di zucchero, cascata floreale.',
        img: cake1,
      },
      {
        slug: 'gold-w',
        name: 'Gold Leaf',
        desc: 'Glassa avorio, applicazioni in foglia oro.',
        img: cake1,
      },
      {
        slug: 'naked-w',
        name: 'Naked Cake',
        desc: 'Pan di Spagna a vista, frutti rossi naturali.',
        img: cake2,
      },
    ],
  },
  {
    slug: 'anniversario',
    title: 'Anniversario',
    desc: 'Per celebrare i numeri che contano.',
    cover: cake2,
    cakes: [
      {
        slug: 'rosso-a',
        name: 'Rosso Rubino',
        desc: 'Velvet rosso e ganache al cioccolato.',
        img: cake3,
      },
      {
        slug: 'oro-a',
        name: 'Oro',
        desc: 'Glassa avorio e decoro in foglia oro.',
        img: cake1,
      },
    ],
  },
  {
    slug: 'cake-design',
    title: 'Cake Design',
    desc: 'Creazioni scultoree, fuori dagli schemi.',
    cover: cake1,
    cakes: [
      {
        slug: 'ametista-cd',
        name: 'Ametista',
        desc: 'Architettura su due piani, geode in zucchero.',
        img: cake1,
      },
      {
        slug: 'tiramira-cd',
        name: 'Tiramira',
        desc: 'Reinterpretazione scultorea del tiramisù.',
        img: cake3,
      },
      {
        slug: 'fondente-cd',
        name: 'Fondente',
        desc: 'Glassa specchio nera, frutti rossi sospesi.',
        img: cake2,
      },
    ],
  },
];

// ---------- GUSTI (sapori per torte personalizzate) ----------
export const flavours = [
  {
    name: 'Pistacchio e Lampone',
    img: flavPistacchio,
    desc: 'Bronte e frutti rossi freschi, in equilibrio.',
  },
  {
    name: 'Red Velvet',
    img: flavRedVelvet,
    desc: 'Cacao morbido e crema al formaggio.',
  },
  {
    name: 'Cioccolato',
    img: flavCioccolato,
    desc: 'Cacao monorigine 70%, ganache vellutata.',
  },
  {
    name: 'Nocciola',
    img: flavNocciola,
    desc: 'Piemonte IGP, praliné fatto in casa.',
  },
  {
    name: 'Vaniglia',
    img: flavVaniglia,
    desc: 'Bourbon del Madagascar, crema chantilly.',
  },
  {
    name: 'Frutti di Bosco',
    img: flavFrutti,
    desc: 'Composta naturale, senza aromi aggiunti.',
  },
  {
    name: 'Chantilly',
    img: flavVaniglia,
    desc: 'Panna fresca e bacello di vaniglia.',
  },
  {
    name: 'Caramello Salato',
    img: flavNocciola,
    desc: 'Caramello al fior di sale di Cervia.',
  },
  { name: 'Agrumi', img: flavFrutti, desc: 'Limone IGP e arancia di Sicilia.' },
];

// ---------- HOMEPAGE OVERVIEW CARDS ----------
export const homeCategories = [
  {
    slug: 'dolce',
    title: 'Dolce',
    desc: 'Mignon, biscotti, gelato, torte e cioccolateria.',
    image: dolceImg,
  },
  {
    slug: 'salato',
    title: 'Salato',
    desc: 'Pizzette, focaccine, rustici, panini, buffet.',
    image: salatoImg,
  },
  {
    slug: 'torte',
    title: 'Torte',
    desc: 'Cake design e creazioni su misura per ogni occasione.',
    image: torteImg,
    href: '/dolce/torte',
  },
  {
    slug: 'catering',
    title: 'Catering',
    desc: 'Eventi, ricorrenze e buffet aziendali.',
    image: cateringImg,
    href: '/catering',
  },
];

// Legacy alias (used by homepage hero block) — kept for compatibility
export const categories = homeCategories;

// ---------- SEASONAL — CMS-controlled ----------
// When this array is empty, the homepage seasonal section is hidden.
export type SeasonalProduct = Product & { season?: string };
export const seasonalProducts: SeasonalProduct[] = [
  // Example shape (empty by default — uncomment to surface section):
  // { slug: "panettone", name: "Panettone Tradizionale", desc: "Lievitazione naturale di 48 ore.", img: cookies, season: "Natale" },
];

// ---------- HOMEPAGE FEATURED ----------
export const cakes = torteCategories[6].cakes.slice(0, 3); // cake design picks

export const reviews = [
  {
    who: 'Maria L.',
    text: 'La pasticceria più elegante di Potenza. Ogni dettaglio è curato.',
  },
  {
    who: 'Giuseppe R.',
    text: 'Hanno preparato la torta del nostro matrimonio. Indimenticabile.',
  },
  {
    who: 'Elena P.',
    text: 'Catering aziendale impeccabile. Qualità senza compromessi.',
  },
  {
    who: 'Andrea C.',
    text: 'Gelato artigianale che ricorda quello di una volta.',
  },
];

// ---------- LOOKUP HELPERS ----------
export const findSalatoCategory = (slug: string) =>
  salatoCategories.find((c) => c.slug === slug);
export const findDolceCategory = (slug: string) =>
  dolceCategories.find((c) => c.slug === slug);
export const findTortaCategory = (slug: string) =>
  torteCategories.find((c) => c.slug === slug);
