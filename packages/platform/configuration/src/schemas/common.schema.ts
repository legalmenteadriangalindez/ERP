
import Joi from 'joi';

export const commonEnvironmentSchema = {
  NODE_ENV: Joi.string()
    .valid('development', 'test', 'production')
    .default('development'),

  LOG_LEVEL: Joi.string()
    .valid('error', 'warn', 'log', 'debug', 'verbose')
    .default('log'),

  DATABASE_URL: Joi.string()
    .uri({
      scheme: ['postgres', 'postgresql'],
    })
    .required(),

  POSTGRES_DB: Joi.string()
    .trim()
    .required(),

  POSTGRES_USER: Joi.string()
    .trim()
    .required(),

  POSTGRES_PASSWORD: Joi.string()
    .required(),

  POSTGRES_PORT: Joi.number()
    .integer()
    .min(1)
    .max(65535)
    .default(5432),
};
