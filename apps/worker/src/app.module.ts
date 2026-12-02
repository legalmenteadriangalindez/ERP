
import { Module } from '@nestjs/common';

import {
  createConfigurationModule,
} from '@erp/configuration';

@Module({
  imports: [
    createConfigurationModule('worker'),
  ],
})
export class AppModule {}
