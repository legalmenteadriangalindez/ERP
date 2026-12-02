
import Joi from 'joi';
import { commonEnvironmentSchema } from './common.schema.js';

export const apiEnvironmentSchema = Joi.object({
  ...commonEnvironmentSchema,

  PORT: Joi.number()
    .integer()
    .min(1)
    .max(65535)
    .default(3000),

  API_PREFIX: Joi.string()
    .pattern(/^[a-zA-Z0-9/_-]+$/)
    .default('api/v1'),

  CORS_ORIGINS: Joi.string()
    .default('http://localhost:3000,http://localhost:5173'),

  SWAGGER_ENABLED: Joi.boolean()
    .default(false),
})
  .unknown(true);
