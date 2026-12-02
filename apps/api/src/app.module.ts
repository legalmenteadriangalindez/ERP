
import { Module } from '@nestjs/common';

import {
  createConfigurationModule,
} from '@erp/configuration';

import { HealthModule } from './health/health.module.js';

@Module({
  imports: [
    createConfigurationModule('api'),
    HealthModule,
  ],
})
export class AppModule {}
