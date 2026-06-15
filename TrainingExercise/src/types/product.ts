export interface Product {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  price: number;
  categoryId: string;
  ingredients: string;
  allergens: string;
  isSeasonal: boolean;
  available: boolean;
  madeToOrder: boolean;
  lastUpdated?: string;
}
