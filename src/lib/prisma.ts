import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as {
  prisma?: PrismaClient;
};

function getPrisma() {
  if (!globalForPrisma.prisma) {
    const options = process.env.DATABASE_URL
      ? { datasources: { db: { url: process.env.DATABASE_URL } } }
      : { log: [{ level: 'warn', emit: 'stdout' }] };

    globalForPrisma.prisma = new PrismaClient(options as any);
  }
  return globalForPrisma.prisma;
}

export const prisma = getPrisma();