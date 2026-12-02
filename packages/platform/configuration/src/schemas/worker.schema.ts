
import Joi from 'joi';
import { commonEnvironmentSchema } from './common.schema.js';

export const workerEnvironmentSchema = Joi.object({
  ...commonEnvironmentSchema,
}).unknown(true);
