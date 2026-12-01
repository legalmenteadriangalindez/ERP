import type { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';

describe('API bootstrap and health endpoint', () => {
  let app: INestApplication;

  beforeAll(async () => {
    Object.assign(process.env, {
      NODE_ENV: 'test',
      PORT: '3000',
      API_PREFIX: 'api/v1',
      CORS_ORIGINS: 'http://localhost:3000',
      SWAGGER_ENABLED: 'false',
      LOG_LEVEL: 'error',
      DATABASE_URL: 'postgresql://test:test@localhost:5432/test?schema=public',
      POSTGRES_DB: 'test',
      POSTGRES_USER: 'test',
      POSTGRES_PASSWORD: 'test',
      POSTGRES_PORT: '5432',
    });

    const { createApiApplication } = await import('../../src/main.js');
    app = await createApiApplication();
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('serves GET /api/v1/health without requiring a database connection', async () => {
    await request(app.getHttpServer())
      .get('/api/v1/health')
      .expect(200)
      .expect(({ body }) => {
        expect(body).toMatchObject({ status: 'ok', service: 'api' });
        expect(new Date(body.timestamp).toString()).not.toBe('Invalid Date');
      });
  });
});
