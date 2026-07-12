import { PrismaClient } from "@prisma/client";
import { neonConfig } from "@neondatabase/serverless";
import { PrismaNeon } from "@prisma/adapter-neon";
import ws from "ws";

// 1. Конфігуруємо підтримку WebSockets для серверного середовища Next.js
neonConfig.webSocketConstructor = ws;

const connectionString = process.env.DATABASE_URL;

const createPrismaClient = () => {
  // 2. Замість "new Pool()" передаємо рядок підключення безпосередньо в адаптер.
  // Це повністю вирішує помилку невідповідності типів (PoolConfig error).
  const adapter = new PrismaNeon({ connectionString });
  
  // 3. Ініціалізуємо Prisma Client із новим сумісним адаптером
  return new PrismaClient({
    adapter,
  });
};

const globalForPrisma = globalThis as unknown as {
  prisma: ReturnType<typeof createPrismaClient> | undefined;
};

export const prisma = globalForPrisma.prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
