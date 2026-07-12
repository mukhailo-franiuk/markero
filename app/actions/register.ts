"use server";
import { prisma } from "@/lib/prisma"; 

import { hash } from "bcrypt-ts";
import { cookies } from "next/headers";

export async function registerAction(formData: FormData, selectedRole: "CUSTOMER" | "SELLER") {
  const name = formData.get("name") as string;
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  if (!name || !email || !password) {
    return { success: false, error: "Будь ласка, заповніть усі поля." };
  }

  try {
    // 1. Перевіряємо, чи вільний email
    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      return { success: false, error: "Користувач з таким Email вже існує." };
    }

    // 2. Хешуємо пароль
    const passwordHash = await hash(password, 10);

    // 3. Створюємо користувача в базі Neon
    // Якщо роль SELLER — паралельно створюємо порожню крамницю (Shop)
    const newUser = await prisma.user.create({
      data: {
        name,
        email,
        passwordHash,
        role: selectedRole,
        // Якщо це продавець, створюємо асоційовану крамницю за допомогою вкладеного запиту
        shop: selectedRole === "SELLER" ? {
          create: {
            name: `Крамниця ${name}`,
            slug: `shop-${Math.random().toString(36).substring(2, 9)}`,
            description: "Нова крамниця на платформі Marketo",
          }
        } : undefined
      },
    });

    // 4. Одразу авторизуємо користувача через безпечні куки
    const cookieStore = await cookies();
    
    cookieStore.set("session_user_role", newUser.role, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 60 * 60 * 24 * 7,
      path: "/",
    });

    cookieStore.set("session_user_id", newUser.id, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 60 * 60 * 24 * 7,
      path: "/",
    });

    return { success: true, role: newUser.role };
  } catch (error) {
    console.error("Помилка реєстрації:", error);
    return { success: false, error: "Сталася помилка на сервері під час реєстрації." };
  }
}
