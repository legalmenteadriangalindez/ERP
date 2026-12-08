import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient as GeneratedTenantPrismaClient } from '../../../tenant/prisma/generated/client/client.js';

export { GeneratedTenantPrismaClient as TenantPrismaClient };

export function createTenantPrismaClient(connectionString: string): GeneratedTenantPrismaClient {
  const adapter = new PrismaPg({ connectionString });
  return new GeneratedTenantPrismaClient({ adapter });
}
