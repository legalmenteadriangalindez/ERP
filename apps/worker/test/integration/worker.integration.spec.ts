import { describe, expect, it } from 'vitest';

describe('Worker application context', () => {
  it('initializes and closes cleanly without starting a fake job or queue', async () => {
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

    const { bootstrap } = await import('../../src/main.js');
    const worker = await bootstrap();
    expect(worker).toBeDefined();
    await expect(worker.close()).resolves.toBeUndefined();
  });
});
