import { Metadata } from "next";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import SellerCabinetContent from "./SellerCabinetContent";

export const metadata: Metadata = {
  title: "Кабінет продавця | Marketo",
  robots: "noindex, nofollow",
};

export default async function SellerCabinetPage() {
  const cookieStore = await cookies();
  const userId = cookieStore.get("session_user_id")?.value;
  const userRole = cookieStore.get("session_user_role")?.value;

  if (!userId || userRole !== "SELLER") {
    redirect("/auth/login?callbackUrl=/seller");
  }

  // Витягуємо дані продавця та його магазину з Neon
  const sellerData = await prisma.user.findUnique({
    where: { id: userId },
    include: {
      shop: {
        include: {
          products: {
            orderBy: { createdAt: "desc" },
            include: { category: true, images: { where: { isMain: true }, take: 1 } }
          }
        }
      }
    }
  });

  if (!sellerData || !sellerData.shop) {
    redirect("/auth/login");
  }

  // Отримуємо всі замовлення для товарів цього магазину
  const orderItemsFromShop = await prisma.orderItem.findMany({
    where: {
      product: { shopId: sellerData.shop.id }
    },
    include: {
      order: true,
      product: true
    },
    orderBy: {
      order: { createdAt: "desc" }
    }
  });

  const formattedOrders = orderItemsFromShop.map(item => ({
    id: item.id,
    orderNumber: item.order.orderNumber,
    date: item.order.createdAt.toLocaleDateString("uk-UA"),
    customer: item.order.customerName,
    phone: item.order.customerPhone,
    delivery: `${item.order.deliveryCity}, ${item.order.deliveryPoint}`,
    productTitle: item.product.title,
    quantity: item.quantity,
    earnings: Number(item.price) * item.quantity,
    status: item.order.status
  }));

  const totalEarnings = formattedOrders
    .filter(o => o.status === "DELIVERED")
    .reduce((sum, o) => sum + o.earnings, 0);

  const categories = await prisma.category.findMany({
    select: { id: true, name: true }
  });

  const sellerAvatarUrl = sellerData.avatarBlob 
    ? Buffer.from(sellerData.avatarBlob).toString() 
    : null;

  const shopData = {
    id: sellerData.shop.id,
    shopName: sellerData.shop.name,
    slug: sellerData.shop.slug,
    description: sellerData.shop.description || "Опис відсутній",
    logo: sellerData.shop.logoUrl || null,
    banner: sellerData.shop.bannerUrl || null,
    isVerified: sellerData.shop.isVerified,
    plan: sellerData.shop.plan, 
    totalEarnings,
    products: sellerData.shop.products.map(p => ({
      id: p.id,
      title: p.title,
      price: Number(p.price),
      oldPrice: p.oldPrice ? Number(p.oldPrice) : null,
      discount: p.discount,
      category: p.category.name,
      isActive: p.isActive,
      image: p.images[0]?.url || null
    })),
    orders: formattedOrders,
    profile: {
      name: sellerData.name || "Продавець Marketo",
      email: sellerData.email,
      phone: sellerData.phone || "Не вказано",
      avatar: sellerAvatarUrl
    }
  };

  return <SellerCabinetContent shop={shopData} categories={categories} />;
}
