"use server";

import { prisma } from "@/lib/prisma";
import { cookies } from "next/headers";

export async function verifyShopAction(shopId: string) {
  try {
    const cookieStore = await cookies();
    const userRole = cookieStore.get("session_user_role")?.value;
    const userId = cookieStore.get("session_user_id")?.value;

    // Захист запиту від звичайних користувачів
    if (!userId || userRole !== "ADMIN") {
      return { success: false, error: "Доступ заборонено! Тільки для адміністраторів." };
    }

    // 1. Знаходимо поточний статус магазину
    const shop = await prisma.shop.findUnique({
      where: { id: shopId },
      select: { isVerified: true, name: true }
    });

    if (!shop) {
      return { success: false, error: "Крамницю не знайдено." };
    }

    // 2. Змінюємо статус верифікації на протилежний
    const updatedShop = await prisma.shop.update({
      where: { id: shopId },
      data: { isVerified: !shop.isVerified }
    });

    return { 
      success: true, 
      isVerified: updatedShop.isVerified,
      message: updatedShop.isVerified 
        ? `Крамницю "${shop.name}" успішно верифіковано в Neon Postgres!` 
        : `Крамницю "${shop.name}" успішно заблоковано!`
    };

  } catch (error) {
    console.error("Помилка верифікації крамниці:", error);
    return { success: false, error: "Внутрішня помилка сервера при збереженні." };
  }
}
