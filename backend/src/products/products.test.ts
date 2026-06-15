import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Test } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { ProductsController } from './products.controller';
import { ProductsService } from './products.service';
import type { ProductRow } from './entities/product-row';

async function buildApp(service: ProductsService): Promise<INestApplication> {
  const moduleFixture = await Test.createTestingModule({
    controllers: [ProductsController],
    providers: [{ provide: ProductsService, useValue: service }],
  }).compile();

  const app = moduleFixture.createNestApplication();
  await app.init();
  return app;
}

test('GET /products returns public list', async () => {
  const rows: ProductRow[] = [
    {
      id: 'torta-1',
      name: 'Torta prova',
      description: 'Descrizione',
      image_url: 'https://example.com/a.jpg',
      price: '12.50',
      category_id: 'torte',
      ingredients: 'Farina, uova',
      allergens: 'Glutine',
      is_seasonal: false,
      available: true,
      made_to_order: false,
      last_updated: new Date('2025-01-01T12:00:00.000Z'),
    },
  ];

  const mockService = {
    findAllPublic: async () => rows,
  } as unknown as ProductsService;

  const app = await buildApp(mockService);
  const response = await request(app.getHttpServer()).get('/products');

  assert.equal(response.statusCode, 200);
  assert.equal(
    response.headers['content-type'],
    'application/json; charset=utf-8',
  );
  assert.equal(response.body.products.length, 1);
  assert.equal(response.body.products[0].id, 'torta-1');

  await app.close();
});
