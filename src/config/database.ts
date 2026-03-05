import { PrismaClient } from '@prisma/client';

const isDevelopment = process.env['NODE_ENV'] !== 'production';

const globalForPrisma = globalThis as unknown as { prisma: PrismaClient | undefined };

const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: isDevelopment ? ['query', 'info', 'warn', 'error'] : ['warn', 'error'],
  });

if (isDevelopment) {
  globalForPrisma.prisma = prisma;
}

export default prisma;
