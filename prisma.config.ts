import "dotenv/config";
import { defineConfig, env } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  
  datasource: {
    url: env("DATABASE_URL"),
  },

  // Оновлений рядок сидування для Prisma 7 з використанням npx tsx
  migrations: {
    seed: "npx tsx prisma/seed.ts",
  },
});

