"use server";

import { prisma } from "@/lib/prisma";
import { cookies } from "next/headers";

interface OrderItemInput {
  id: string;
  price: number;
  quantity: number;
}

export async function createOrderAction(formData: FormData, cartItems: OrderItemInput[]) {
  const name = formData.get("name") as string;
  const phone = formData.get("phone") as string;
  const city = formData.get("city") as string;
  const warehouse = formData.get("warehouse") as string;

  if (!name || !phone || !city || !warehouse || cartItems.length === 0) {
    return { success: false, error: "Будь ласка, заповніть усі обов'язкові поля доставки." };
  }

  try {
    const cookieStore = await cookies();
    let userId = cookieStore.get("session_user_id")?.value || null;

    // 🛡️ ЗАХИСТ: Оскільки у вашій схемі userId є ОБОВ'ЯЗКОВИМ,
    // якщо користувач не авторизований, ми просимо його увійти.
    if (!userId) {
      return { 
        success: false, 
        error: "Для оформлення замовлення, будь ласка, увійдіть у свій особистий акаунт." 
      };
    }

    // Рахуємо фінальну суму замовлення на сервері
    let calculatedTotal = 0;
    
    // 🔥 ВИПРАВЛЕНО: Масив типізовано точно під вашу модель OrderItem
    const itemsToCreate: Array<{ productId: string; quantity: number; price: number }> = [];

    for (const item of cartItems) {
      const dbProduct = await prisma.product.findUnique({
        where: { id: item.id },
        select: { price: true }
      });

      if (!dbProduct) {
        return { success: false, error: `Товар більше не існує в системі Marketo.` };
      }

      const productPrice = Number(dbProduct.price);
      calculatedTotal += productPrice * item.quantity;

      // 🔥 ВИПРАВЛЕНО: Використовуємо пряме поле productId, як у вашій схемі OrderItem
      itemsToCreate.push({
        productId: item.id,
        quantity: item.quantity,
        price: productPrice,
      });
    }

    // 🔥 ЗАПИС ЗАМОВЛЕННЯ СТРОГО ЗА НАЗВАМИ ВАШИХ ПОЛІВ
    const newOrder = await prisma.$transaction(async (tx) => {
      return await tx.order.create({
        data: {
          totalAmount: calculatedTotal, // Збігається з Decimal
          status: "PENDING", 
          customerName: name.trim(),
          customerPhone: phone.trim(),
          deliveryCity: city.trim(),
          deliveryPoint: warehouse.trim(),
          userId: userId, // Передаємо рядок String
          items: {
            // Передаємо масив позицій під назвою "items"
            create: itemsToCreate,
          },
        },
      });
    });

    // Отримуємо автоматично згенерований базою Neon номер чеку (наприклад, #1, #2)
    const orderNumber = newOrder.orderNumber;

    return { 
      success: true, 
      orderNumber: orderNumber.toString(), 
      message: `Замовлення #${orderNumber} успішно сформовано та записано в Neon Postgres!` 
    };
  } catch (error) {
    console.error("Помилка створення замовлення:", error);
    return { success: false, error: "Внутрішня помилка сервера при фіксації чеку." };
  }
}
