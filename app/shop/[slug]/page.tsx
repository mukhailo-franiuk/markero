import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import ShopCatalogView from "@/app/shop/components/ShopCatalogView";

interface ShopPageProps {
  params: Promise<{ slug: string }>;
}

export default async function PublicShopPage({ params }: ShopPageProps) {
  const { slug } = await params;

  const shopData = await prisma.shop.findUnique({
    where: { slug },
    include: {
      products: {
        where: { isActive: true },
        orderBy: { createdAt: "desc" },
        include: {
          category: { select: { id: true, name: true } },
          images: { where: { isMain: true }, take: 1 }
        }
      }
    }
  });

  if (!shopData) notFound();

  const rawCategories = shopData.products.map((p) => p.category);
  const uniqueCategories = Array.from(new Map(rawCategories.map((c) => [c.id, c])).values());

  const formattedProducts = shopData.products.map((p) => ({
    id: p.id,
    title: p.title,
    price: Number(p.price),
    oldPrice: p.oldPrice ? Number(p.oldPrice) : null,
    discount: p.discount,
    slug: p.slug,
    categoryId: p.category.id,
    category: p.category.name,
    image: p.images?.[0]?.url || null,
    createdAt: p.createdAt.toISOString() // 🔥 ДОДАНО СЮДИ: Серіалізуємо дату створення для клієнтського JS
  }));

  return (
    <div className="max-w-7xl mx-auto py-8 px-4 font-sans">
      <h1 className="text-2xl font-black mb-6">🏪 {shopData.name}</h1>
      <ShopCatalogView products={formattedProducts} categories={uniqueCategories} />
    </div>
  );
}
