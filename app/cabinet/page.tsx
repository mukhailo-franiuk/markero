import { Metadata } from "next";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import CabinetContent from "./CabinetContent";

export const metadata: Metadata = {
  title: "Особистий кабінет покупця | Marketo",
  robots: "noindex, nofollow",
};

export default async function CabinetPage() {
  const cookieStore = await cookies();
  const userId = cookieStore.get("session_user_id")?.value;

  if (!userId) {
    redirect("/auth/login?callbackUrl=/cabinet");
  }

  const user = await prisma.user.findUnique({
    where: { id: userId },
    include: {
      orders: {
        orderBy: { createdAt: "desc" },
        include: {
          items: {
            include: { 
              product: {
                include: { images: { where: { isMain: true }, take: 1 } }
              } 
            }
          }
        }
      },
      favorites: {
        include: {
          product: {
            include: { images: { where: { isMain: true }, take: 1 } }
          }
        }
      }
    }
  });

  if (!user) {
    redirect("/auth/login");
  }

  // 🔥 ВИПРАВЛЕНО: Безпечно перетворюємо бінарний Buffer з поля avatarBlob назад у звичайний рядок CDN-посилання Vercel Blob
  const avatarUrlString = user.avatarBlob 
    ? Buffer.from(user.avatarBlob).toString() 
    : null;

  const userData = {
    name: user.name || "Покупець Marketo",
    email: user.email,
    phone: user.phone || "Не вказано",
    // Передаємо вже очищене та приведене до типу string посилання на клієнт
    avatar: avatarUrlString,
    orders: user.orders.map(order => ({
      id: order.id,
      number: order.orderNumber,
      status: order.status,
      date: order.createdAt.toLocaleDateString("uk-UA"),
      total: Number(order.totalAmount),
      items: order.items.map(item => ({
        id: item.id,
        title: item.product.title,
        quantity: item.quantity,
        price: Number(item.price),
        image: item.product.images[0]?.url || null
      }))
    })),
    favorites: user.favorites.map(f => ({
      id: f.product.id,
      title: f.product.title,
      price: Number(f.product.price),
      oldPrice: f.product.oldPrice ? Number(f.product.oldPrice) : null,
      discount: f.product.discount,
      slug: f.product.slug,
      image: f.product.images[0]?.url || null
    }))
  };

  return <CabinetContent user={userData} />;
}
