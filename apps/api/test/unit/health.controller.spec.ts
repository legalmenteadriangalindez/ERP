import { Test } from '@nestjs/testing';
import { describe, expect, it } from 'vitest';
import { HealthController } from '../../src/health/health.controller.js';

describe('HealthController', () => {
  it('returns an API liveness response without checking PostgreSQL', async () => {
    const moduleRef = await Test.createTestingModule({
      controllers: [HealthController],
    }).compile();
    const controller = moduleRef.get(HealthController);

    expect(controller.getHealth()).toMatchObject({
      status: 'ok',
      service: 'api',
    });

    await moduleRef.close();
  });
});
