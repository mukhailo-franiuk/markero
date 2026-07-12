import { Metadata } from "next";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { ArrowLeft, ShoppingCart, Tag, Percent, ShoppingBag } from "lucide-react";

export const metadata: Metadata = {
  title: "🔥 Всі акції та розпродажі | Marketo",
  description: "Великий розпродаж товарів на маркетплейсі Marketo. Купуйте техніку, одяг, товари для дому та багато іншого зі знижками до -70%.",
};

export default async function AllPromoCatalogPage() {
  // 1. ЗАПИТ ДО БАЗИ NEON: ВИБИРАЄМО ТІЛЬКИ АКЦІЙНІ ТОВАРИ
  const promoProducts = await prisma.product.findMany({
    where: {
      isActive: true,
      discount: { not: null }, // Суворий фільтр: поле знижки не повинно бути порожнім
    },
    orderBy: {
      createdAt: "desc", // Найсвіжіші знижки виводимо першими
    },
    include: {
      category: { select: { name: true, slug: true } },
      images: {
        where: { isMain: true },
        take: 1
      },
      shop: {
        select: { name: true }
      }
    }
  });

  return (
    <div className="min-h-screen bg-gray-50 text-slate-800 antialiased py-8 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* НАВІГАЦІЙНА ПАНЕЛЬ ТА ХЛІБНІ КРИХТИ */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-200/60 pb-5">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-semibold text-gray-400">
              <Link href="/" className="hover:text-blue-600 transition">Головна</Link>
              <span>/</span>
              <Link href="/catalog" className="hover:text-blue-600 transition">Каталог</Link>
              <span>/</span>
              <span className="text-gray-500 font-bold">Гарячі пропозиції</span>
            </div>
            
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight flex items-center gap-3">
              <span className="p-2.5 bg-red-500 text-white rounded-2xl text-xl sm:text-2xl shadow-md shadow-red-600/10 animate-bounce">
                <Percent size={22} className="fill-white/10" />
              </span>
              Усі акції та гарячі пропозиції
            </h1>
          </div>

          <Link 
            href="/" 
            className="flex items-center gap-2 bg-white border border-gray-200 text-gray-600 px-4 py-2 rounded-xl font-bold text-xs sm:text-sm hover:bg-gray-50 hover:text-slate-800 active:scale-98 transition shadow-xs"
          >
            <ArrowLeft size={16} /> На головну
          </Link>
        </div>

        {/* СІТКА АКЦІЙНИХ ТОВАРІВ З БАЗИ ДАНИХ */}
        {promoProducts.length === 0 ? (
          // Красива заглушка, якщо на маркетплейсі наразі немає знижок
          <div className="bg-white border border-gray-100 rounded-3xl p-12 text-center max-w-xl mx-auto space-y-4 shadow-xs border-dashed">
            <div className="text-4xl select-none">🔥</div>
            <div className="space-y-1">
              <h3 className="text-base font-black text-slate-900 uppercase tracking-wider">Акційні товари оновлюються</h3>
              <p className="text-xs text-gray-400 font-semibold leading-relaxed">
                На даний момент усі гарячі пропозиції розпродано. Завітайте сюди трішки пізніше, наші продавці вже готують нові великі знижки!
              </p>
            </div>
            <Link href="/catalog" className="inline-block bg-blue-600 text-white font-bold text-xs px-5 py-2.5 rounded-xl hover:bg-blue-700 transition shadow-sm">
              Перейти до загального каталогу
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {promoProducts.map((product) => {
              const mainImage = product.images?.[0]?.url || null;

              // Динамічний тижневий прорахунок статусу NEW через серверний час (7 днів)
              const ONE_WEEK_MS = 7 * 24 * 60 * 60 * 1000;
              const isNewProduct = (Date.now() - new Date(product.createdAt).getTime()) < ONE_WEEK_MS;

              return (
                <div 
                  key={product.id} 
                  className="bg-white border border-gray-150/60 rounded-3xl p-4 flex flex-col justify-between shadow-xs hover:shadow-md hover:border-blue-100 transition group duration-200 relative overflow-hidden"
                >
                  {/* СТАТУСНІ БЕЙДЖІ ЗЛІВА ЗВЕРХУ КАРТКИ */}
                  <div className="absolute top-3 left-3 flex flex-col gap-1 z-10 select-none">
                    {/* 1. Бейдж відсотка знижки з бази Neon */}
                    <span className="bg-red-500 text-white text-[9px] font-black px-2 py-0.5 rounded-md uppercase tracking-wider shadow-xs flex items-center gap-1">
                      <Tag size={10} /> {product.discount}
                    </span>

                    {/* 2. Динамічний бейдж новинки */}
                    {isNewProduct && (
                      <span className="bg-blue-600 text-white text-[9px] font-black px-2 py-0.5 rounded-md uppercase tracking-wider shadow-xs animate-pulse">
                        🆕 Новинка
                      </span>
                    )}
                  </div>

                  <div className="space-y-4">
                    {/* ЗОНА ЗОБРАЖЕННЯ ТОВАРУ З ПОСИЛАННЯМ НА ЙОГО СТОРІНКУ */}
                    <Link 
                      href={`/product/${product.slug}`} 
                      className="w-full aspect-square rounded-2xl bg-gray-50 border border-gray-50 flex items-center justify-center overflow-hidden relative block focus:outline-none"
                    >
                      {mainImage ? (
                        <img 
                          src={mainImage} 
                          alt={product.title} 
                          className="w-full h-full object-contain group-hover:scale-102 transition duration-300 animate-in fade-in" 
                        />
                      ) : (
                        <span className="text-3xl select-none">📦</span>
                      )}
                    </Link>

                    {/* ІНФОРМАЦІЯ ПРО КАТЕГОРІЮ ТА КРАМНИЦЮ */}
                    <div className="space-y-1">
                      <div className="flex items-center gap-1.5 flex-wrap text-[9px] font-black uppercase tracking-wider text-gray-400">
                        <span>{product.shop ? `🏬 ${product.shop.name}` : "🛡️ Платформа"}</span>
                        <span>•</span>
                        <span className="text-blue-500">{product.category.name}</span>
                      </div>

                      {/* НАЗВА ТОВАРУ */}
                      <h4 className="font-extrabold text-slate-900 text-sm tracking-tight leading-tight pt-0.5 hover:text-blue-600 transition-colors line-clamp-2">
                        <Link href={`/product/${product.slug}`}>{product.title}</Link>
                      </h4>
                    </div>

                    {/* ОПИС ПАРАМЕТРІВ */}
                    <p className="text-xs text-gray-400 font-semibold line-clamp-2 leading-relaxed">
                      {product.description}
                    </p>
                  </div>

                  {/* МАРКЕТИНГОВА ПАНЕЛЬ ЦІН ТА КНОПКА ЗАМОВЛЕННЯ */}
                  <div className="pt-4 border-t border-gray-50 mt-4 flex items-center justify-between gap-2">
                    <div className="flex flex-col">
                      {/* Стара закреслена ціна */}
                      {product.oldPrice && (
                        <span className="text-[10px] sm:text-xs text-gray-400 font-bold line-through leading-none mb-0.5">
                          {Number(product.oldPrice).toLocaleString("uk-UA")} ₴
                        </span>
                      )}
                      {/* Актуальна акційна ціна */}
                      <span className="text-base sm:text-lg font-black text-slate-900 leading-none">
                        {Number(product.price).toLocaleString("uk-UA")}{" "}
                        <span className="text-xs sm:text-sm font-bold text-blue-600">₴</span>
                      </span>
                    </div>

                    {/* Кнопка майбутнього додавання в кошик */}
                    <button 
                      type="button"
                      className="bg-blue-600 hover:bg-blue-700 text-white p-2.5 rounded-xl shadow-xs transition active:scale-95 flex items-center justify-center focus:outline-none"
                    >
                      <ShoppingCart size={16} />
                    </button>
                  </div>

                </div>
              );
            })}
          </div>
        )}

      </div>
    </div>
  );
}
