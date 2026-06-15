import { Provider } from '@nestjs/common';
import pg from 'pg';

export const DATABASE_POOL = 'DATABASE_POOL';

export const databaseProvider: Provider = {
  provide: DATABASE_POOL,
  useFactory: () => {
    const { DATABASE_URL } = process.env;

    if (!DATABASE_URL) {
      throw new Error('DATABASE_URL environment variable is not set');
    }

    return new pg.Pool({
      connectionString: DATABASE_URL,
    });
  },
};
