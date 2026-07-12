
import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import ProductGallery from "@/app/product/components/ProductGallery";
import { ShieldCheck, Heart, Store, Truck, BadgeCheck, AlertCircle } from "lucide-react";

import AddToCartButton from "@/app/components/AddToCartButton";
interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

// 1. ДИНАМІЧНІ СЕО-МЕТАТЕГИ ДЛЯ СТОРІНКИ ТОВАРУ
export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await prisma.product.findUnique({
    where: { slug },
    select: { title: true, description: true }
  });

  return {
    title: product ? `${product.title} | Marketo` : "Товар не знайдено | Marketo",
    description: product ? product.description.substring(0, 160) : "Каталог Marketo",
  };
}

export default async function ProductDetailsPage({ params }: ProductPageProps) {
  const { slug } = await params;
  // 2. ВИТЯГУЄМО ПОВНІ ДАНІ ТОВАРУ З БАЗИ NEON ЧЕРЕЗ PRISMA 7
  const product = await prisma.product.findUnique({
    where: { slug },
    include: {
      category: { select: { name: true, slug: true } },
      images: { orderBy: { order: "asc" } },
      shop: {
        select: {
          name: true,
          slug: true,
          isVerified: true,
        }
      }
    }
  });

  // Якщо товар за таким slug відсутній у базі або прихований — видаємо сторінку 404
  if (!product || !product.isActive) {
    notFound();
  }

  // Конвертуємо типи Decimal з Prisma у стандартні JS числа
  const currentPrice = Number(product.price);
  const oldPrice = product.oldPrice ? Number(product.oldPrice) : null;

  return (
    <div className="min-h-screen bg-gray-50 text-slate-800 antialiased py-8 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-7xl mx-auto space-y-8">

        {/* ХЛІБНІ КРИХТИ */}
        <div className="flex items-center gap-2 text-xs font-semibold text-gray-400">
          <Link href="/" className="hover:text-blue-600 transition">Головна</Link>
          <span>/</span>
          <Link href="/catalog" className="hover:text-blue-600 transition">Каталог</Link>
          <span>/</span>
          <Link href={`/catalog/${product.category.slug}`} className="hover:text-blue-600 transition">
            {product.category.name}
          </Link>
          <span>/</span>
          <span className="text-gray-500 font-bold truncate max-w-[200px] sm:max-w-none">{product.title}</span>
        </div>

        {/* ГОЛОВНИЙ БЛОК: ГАЛЕРЕЯ + ІНФОРМАЦІЙНА КАРТКА */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-start">

          {/* ЛІВА ЧАСТИНА: ІНТЕРАКТИВНА ГАЛЕРЕЯ МЕДІА */}
          <ProductGallery images={product.images} title={product.title} />

          {/* ПРАВА ЧАСТИНА: ХАРАКТЕРИСТИКИ ТА КНОПКА ЗАМОВЛЕННЯ */}
          <div className="bg-white border border-gray-150/60 rounded-3xl p-6 sm:p-8 shadow-xs space-y-6">

            {/* РЯДОК МАГАЗИНУ ТА ВЕРИФІКАЦІЇ */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b pb-4 border-gray-100">
              {product.shop ? (
                <Link
                  href={`/shop/${product.shop.slug}`}
                  className="flex items-center gap-2 text-xs font-black text-gray-500 hover:text-blue-600 transition group"
                >
                  <Store size={16} className="text-gray-400 group-hover:text-blue-600 transition" />
                  <span>Крамниця: <span className="text-slate-900 font-black">{product.shop.name}</span></span>
                  {product.shop.isVerified && (
                    <BadgeCheck size={16} className="text-emerald-500 fill-emerald-500/10" />
                  )}
                </Link>
              ) : (
                <div className="flex items-center gap-2 text-xs font-black text-amber-600">
                  <ShieldCheck size={16} className="text-amber-500" />
                  <span>🛡️ Офіційний товар платформи Marketo</span>
                </div>
              )}

              <span className="text-[10px] text-gray-400 font-mono">ID: {product.id.substring(0, 8)}...</span>
            </div>

            {/* НАЗВА ТОВАРУ ТА ЦІНОВА ПАНЕЛЬ */}
            <div className="space-y-4">
              <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight leading-tight">
                {product.title}
              </h1>

              <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100 flex items-center justify-between">
                <div className="flex flex-col">
                  {oldPrice && (
                    <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-400 font-bold line-through">
                      {oldPrice.toLocaleString("uk-UA")} ₴
                      {product.discount && (
                        <span className="bg-red-500 text-white font-black text-[9px] px-1.5 py-0.5 rounded line-none no-underline tracking-wider uppercase ml-1">
                          {product.discount} Знижка
                        </span>
                      )}
                    </div>
                  )}
                  <span className="text-2xl sm:text-3xl font-black text-slate-900">
                    {currentPrice.toLocaleString("uk-UA")}{" "}
                    <span className="text-lg font-bold text-blue-600">₴</span>
                  </span>
                </div>

                <div className="text-[10px] font-black uppercase text-emerald-500 bg-emerald-50 border border-emerald-100/50 px-2.5 py-1 rounded-xl">
                  ● В наявності
                </div>
              </div>
            </div>

            {/* ДІЇ: ДОДАТИ В КОШИК ТА ОБРАНЕ */}
            <div className="flex gap-3 pt-2">
              <AddToCartButton
                product={{
                  id: product.id,
                  title: product.title,
                  price: Number(product.price),
                  image: product.images?.[0]?.url || null, // Безпечно зчитуємо фото масиву
                  slug: product.slug,
                  shopName: product.shop ? product.shop.name : "Платформа Marketo"
                }}
              />
              <button
                type="button"
                className="bg-gray-50 hover:bg-gray-100 border border-gray-200 text-gray-500 hover:text-red-500 p-3.5 rounded-xl transition active:scale-95 focus:outline-none"
                title="Додати в обране"
              >
                <Heart size={18} />
              </button>
            </div>

            {/* СЕРВІСНІ БЛОКИ (ДОСТАВКА ТА ГАРАНТІЯ) */}
            <div className="space-y-3 pt-4 border-t border-gray-100 text-xs font-semibold text-gray-500">
              <div className="flex items-start gap-3">
                <Truck size={16} className="text-blue-500 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-slate-900 font-extrabold">Швидка доставка Новою Поштою</p>
                  <p className="text-[11px] text-gray-400 font-medium mt-0.5">Відправка з першочергового складу за 24 години. Оплата при отриманні.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <AlertCircle size={16} className="text-emerald-500 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-slate-900 font-extrabold">Захист покупця Marketo Guarantee</p>
                  <p className="text-[11px] text-gray-400 font-medium mt-0.5">14 днів на повернення або обмін товару відповідно до законодавства України.</p>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* НИЖНІЙ БЛОК: ДЕТАЛЬНИЙ ОПИС ТОВАРУ */}
        <div className="bg-white border border-gray-150/60 rounded-3xl p-6 sm:p-8 shadow-xs space-y-4">
          <h2 className="text-base sm:text-lg font-black text-slate-900 uppercase tracking-wider border-b pb-2 border-gray-100">
            📋 Детальний опис та характеристики
          </h2>
          <p className="text-sm text-gray-600 font-medium leading-relaxed whitespace-pre-line">
            {product.description}
          </p>
        </div>

      </div>
    </div>
  );
}
