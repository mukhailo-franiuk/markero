"use server";

import { prisma } from "@/lib/prisma";
import { cookies } from "next/headers";

export async function updatePlanAction(targetPlan: "FREE" | "MINI" | "PRO") {
  try {
    const cookieStore = await cookies();
    const userId = cookieStore.get("session_user_id")?.value;

    if (!userId) {
      return { success: false, error: "Сесія вичерпана. Увійдіть знову." };
    }

    // 1. Знаходимо магазин, що належить продавцю
    const shop = await prisma.shop.findUnique({
      where: { userId },
      select: { id: true, name: true, plan: true }
    });

    if (!shop) {
      return { success: false, error: "У вас немає зареєстрованої крамниці." };
    }

    if (shop.plan === targetPlan) {
      return { success: false, error: "Цей тарифний план вже активований!" };
    }

    // 2. Оновлюємо тариф у базі Neon
    await prisma.shop.update({
      where: { id: shop.id },
      data: { plan: targetPlan }
    });

    const planNames = { FREE: "FREE", MINI: "MINI", PRO: "PRO" };
    return { success: true, message: `Тариф ${planNames[targetPlan]} успішно активовано!` };
  } catch (error) {
    console.error("Помилка оновлення тарифу:", error);
    return { success: false, error: "Сталася внутрішня помилка сервера." };
  }
}
