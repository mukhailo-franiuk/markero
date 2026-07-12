"use server";

import { prisma } from "@/lib/prisma";
import { cookies } from "next/headers";
import { put } from "@vercel/blob";

export async function updateProfileAction(formData: FormData) {
  const name = formData.get("name") as string;
  const phone = formData.get("phone") as string;
  const email = formData.get("email") as string;
  const avatarFile = formData.get("avatarFile") as File | null;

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

    // 2. ЗАВАНТАЖЕННЯ АВАТАРА В VERCEL BLOB
    let uploadedImageUrl: string | null = null;

    if (avatarFile && avatarFile.size > 0) {
      if (avatarFile.size > 2 * 1024 * 1024) {
        return { success: false, error: "Розмір фото не повинен перевищувати 2 МБ!" };
      }

      const blob = await put(`avatars/${userId}-${Date.now()}-${avatarFile.name}`, avatarFile, {
        access: "public",
      });
      uploadedImageUrl = blob.url;
    }

    // 3. ОНОВЛЕННЯ В БАЗІ NEON ЧЕРЕЗ PRISMA
    // Імя поля змінено на avatarBlob, а текст конвертується в бінарний Buffer
    const updatedUser = await prisma.user.update({
      where: { id: userId },
      data: {
        name,
        email,
        phone: phone || null,
        ...(uploadedImageUrl && { avatarBlob: Buffer.from(uploadedImageUrl) }),
      },
    });

    // 4. ОНОВЛЕННЯ СЕСІЙНИХ КУКІВ ДЛЯ НОВОЇ ПОШТИ
    cookieStore.set("session_user_role", updatedUser.role, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 60 * 60 * 24 * 7,
      path: "/",
    });

    return { success: true, message: "Ваш профіль та аватар успішно оновлено!" };
  } catch (error) {
    console.error("Помилка оновлення профілю:", error);
    return { success: false, error: "Сталася внутрішня посилання на сервері." };
  }
}

