/** Row shape from PostgreSQL (snake_case). */
export interface ProductRow {
  id: string;
  name: string;
  description: string;
  image_url: string;
  price: string;
  category_id: string;
  ingredients: string;
  allergens: string;
  is_seasonal: boolean;
  available: boolean;
  made_to_order: boolean;
  last_updated: Date;
}
