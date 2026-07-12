"use server";

import { prisma } from "@/lib/prisma";
import { cookies } from "next/headers";

// 🛡️ ДОПОМІЖНА ФУНКЦІЯ ПЕРЕВІРКИ ПРАВ АДМІНА
async function checkAdminAuth() {
  const cookieStore = await cookies();
  const userRole = cookieStore.get("session_user_role")?.value;
  const userId = cookieStore.get("session_user_id")?.value;
  return userId && userRole === "ADMIN";
}

// 1. ДІЯ: БАН / РОЗБАН КОРИСТУВАЧА ЧЕРЕЗ СТАТУС В NEON
export async function toggleBanUserAction(userId: string) {
  try {
    if (!(await checkAdminAuth())) {
      return { success: false, error: "Access denied! Only for admins." };
    }

    // 🔥 ВИПРАВЛЕНО: Безпечний спред для сумісності зі старим кешем типів Prisma
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: { 
        name: true, 
        email: true,
        ...({ isBanned: true } as any)
      }
    });

    if (!user) return { success: false, error: "User not found." };

    // 🔥 ВИПРАВЛЕНО: Безпечний спред для оновлення стовпця булевого статусу
    const updatedUser = await prisma.user.update({
      where: { id: userId },
      data: { 
        ...({ isBanned: !(user as any).isBanned } as any)
      } as any
    });

    const currentBanStatus = (updatedUser as any).isBanned;

    return {
      success: true,
      isBanned: currentBanStatus,
      message: currentBanStatus
        ? `User ${user.name || user.email} successfully banned in the system!`
        : `User ${user.name || user.email} successfully unbanned!`
    };
  } catch (error) {
    console.error(error);
    return { success: false, error: "Internal server error during ban status toggle." };
  }
}

// 2. ДІЯ: НАЗАВЖДИ ВИДАЛЕННЯ АКАУНТУ З БАЗИ NEON
export async function deleteUserAction(userId: string) {
  try {
    if (!(await checkAdminAuth())) {
      return { success: false, error: "Access denied!" };
    }

    const user = await prisma.user.findUnique({ where: { id: userId } });
    if (!user) return { success: false, error: "User not found." };

    await prisma.user.delete({ where: { id: userId } });

    return { success: true, message: "User account permanently deleted from Marketo platform!" };
  } catch (error) {
    console.error(error);
    return { success: false, error: "Failed to delete user. Active relations might exist." };
  }
}

