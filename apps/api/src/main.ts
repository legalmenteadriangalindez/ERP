import { ConfigService } from '@nestjs/config';
import { Logger, ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import helmet from 'helmet';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { AppModule } from './app.module.js';
import { AllExceptionsFilter } from './common/filters/all-exceptions.filter.js';
import { getNestLogLevels } from './common/logging/log-levels.js';

export async function createApiApplication() {
  const app = await NestFactory.create(AppModule, { bufferLogs: true });
  const config = app.get(ConfigService);
  const apiPrefix = (config.get<string>('API_PREFIX', 'api/v1') ?? 'api/v1').replace(
    /^\/+|\/+$/g,
    '',
  );
  const origins = (config.get<string>('CORS_ORIGINS', '') ?? '')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);
  const swaggerEnabled = config.get<boolean>('SWAGGER_ENABLED', false) ?? false;

  app.useLogger(getNestLogLevels(config.get<string>('LOG_LEVEL')));
  app.setGlobalPrefix(apiPrefix);
  app.enableCors({
    origin: origins.includes('*') ? '*' : origins,
    credentials: !origins.includes('*'),
  });
  app.use(
    helmet(
      swaggerEnabled
        ? {
            contentSecurityPolicy: {
              directives: {
                defaultSrc: ["'self'"],
                baseUri: ["'self'"],
                fontSrc: ["'self'", 'https:', 'data:'],
                formAction: ["'self'"],
                frameAncestors: ["'self'"],
                imgSrc: ["'self'", 'data:'],
                objectSrc: ["'none'"],
                scriptSrc: ["'self'", "'unsafe-inline'"],
                scriptSrcAttr: ["'none'"],
                styleSrc: ["'self'", "'unsafe-inline'"],
              },
            },
          }
        : undefined,
    ),
  );
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );
  app.useGlobalFilters(new AllExceptionsFilter());
  app.enableShutdownHooks();

  if (swaggerEnabled) {
    const swaggerConfig = new DocumentBuilder()
      .setTitle('ERP SaaS API')
      .setDescription('HTTP API for the ERP SaaS platform.')
      .setVersion('1.0.0')
      .build();
    const document = SwaggerModule.createDocument(app, swaggerConfig);
    SwaggerModule.setup(`${apiPrefix}/docs`, app, document);
  }

  return app;
}

export async function bootstrap() {
  const app = await createApiApplication();
  const config = app.get(ConfigService);
  const port = config.get<number>('PORT', 3000) ?? 3000;
  await app.listen(port);
  Logger.log(`API listening on port ${port}`, 'ApiBootstrap');
  return app;
}

const currentFile = fileURLToPath(import.meta.url);
if (process.argv[1] && resolve(process.argv[1]) === currentFile) {
  void bootstrap().catch((error: unknown) => {
    const logger = new Logger('ApiBootstrap');
    logger.error('API startup failed', error instanceof Error ? error.stack : String(error));
    process.exitCode = 1;
  });
}
