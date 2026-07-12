"use server";

import { prisma } from "@/lib/prisma";
import { cookies } from "next/headers";

// 1. ФУНКЦІЯ ТРАНСЛІТЕРАЦІЇ ДЛЯ АНГЛІЙСЬКИХ ПОСИЛАНЬ (SLUG)
function transliterate(text: string): string {
  const ukrToLat: Record<string, string> = {
    'а': 'a', 'б': 'b', 'в': 'v', 'г': 'h', 'ґ': 'g', 'д': 'd', 'е': 'e', 'є': 'ye',
    'ж': 'zh', 'з': 'z', 'и': 'y', 'і': 'i', 'ї': 'yi', 'й': 'y', 'к': 'k', 'л': 'l',
    'м': 'm', 'н': 'n', 'о': 'o', 'п': 'p', 'р': 'r', 'с': 's', 'т': 't', 'у': 'u',
    'ф': 'f', 'х': 'kh', 'ц': 'ts', 'ч': 'ch', 'ш': 'sh', 'щ': 'shch', 'ь': '',
    'ю': 'yu', 'я': 'ya'
  };

  return text
    .toLowerCase()
    .split('')
    .map(char => ukrToLat[char] !== undefined ? ukrToLat[char] : char)
    .join('')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

// 2. ДІЯ: СТВОРЕННЯ НОВОЇ КАТЕГОРІЇ (ОНОВЛЕНО ПІД EMOJI)
export async function createCategoryAction(formData: FormData) {
  const name = formData.get("name") as string;
  const emoji = formData.get("emoji") as string || null; // 🔥 Зчитуємо емодзі замість файлу

  if (!name) return { success: false, error: "Category name is required!" };

  try {
    const cookieStore = await cookies();
    if (cookieStore.get("session_user_role")?.value !== "ADMIN") {
      return { success: false, error: "Access denied!" };
    }

    const existingCategory = await prisma.category.findUnique({ where: { name: name.trim() } });
    if (existingCategory) return { success: false, error: "Category already exists!" };

    const uniqueSlug = `${transliterate(name)}-${Math.random().toString(36).substring(2, 6)}`;

    // 🔥 Записуємо поле emoji строго за вашою схемою Prisma
    await prisma.category.create({
      data: { 
        name: name.trim(), 
        slug: uniqueSlug, 
        emoji: emoji ? emoji.trim() : null 
      },
    });

    return { success: true, message: `Category "${name}" successfully created!` };
  } catch (error) {
    console.error(error);
    return { success: false, error: "Internal server error during creation." };
  }
}

// 3. ДІЯ: РЕДАГУВАННЯ КАТЕГОРІЇ (ОНОВЛЕНО ПІД EMOJI)
export async function updateCategoryAction(id: string, formData: FormData) {
  const name = formData.get("name") as string;
  const emoji = formData.get("emoji") as string || null; // 🔥 Зчитуємо емодзі замість файлу

  if (!name) return { success: false, error: "Name cannot be empty!" };

  try {
    const cookieStore = await cookies();
    if (cookieStore.get("session_user_role")?.value !== "ADMIN") {
      return { success: false, error: "Access denied!" };
    }

    const currentCategory = await prisma.category.findUnique({ where: { id } });
    if (!currentCategory) return { success: false, error: "Category not found." };

    const uniqueSlug = `${transliterate(name)}-${Math.random().toString(36).substring(2, 6)}`;

    // 🔥 Оновлюємо поле emoji строго за вашою схемою Prisma
    await prisma.category.update({
      where: { id },
      data: { 
        name: name.trim(), 
        slug: uniqueSlug,
        emoji: emoji ? emoji.trim() : null 
      },
    });

    return { success: true, message: "Category successfully updated!" };
  } catch (error) {
    console.error(error);
    return { success: false, error: "Internal server error during update." };
  }
}

// 4. ДІЯ: НАЗАВЖДИ ВИДАЛЕННЯ КАТЕГОРІЇ
export async function deleteCategoryAction(id: string) {
  try {
    const cookieStore = await cookies();
    if (cookieStore.get("session_user_role")?.value !== "ADMIN") {
      return { success: false, error: "Access denied!" };
    }

    const productsCount = await prisma.product.count({ where: { categoryId: id } });
    if (productsCount > 0) {
      return { 
        success: false, 
        error: `Catalog protection! Category contains active products. Relocate them first.` 
      };
    }

    await prisma.category.delete({ where: { id } });
    return { success: true, message: "Category successfully deleted from the system!" };
  } catch (error) {
    console.error(error);
    return { success: false, error: "Server error during deletion." };
  }
}
