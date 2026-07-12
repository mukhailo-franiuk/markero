"use server";

import { prisma } from "@/lib/prisma";
import { cookies } from "next/headers";
import { put } from "@vercel/blob";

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

export async function createProductAction(formData: FormData) {
  const title = formData.get("title") as string;
  const priceInput = formData.get("price") as string;
  const categoryId = formData.get("categoryId") as string;
  const description = formData.get("description") as string;
  const imageFiles = formData.getAll("images") as File[];

  if (!title || !priceInput || !categoryId || !description) {
    return { success: false, error: "Будь ласка, заповніть усі обов'язкові поля." };
  }

  const validImages = imageFiles.filter((file) => file.size > 0);
  if (validImages.length === 0) {
    return { success: false, error: "Будь ласка, завантажте хоча б одне фото для товарної галереї." };
  }

  try {
    const cookieStore = await cookies();
    const userId = cookieStore.get("session_user_id")?.value;
    const userRole = cookieStore.get("session_user_role")?.value;

    if (!userId) {
      return { success: false, error: "Помилка авторизації. Увійдіть знову." };
    }

    let finalShopId: string | null = null;
    let blobFolder = "admin-products";

    if (userRole === "SELLER") {
      const shop = await prisma.shop.findUnique({
        where: { userId },
        select: { id: true, plan: true }
      });

      if (!shop) {
        return { success: false, error: "У вас немає registered крамниці." };
      }

      finalShopId = shop.id;
      blobFolder = shop.id;

      const currentProductCount = await prisma.product.count({
        where: { shopId: shop.id },
      });

      let maxAllowedProducts = 1;
      if (shop.plan === "MINI") maxAllowedProducts = 5;
      else if (shop.plan === "PRO") maxAllowedProducts = Infinity;

      if (currentProductCount >= maxAllowedProducts) {
        const tariffNames: Record<string, string> = {
          FREE: "Безкоштовний (макс. 1 товар)",
          MINI: "Мінімальний пакет (макс. 5 товарів)"
        };
        return { 
          success: false, 
          error: `Досягнуто ліміту! Ваш тариф: ${tariffNames[shop.plan] || shop.plan}. Перейдіть на пакет PRO для безлімітного додавання.` 
        };
      }
    } else if (userRole !== "ADMIN") {
      return { success: false, error: "Доступ заборонено!" };
    }

    const uploadedImagesData: Array<{ url: string; isMain: boolean; order: number }> = [];
    for (let i = 0; i < validImages.length; i++) {
      const file = validImages[i];
      if (file.size > 3 * 1024 * 1024) {
        return { success: false, error: `Файл "${file.name}" занадто великий! Максимум 3 МБ.` };
      }
      const blob = await put(`products/${blobFolder}-${Date.now()}-${file.name}`, file, {
        access: "public",
      });
      uploadedImagesData.push({ url: blob.url, isMain: i === 0, order: i });
    }

    const baseSlug = transliterate(title);
    const uniqueSlug = `${baseSlug}-${Math.random().toString(36).substring(2, 7)}`;

    // Публікація товару в базу даних NEON (Prisma 7)
         // Публікація товару в базу даних NEON (Prisma 7)
    await prisma.product.create({
      data: {
        title,
        description,
        price: Number(priceInput),
        slug: uniqueSlug,
        isActive: true,

        // 1. ПІДКЛЮЧЕННЯ КАТЕГОРІЇ
        category: {
          connect: { id: categoryId }
        },

        // 2. КОНВЕРТАЦІЯ NULL В UNDEFINED ДЛЯ PRISMA CREATE
        // Якщо finalShopId є null (це ADMIN), ми передаємо undefined.
        // Prisma побачить undefined і просто пропустить це поле, записавши NULL в базу даних.
        shopId: finalShopId ?? undefined, 

        // 3. МАСИВ ЗОБРАЖЕНЬ ГАЛЕРЕЇ
        images: {
          create: uploadedImagesData
        }
      },
    });



    return { 
      success: true, 
      message: userRole === "ADMIN" 
        ? "Системний товар платформи успішно опубліковано!" 
        : "Товар вашої крамниці успішно опубліковано!" 
    };
  } catch (error) {
    console.error("Помилка створення товару:", error);
    return { success: false, error: "Сталася внутрішня помилка сервера при збереженні." };
  }
}

// 🔥 ОНОВЛЕНА ДІЯ: РЕДАГУВАННЯ ТОВАРУ З ПІДТРИМКОЮ АКЦІЙ
export async function updateProductFromAdminAction(id: string, formData: FormData) {
  const title = formData.get("title") as string;
  const priceInput = formData.get("price") as string;
  const oldPriceInput = formData.get("oldPrice") as string; // 🌟 Додано
  const description = formData.get("description") as string;
  const categoryId = formData.get("categoryId") as string;

  if (!title || !priceInput || !categoryId || !description) {
    return { success: false, error: "Усі обов'язкові поля мають бути заповнені!" };
  }

  try {
    const cookieStore = await cookies();
    if (cookieStore.get("session_user_role")?.value !== "ADMIN") {
      return { success: false, error: "Доступ заборонено! Тільки для адміністрації." };
    }

    const price = Number(priceInput);
    const oldPrice = oldPriceInput ? Number(oldPriceInput) : null;
    let calculatedDiscount: string | null = null;

    // 🔥 АВТОМАТИЧНИЙ ПІДРАХУНОК ВІДСОТКА ЗНИЖКИ
    if (oldPrice && oldPrice > price) {
      const discountPercent = Math.round(((oldPrice - price) / oldPrice) * 100);
      calculatedDiscount = `-${discountPercent}%`;
    }

    const baseSlug = transliterate(title);
    const uniqueSlug = `${baseSlug}-${Math.random().toString(36).substring(2, 7)}`;

    await prisma.product.update({
      where: { id },
      data: {
        title,
        description,
        price,
        oldPrice, // Записуємо або нове число, або null (якщо акцію зняли)
        discount: calculatedDiscount, // Автоматичний бейдж знижки
        slug: uniqueSlug,
        categoryId,
      },
    });

    return { success: true, message: "Товар та його акційний статус успішно оновлено!" };
  } catch (error) {
    console.error("Помилка редагування товару адміном:", error);
    return { success: false, error: "Сталася внутрішня помилка сервера при збереженні." };
  }
}

// 🔥 2. ДІЯ: НАЗАВЖДИ ВИДАЛЕННЯ ТОВАРУ ТА ЙОГО ГАЛЕРЕЇ З VERCEL BLOB
export async function deleteProductFromAdminAction(id: string) {
  try {
    const cookieStore = await cookies();
    if (cookieStore.get("session_user_role")?.value !== "ADMIN") {
      return { success: false, error: "Доступ заборонено!" };
    }

    // Витягуємо всі посилання на картинки товару з ProductImage перед видаленням
    const productImages = await prisma.productImage.findMany({
      where: { productId: id },
      select: { url: true },
    });

    // Послідовно вичищаємо файли з хмари Vercel Blob для економії лімітів сховища
    for (const img of productImages) {
      if (img.url) {
        try {
          await del(img.url);
        } catch (blobError) {
          console.error("Помилка видалення файлу з Vercel Blob:", blobError);
        }
      }
    }

    // Видаляємо товар з бази Neon (Prisma onDelete: Cascade сама видалить orderItems та ProductImage)
    await prisma.product.delete({
      where: { id },
    });

    return { success: true, message: "Товар та його медіа-галерею повністю видалено!" };
  } catch (error) {
    console.error("Помилка видалення товару:", error);
    return { success: false, error: "Не вдалося видалити товар з бази даних." };
  }
}

