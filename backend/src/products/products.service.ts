import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { Pool } from 'pg';
import { DATABASE_POOL } from '../database/database.provider';
import type { ProductRow } from './entities/product-row';

export interface CreateProductInput {
  id?: string;
  name: string;
  description: string;
  image_url: string;
  price: number;
  category_id: string;
  ingredients: string;
  allergens: string;
  is_seasonal: boolean;
  available: boolean;
  made_to_order: boolean;
}

export type UpdateProductInput = Partial<CreateProductInput> & { id?: never };

@Injectable()
export class ProductsService {
  constructor(@Inject(DATABASE_POOL) private readonly pool: Pool) {}

  async findAllPublic(): Promise<ProductRow[]> {
    const res = await this.pool.query<ProductRow>(
      `SELECT * FROM products WHERE available = true ORDER BY
        CASE id
          WHEN 'frutta-pera' THEN 1
          WHEN 'frutta-ciliegia' THEN 2
          WHEN 'frutta-mela' THEN 3
          WHEN 'frutta-cocco-esotico' THEN 4
          ELSE 100
        END,
        last_updated DESC`,
    );
    return res.rows;
  }

  async findByIdPublic(id: string): Promise<ProductRow> {
    const res = await this.pool.query<ProductRow>(
      `SELECT * FROM products WHERE id = $1 AND available = true`,
      [id],
    );
    if (res.rowCount === 0) {
      throw new NotFoundException();
    }
    const row = res.rows[0];
    if (!row) {
      throw new NotFoundException();
    }
    return row;
  }

  async findAllAdmin(): Promise<ProductRow[]> {
    const res = await this.pool.query<ProductRow>(
      `SELECT * FROM products ORDER BY
        CASE id
          WHEN 'frutta-pera' THEN 1
          WHEN 'frutta-ciliegia' THEN 2
          WHEN 'frutta-mela' THEN 3
          WHEN 'frutta-cocco-esotico' THEN 4
          ELSE 100
        END,
        last_updated DESC`,
    );
    return res.rows;
  }

  async findByIdAdmin(id: string): Promise<ProductRow> {
    const res = await this.pool.query<ProductRow>(
      `SELECT * FROM products WHERE id = $1`,
      [id],
    );
    if (res.rowCount === 0) {
      throw new NotFoundException();
    }
    const row = res.rows[0];
    if (!row) {
      throw new NotFoundException();
    }
    return row;
  }

  async create(input: CreateProductInput): Promise<ProductRow> {
    const id = input.id ?? this.slugId(input.name);
    const res = await this.pool.query<ProductRow>(
      `INSERT INTO products (
        id, name, description, image_url, price, category_id,
        ingredients, allergens, is_seasonal, available, made_to_order, last_updated
      ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11, now())
      RETURNING *`,
      [
        id,
        input.name,
        input.description,
        input.image_url,
        input.price,
        input.category_id,
        input.ingredients,
        input.allergens,
        input.is_seasonal,
        input.available,
        input.made_to_order,
      ],
    );
    const row = res.rows[0];
    if (!row) {
      throw new NotFoundException();
    }
    return row;
  }

  async update(id: string, patch: UpdateProductInput): Promise<ProductRow> {
    await this.findByIdAdmin(id);
    const fields: string[] = [];
    const values: unknown[] = [];
    let i = 1;
    const add = (col: string, val: unknown) => {
      fields.push(`${col} = $${i++}`);
      values.push(val);
    };
    if (patch.name !== undefined) add('name', patch.name);
    if (patch.description !== undefined) add('description', patch.description);
    if (patch.image_url !== undefined) add('image_url', patch.image_url);
    if (patch.price !== undefined) add('price', patch.price);
    if (patch.category_id !== undefined) add('category_id', patch.category_id);
    if (patch.ingredients !== undefined) add('ingredients', patch.ingredients);
    if (patch.allergens !== undefined) add('allergens', patch.allergens);
    if (patch.is_seasonal !== undefined) add('is_seasonal', patch.is_seasonal);
    if (patch.available !== undefined) add('available', patch.available);
    if (patch.made_to_order !== undefined)
      add('made_to_order', patch.made_to_order);
    if (fields.length === 0) {
      return this.findByIdAdmin(id);
    }
    fields.push(`last_updated = now()`);
    values.push(id);
    const res = await this.pool.query<ProductRow>(
      `UPDATE products SET ${fields.join(', ')} WHERE id = $${i} RETURNING *`,
      values,
    );
    const row = res.rows[0];
    if (!row) {
      throw new NotFoundException();
    }
    return row;
  }

  async remove(id: string): Promise<void> {
    const res = await this.pool.query(`DELETE FROM products WHERE id = $1`, [
      id,
    ]);
    if (res.rowCount === 0) {
      throw new NotFoundException();
    }
  }

  private slugId(name: string): string {
    const base = name
      .toLowerCase()
      .normalize('NFD')
      .replace(/\p{M}/gu, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')
      .slice(0, 40);
    const suffix = Math.random().toString(36).slice(2, 8);
    return `${base || 'prodotto'}-${suffix}`;
  }
}
