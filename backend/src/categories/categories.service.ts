import {
  ConflictException,
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Pool } from 'pg';
import { DATABASE_POOL } from '../database/database.provider';
import type { CategoryRow } from './entities/category-row';

@Injectable()
export class CategoriesService {
  constructor(@Inject(DATABASE_POOL) private readonly pool: Pool) {}

  async findAll(): Promise<CategoryRow[]> {
    const res = await this.pool.query<CategoryRow>(
      `SELECT * FROM categories ORDER BY sort_order ASC, name ASC`,
    );
    return res.rows;
  }

  async findById(id: string): Promise<CategoryRow> {
    const res = await this.pool.query<CategoryRow>(
      `SELECT * FROM categories WHERE id = $1`,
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

  async create(
    id: string,
    name: string,
    sort_order: number,
  ): Promise<CategoryRow> {
    const res = await this.pool.query<CategoryRow>(
      `INSERT INTO categories (id, name, sort_order) VALUES ($1, $2, $3) RETURNING *`,
      [id, name, sort_order],
    );
    const row = res.rows[0];
    if (!row) {
      throw new NotFoundException();
    }
    return row;
  }

  async update(
    id: string,
    patch: { name?: string; sort_order?: number },
  ): Promise<CategoryRow> {
    await this.findById(id);
    const fields: string[] = [];
    const values: unknown[] = [];
    let i = 1;
    if (patch.name !== undefined) {
      fields.push(`name = $${i++}`);
      values.push(patch.name);
    }
    if (patch.sort_order !== undefined) {
      fields.push(`sort_order = $${i++}`);
      values.push(patch.sort_order);
    }
    if (fields.length === 0) {
      return this.findById(id);
    }
    values.push(id);
    const res = await this.pool.query<CategoryRow>(
      `UPDATE categories SET ${fields.join(', ')} WHERE id = $${i} RETURNING *`,
      values,
    );
    const row = res.rows[0];
    if (!row) {
      throw new NotFoundException();
    }
    return row;
  }

  async remove(id: string): Promise<void> {
    try {
      const res = await this.pool.query(
        `DELETE FROM categories WHERE id = $1`,
        [id],
      );
      if (res.rowCount === 0) {
        throw new NotFoundException();
      }
    } catch (e: unknown) {
      const err = e as { code?: string };
      if (err.code === '23503') {
        throw new ConflictException(
          'Impossibile eliminare: esistono prodotti in questa categoria.',
        );
      }
      throw e;
    }
  }
}
