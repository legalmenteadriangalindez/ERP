import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient as GeneratedControlPlanePrismaClient } from '../../../control-plane/prisma/generated/client/client.js';

export { GeneratedControlPlanePrismaClient as ControlPlanePrismaClient };

export function createControlPlanePrismaClient(connectionString: string): GeneratedControlPlanePrismaClient {
  const adapter = new PrismaPg({ connectionString });
  return new GeneratedControlPlanePrismaClient({ adapter });
}
