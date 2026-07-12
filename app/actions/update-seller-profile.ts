"use server";

import { prisma } from "@/lib/prisma";
import { cookies } from "next/headers";
import { put } from "@vercel/blob";
import { compare, hash } from "bcrypt-ts"; // Додано імпорти для безпечної роботи з паролями

export async function updateSellerProfileAction(formData: FormData) {
  const name = formData.get("name") as string;
  const phone = formData.get("phone") as string;
  const email = formData.get("email") as string;
  const avatarFile = formData.get("avatarFile") as File | null;

  // Отримуємо нові поля для редагування пароля продавця
  const currentPassword = formData.get("currentPassword") as string;
  const newPassword = formData.get("newPassword") as string;
  const confirmPassword = formData.get("confirmPassword") as string;

  if (!name || !email) {
    return { success: false, error: "Ім'я та Електронна пошта є обов'язковими для заповнення!" };
  }

  try {
    const cookieStore = await cookies();
    const userId = cookieStore.get("session_user_id")?.value;

    if (!userId) {
      return { success: false, error: "Сесія вичерпана. Будь ласка, увійдіть знову." };
    }

    // 1. ВАЛІДАЦІЯ КОРИСТУВАЧА ТА EMAIL
    const currentUser = await prisma.user.findUnique({ where: { id: userId } });
    if (!currentUser) return { success: false, error: "Користувача не знайдено." };

    if (email !== currentUser.email) {
      const emailInUse = await prisma.user.findUnique({ where: { email } });
      if (emailInUse) {
        return { success: false, error: "Цей Email вже використовується іншим акаунтом!" };
      }
    }

    // 2. БЕЗПЕЧНА ПЕРЕВІРКА ТА ХЕШУВАННЯ НОВОГО ПАРОЛЯ (ЯКЩО ВВЕДЕНО)
    let nextPasswordHash: string | undefined = undefined;

    if (currentPassword || newPassword || confirmPassword) {
      if (!currentPassword || !newPassword || !confirmPassword) {
        return { success: false, error: "Для зміни пароля необхідно заповнити всі три поля безпеки." };
      }

      if (newPassword.length < 6) {
        return { success: false, error: "Новий пароль має містити щонайменше 6 символів!" };
      }

      if (newPassword !== confirmPassword) {
        return { success: false, error: "Новий пароль та підтвердження не збігаються між собою." };
      }

      // Звіряємо введений поточний пароль із захешованим у базі Neon
      const isOldPasswordValid = await compare(currentPassword, currentUser.passwordHash);
      if (!isOldPasswordValid) {
        return { success: false, error: "Поточний пароль вказано неправильно!" };
      }

      // Перевіряємо, щоб новий пароль не збігався зі старим
      if (newPassword === currentPassword) {
        return { success: false, error: "Новий пароль не може бути ідентичним старому." };
      }

      // Хешуємо новий пароль для запису
      nextPasswordHash = await hash(newPassword, 10);
    }

    // 3. ЗАВАНТАЖЕННЯ АВАТАРА В VERCEL BLOB
    let uploadedImageUrl: string | null = null;

    if (avatarFile && avatarFile.size > 0) {
      if (avatarFile.size > 2 * 1024 * 1024) {
        return { success: false, error: "Розмір фото не повинен перевищувати 2 МБ!" };
      }

      const blob = await put(`avatars/sellers/${userId}-${Date.now()}-${avatarFile.name}`, avatarFile, {
        access: "public",
      });
      uploadedImageUrl = blob.url;
    }

    // 4. ОНОВЛЕННЯ В БАЗІ NEON ЧЕРЕЗ PRISMA
    const updatedUser = await prisma.user.update({
      where: { id: userId },
      data: {
        name,
        email,
        phone: phone || null,
        // Оновлюємо пароль тільки у разі успішного проходження валідації
        ...(nextPasswordHash && { passwordHash: nextPasswordHash }),
        ...(uploadedImageUrl && { avatarBlob: Buffer.from(uploadedImageUrl) }),
      },
    });

    // 5. ОНОВЛЕННЯ СЕСІЇ
    cookieStore.set("session_user_role", updatedUser.role, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 60 * 60 * 24 * 7,
      path: "/",
    });

    return { 
      success: true, 
      message: nextPasswordHash 
        ? "Особисті дані та пароль акаунту успішно оновлено!" 
        : "Ваші персональні дані успішно оновлено!" 
    };

  } catch (error) {
    console.error("Помилка оновлення профілю продавця:", error);
    return { success: false, error: "Сталася внутрішня помилка сервера при збереженні." };
  }
}
