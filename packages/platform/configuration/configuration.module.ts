
import { ConfigModule } from '@nestjs/config';
import type { DynamicModule } from '@nestjs/common';

import { findWorkspaceEnvFile } from './config/env-file.js';
import { apiEnvironmentSchema } from './schemas/api.schema.js';
import { workerEnvironmentSchema } from './schemas/worker.schema.js';

export type ApplicationType = 'api' | 'worker';

export async function createConfigurationModule(
  application: ApplicationType,
): Promise<DynamicModule> {
  const validationSchema =
    application === 'api'
      ? apiEnvironmentSchema
      : workerEnvironmentSchema;

  return ConfigModule.forRoot({
    isGlobal: true,
    cache: true,

    envFilePath: findWorkspaceEnvFile(),

    validationSchema,

    validationOptions: {
      libraryOptions: {
        abortEarly: false,
        allowUnknown: true,
      },
    },
  });
}
