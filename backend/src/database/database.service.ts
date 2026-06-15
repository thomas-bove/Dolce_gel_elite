import { Inject, Injectable, OnModuleInit } from '@nestjs/common';
import { Pool } from 'pg';
import { DATABASE_POOL } from './database.provider';
import { MIGRATION_SQL } from './schema';

@Injectable()
export class DatabaseService implements OnModuleInit {
  constructor(@Inject(DATABASE_POOL) private readonly pool: Pool) {}

  async onModuleInit(): Promise<void> {
    await this.pool.query(MIGRATION_SQL);
  }
}
