import { PrismaClient } from "@prisma/client";
import { neonConfig } from "@neondatabase/serverless";
import { PrismaNeon } from "@prisma/adapter-neon";
import ws from "ws";
import { hash } from "bcrypt-ts";

// Конфігуруємо підтримку WebSockets для Neon
neonConfig.webSocketConstructor = ws;

const connectionString = process.env.DATABASE_URL;

// Ініціалізуємо Prisma за допомогою глобального клієнта та нашого адаптера
const adapter = new PrismaNeon({ connectionString });
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log("🌱 Початок сидування бази даних...");

  const adminEmail = "admin@marketo.ua";
  const adminPassword = "SuperSecurePassword2026"; // Змініть на свій надійний пароль

  // 1. Перевіряємо, чи існує вже такий адміністратор
  const existingAdmin = await prisma.user.findUnique({
    where: { email: adminEmail },
  });

  if (existingAdmin) {
    console.log(`ℹ️ Адміністратор з email ${adminEmail} вже існує в базі даних.`);
    return;
  }

  // 2. Хешуємо пароль
  const passwordHash = await hash(adminPassword, 10);

  // 3. Створюємо головного адміністратора
  const admin = await prisma.user.create({
    data: {
      email: adminEmail,
      passwordHash,
      name: "Головний Адміністратор",
      role: "ADMIN",
    },
  });

  console.log(`✅ Адміністратора успішно створено!`);
  console.log(`📧 Email: ${admin.email}`);
  console.log(`🔑 Роль: ${admin.role}`);
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error("❌ Помилка під час сидування:", e);
    await prisma.$disconnect();
    process.exit(1);
  });
