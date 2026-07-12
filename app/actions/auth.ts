"use server";

import { prisma } from "@/lib/prisma";
import { compare } from "bcrypt-ts";
import { cookies } from "next/headers";

export async function loginAction(formData: FormData) {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  if (!email || !password) {
    return { success: false, error: "Будь ласка, заповніть усі поля." };
  }

  try {
    // 1. Шукаємо користувача в базі даних Neon
    const user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      return { success: false, error: "Неправильний email або пароль." };
    }

    // 2. Порівнюємо введений пароль із захешованим у базі
    const isPasswordValid = await compare(password, user.passwordHash);

    if (!isPasswordValid) {
      return { success: false, error: "Неправильний email або пароль." };
    }

    // 3. Записуємо роль та ID у куки (для спрощення використовуємо текстову сесію)
    // У продакшені тут зазвичай генерується JWT-токен
    const cookieStore = await cookies();
    
    cookieStore.set("session_user_role", user.role, {
      httpOnly: true, // Захист від XSS-атак (скрипти не зможуть вкрасти куку)
      secure: process.env.NODE_ENV === "production", // Працює тільки по HTTPS у продакшені
      maxAge: 60 * 60 * 24 * 7, // Кука живе 7 днів
      path: "/", // Доступна на всьому сайті
    });

    cookieStore.set("session_user_id", user.id, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 60 * 60 * 24 * 7,
      path: "/",
    });

    return { success: true, role: user.role };
  } catch (error) {
    console.error("Помилка авторизації:", error);
    return { success: false, error: "Сталася помилка на сервері." };
  }
}
