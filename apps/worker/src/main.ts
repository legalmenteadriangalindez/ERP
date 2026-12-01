import { ConfigService } from '@nestjs/config';
import { Logger } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { AppModule } from './app.module.js';
import { getNestLogLevels } from './common/logging/log-levels.js';

export async function bootstrap() {
  const app = await NestFactory.createApplicationContext(AppModule, { bufferLogs: true });
  const config = app.get(ConfigService);

  app.useLogger(getNestLogLevels(config.get<string>('LOG_LEVEL')));
  app.enableShutdownHooks();
  Logger.log('Worker application context initialized', 'WorkerBootstrap');

  return app;
}

const currentFile = fileURLToPath(import.meta.url);
if (process.argv[1] && resolve(process.argv[1]) === currentFile) {
  void bootstrap().catch((error: unknown) => {
    const logger = new Logger('WorkerBootstrap');
    logger.error('Worker startup failed', error instanceof Error ? error.stack : String(error));
    process.exitCode = 1;
  });
}
