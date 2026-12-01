import { ConfigModule } from '@nestjs/config';
import { Module } from '@nestjs/common';
import Joi from 'joi';
import { resolve } from 'node:path';
import { HealthModule } from './health/health.module.js';

const localEnvFile = resolve(process.cwd(), '../../.env');

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      cache: true,
      envFilePath: localEnvFile,
      validationSchema: Joi.object({
        NODE_ENV: Joi.string().valid('development', 'test', 'production').default('development'),
        PORT: Joi.number().integer().min(1).max(65535).default(3000),
        API_PREFIX: Joi.string()
          .pattern(/^[a-zA-Z0-9/_-]+$/)
          .default('api/v1'),
        CORS_ORIGINS: Joi.string().default('http://localhost:3000,http://localhost:5173'),
        SWAGGER_ENABLED: Joi.boolean().default(false),
        LOG_LEVEL: Joi.string().valid('error', 'warn', 'log', 'debug', 'verbose').default('log'),
        DATABASE_URL: Joi.string()
          .pattern(/^postgres(ql)?:\/\//)
          .required(),
        POSTGRES_DB: Joi.string().required(),
        POSTGRES_USER: Joi.string().required(),
        POSTGRES_PASSWORD: Joi.string().required(),
        POSTGRES_PORT: Joi.number().integer().min(1).max(65535).default(5432),
      }).unknown(true),
    }),
    HealthModule,
  ],
})
export class AppModule {}
