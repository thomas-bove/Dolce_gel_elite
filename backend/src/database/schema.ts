/** Idempotent migration: remove legacy courses table; create Dolcegel schema. */
export const MIGRATION_SQL = `
DROP TABLE IF EXISTS courses CASCADE;

CREATE TABLE IF NOT EXISTS categories (
  id text PRIMARY KEY,
  name text NOT NULL,
  sort_order int NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS products (
  id text PRIMARY KEY,
  name text NOT NULL,
  description text NOT NULL,
  image_url text NOT NULL,
  price numeric(10,2) NOT NULL,
  category_id text NOT NULL REFERENCES categories(id),
  ingredients text NOT NULL DEFAULT '',
  allergens text NOT NULL DEFAULT '',
  is_seasonal boolean NOT NULL DEFAULT false,
  available boolean NOT NULL DEFAULT true,
  made_to_order boolean NOT NULL DEFAULT false,
  last_updated timestamptz NOT NULL DEFAULT now()
);

INSERT INTO categories (id, name, sort_order) VALUES
  ('torte', 'Torte', 1),
  ('gelati', 'Gelati', 2),
  ('mignon', 'Mignon', 3),
  ('colazione', 'Colazione', 4),
  ('stagionale', 'Stagionale', 5),
  ('frutta-realistica', 'Frutta realistica', 0)
ON CONFLICT (id) DO NOTHING;

DELETE FROM products WHERE id IN (
  'millefoglie-vaniglia',
  'semifreddo-pistacchio',
  'praline-fondente',
  'cornetto-lievito-madre'
);

INSERT INTO products (
  id, name, description, image_url, price, category_id,
  ingredients, allergens, is_seasonal, available, made_to_order, last_updated
) VALUES
(
  'frutta-pera',
  'Pera',
  'Frutta realistica — dolce ispirato alla pera, con croccantezza esterna e un interno morbido e avvolgente che racchiude il vero frutto.',
  '/products/frutta-pera.png',
  6.50,
  'frutta-realistica',
  'Cioccolato, pasta di zucchero, ripieno alla pera, aromi naturali.',
  'Può contenere latte, frutta a guscio, glutine, uova.',
  false,
  true,
  false,
  now()
),
(
  'frutta-ciliegia',
  'Ciliegia',
  'Frutta realistica — un dolce dalle sembianze di ciliegia, caratterizzato da una consistenza morbida e vellutata, con un cuore dal gusto fruttato.',
  '/products/frutta-ciliegia.png',
  6.50,
  'frutta-realistica',
  'Cioccolato, ganache, confettura di frutta, coloranti naturali.',
  'Può contenere latte, frutta a guscio, glutine, uova.',
  false,
  true,
  false,
  now()
),
(
  'frutta-mela',
  'Mela',
  'Frutta realistica — ispirata al frutto nella sua forma più autentica. Un interno delicato che esalta la sua naturale freschezza.',
  '/products/frutta-mela.png',
  6.50,
  'frutta-realistica',
  'Cioccolato, mousse al melo verde, gelatina di mela, aromi.',
  'Può contenere latte, frutta a guscio, glutine, uova.',
  false,
  true,
  false,
  now()
),
(
  'frutta-cocco-esotico',
  'Cocco esotico',
  'Frutta realistica — noce di cocco di cioccolato che racchiude un cuore di ananas fresco e vibrante, croccante fuori, morbido dentro.',
  '/products/frutta-cocco-esotico.png',
  7.50,
  'frutta-realistica',
  'Cioccolato, ananas, cocco, crema, zucchero.',
  'Può contenere latte, frutta a guscio, glutine, uova.',
  false,
  true,
  false,
  now()
),
(
  'panettone-artigianale',
  'Panettone classico milanese',
  'Alveolatura aerea, canditi d''arancia a pezzi generosi, uvetta sultanina al rum, burro a valle. Lievitazione naturale di trentasei ore: il Natale che profuma dalla strada.',
  'https://picsum.photos/seed/panettone-artigianale/600/600',
  58.00,
  'stagionale',
  'Farina 00, burro, uova, zucchero, lievito madre, canditi, uvetta, burro di cacao.',
  'Glutine, uova, latte, frutta a guscio. Contiene alcol.',
  true,
  true,
  true,
  now()
),
(
  'cheesecake-limone-timo',
  'Cheesecake al limone e timo',
  'Base biscottata al burro, crema di formaggio fresco, curd al limone di Sorrento IGP e foglioline di timo fresco. Acidità luminosa e erbe aromatiche — un equilibrio da laboratorio.',
  'https://picsum.photos/seed/cheesecake-limone-timo/600/600',
  38.00,
  'torte',
  'Formaggio fresco, panna, burro, biscotti, limone, zucchero, timo, gelatina.',
  'Glutine, latte, uova.',
  false,
  true,
  false,
  now()
),
(
  'gelato-stracciatella',
  'Gelato stracciatella fiorentina',
  'Fior di latte cremoso, scaglie di cioccolato fondente che si rompono sotto i denti. Pastorizzazione lenta, poche materie prime, temperatura perfetta — il gelato come lo intendevano i maestri.',
  'https://picsum.photos/seed/gelato-stracciatella/600/600',
  5.50,
  'gelati',
  'Latte intero, panna, zucchero, cioccolato fondente, vaniglia.',
  'Latte, soia.',
  false,
  true,
  false,
  now()
),
(
  'cannolo-siciliano',
  'Cannolo siciliano su ordinazione',
  'Guscio fritto al momento, ripieno di ricotta di pecora leggermente zuccherata e scorza d''arancia. Su ordinazione perché la fragranza non ammette compromessi — ventiquattro ore di attesa che valgono ogni secondo.',
  'https://picsum.photos/seed/cannolo-siciliano/600/600',
  7.90,
  'mignon',
  'Ricotta di pecora, farina, vino marsala, zucchero, cioccolato, arancia candita, pistacchio.',
  'Glutine, latte, uova. Contiene alcol.',
  false,
  true,
  true,
  now()
),
(
  'sacher-dolcegel',
  'Torta Sacher Dolcegel',
  'Biscuit umido al cacao, confettura di albicocca Valle d''Aosta, glassa a specchio fondente. Austriaca d''origine, milanese d''animo — servita a temperatura ambiente con panna montata a parte.',
  'https://picsum.photos/seed/sacher-dolcegel/600/600',
  45.00,
  'torte',
  'Cacao, burro, uova, zucchero, farina, albicocca, cioccolato fondente, panna.',
  'Glutine, uova, latte, frutta a guscio.',
  false,
  true,
  false,
  now()
),
(
  'baba-rhum',
  'Babà al rum',
  'Lievitazione soffice, bagna generosa al rum agricolo delle Antille, glassa lucida. Un classico napoletano che qui incontra la sobrietà del nord — senza perdere un grammo di generosità.',
  'https://picsum.photos/seed/baba-rhum/600/600',
  6.50,
  'mignon',
  'Farina, uova, burro, zucchero, rum, agrumi.',
  'Glutine, uova, latte. Contiene alcol.',
  false,
  true,
  false,
  now()
)
ON CONFLICT (id) DO NOTHING;

UPDATE products SET image_url = '/products/frutta-pera.png' WHERE id = 'frutta-pera';
UPDATE products SET image_url = '/products/frutta-ciliegia.png' WHERE id = 'frutta-ciliegia';
UPDATE products SET image_url = '/products/frutta-mela.png' WHERE id = 'frutta-mela';
UPDATE products SET image_url = '/products/frutta-cocco-esotico.png' WHERE id = 'frutta-cocco-esotico';
UPDATE products SET image_url = 'https://picsum.photos/seed/panettone-artigianale/600/600' WHERE id = 'panettone-artigianale';
UPDATE products SET image_url = 'https://picsum.photos/seed/cheesecake-limone-timo/600/600' WHERE id = 'cheesecake-limone-timo';
UPDATE products SET image_url = 'https://picsum.photos/seed/gelato-stracciatella/600/600' WHERE id = 'gelato-stracciatella';
UPDATE products SET image_url = 'https://picsum.photos/seed/cannolo-siciliano/600/600' WHERE id = 'cannolo-siciliano';
UPDATE products SET image_url = 'https://picsum.photos/seed/sacher-dolcegel/600/600' WHERE id = 'sacher-dolcegel';
UPDATE products SET image_url = 'https://picsum.photos/seed/baba-rhum/600/600' WHERE id = 'baba-rhum';
`;
