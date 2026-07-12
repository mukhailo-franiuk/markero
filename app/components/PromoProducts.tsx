import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { Tag, Percent, ArrowRight } from "lucide-react";
// 🔥 ДОДАНО: Імпортуємо нашу ізольовану клієнтську кнопку кошика
import AddToCartButton from "@/app/components/AddToCartButton";

export default async function PromoProducts() {
  // 1. ВИТЯГУЄМО АКЦІЙНІ ТОВАРИ З БАЗИ NEON ЧЕРЕЗ PRISMA 7
  const promoProducts = await prisma.product.findMany({
    where: {
      isActive: true,
      discount: { not: null }, // Фільтруємо строго акційні пропозиції
    },
    take: 4,
    orderBy: {
      createdAt: "desc",
    },
    include: {
      images: {
        where: { isMain: true },
        take: 1
      },
      shop: {
        select: { name: true }
      }
    }
  });

  if (promoProducts.length === 0) return null; // Якщо акційних товарів немає, блок тихо ховається

  return (
    <section className="space-y-4 text-slate-800 antialiased font-sans">
      
      {/* ХЕДЕР БЛОКА АКЦІЙ */}
      <div className="flex justify-between items-center border-b border-gray-100 pb-3">
        <div className="flex items-center gap-2.5">
          <span className="p-2 bg-amber-50 text-amber-500 rounded-2xl text-xl shadow-xs border border-amber-100/50 animate-pulse">
            <Percent size={20} className="fill-amber-500/10" />
          </span>
          <div>
            <h3 className="text-xl font-extrabold text-slate-900 tracking-tight leading-none">Гарячі пропозиції</h3>
            <p className="text-[11px] text-gray-400 font-bold mt-1 uppercase tracking-wider">Встигни купити за найкращою ціною</p>
          </div>
        </div>
        <Link 
          href="/catalog/promo" 
          className="text-xs font-black text-blue-600 hover:text-blue-700 flex items-center gap-1 group transition"
        >
          Всі акції <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
        </Link>
      </div>

      {/* СІТКА АКЦІЙНИХ ТОВАРІВ */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {promoProducts.map((product) => {
          const mainImage = product.images?.[0]?.url || null;

          // Динамічно вираховуємо статус новинки (активний протягом перших 7 днів)
          const ONE_WEEK_MS = 7 * 24 * 60 * 60 * 1000;
          const isNewProduct = (Date.now() - new Date(product.createdAt).getTime()) < ONE_WEEK_MS;

          return (
            <div 
              key={product.id} 
              className="bg-white border border-gray-150/60 rounded-3xl p-4 flex flex-col justify-between shadow-xs hover:shadow-md hover:border-blue-100 transition group duration-200 relative overflow-hidden"
            >
              {/* СТАТУСНІ БЕЙДЖІ ЗЛІВА ЗВЕРХУ */}
              <div className="absolute top-3 left-3 flex flex-col gap-1 z-10 select-none">
                <span className="bg-red-500 text-white text-[9px] font-black px-2 py-0.5 rounded-md uppercase tracking-wider shadow-xs flex items-center gap-1 animate-bounce">
                  <Tag size={10} /> {product.discount}
                </span>

                {isNewProduct && (
                  <span className="bg-blue-600 text-white text-[9px] font-black px-2 py-0.5 rounded-md uppercase tracking-wider shadow-xs">
                    🆕 Новинка
                  </span>
                )}
              </div>

              <div className="space-y-4">
                {/* МЕДІА ЗОНА З ПОСИЛАННЯМ НА КАРТКУ */}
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

                {/* МАГАЗИН ТА НАЗВА */}
                <div className="space-y-1">
                  <span className="text-[9px] font-black uppercase text-gray-400 tracking-wider">
                    {product.shop ? `🏬 ${product.shop.name}` : "🛡️ Платформа Marketo"}
                  </span>
                  <h4 className="font-extrabold text-slate-900 text-sm tracking-tight leading-tight pt-0.5 hover:text-blue-600 transition-colors line-clamp-2">
                    <Link href={`/product/${product.slug}`}>{product.title}</Link>
                  </h4>
                </div>
              </div>

              {/* МАРКЕТИНГОВА ПАНЕЛЬ ЦІН ТА КЛІЄНТСЬКА КНОПКА ДОДАННЯ В КОШИК */}
              <div className="pt-4 border-t border-gray-50 mt-4 flex items-center justify-between gap-4">
                <div className="flex flex-col">
                  {product.oldPrice && (
                    <span className="text-[10px] sm:text-xs text-gray-400 font-bold line-through leading-none mb-0.5">
                      {Number(product.oldPrice).toLocaleString("uk-UA")} ₴
                    </span>
                  )}
                  <span className="text-base sm:text-lg font-black text-slate-900 leading-none">
                    {Number(product.price).toLocaleString("uk-UA")}{" "}
                    <span className="text-xs sm:text-sm font-bold text-blue-600">₴</span>
                  </span>
                </div>

                {/* 🔥 ВИПРАВЛЕНО: Клієнтська кнопка інтегрована, вона безпечно викликає контекст кошика */}
                <div className="w-auto">
                  <AddToCartButton 
                    product={{
                      id: product.id,
                      title: product.title,
                      price: Number(product.price),
                      image: mainImage,
                      slug: product.slug,
                      shopName: product.shop ? product.shop.name : "Платформа Marketo"
                    }}
                  />
                </div>
              </div>

            </div>
          );
        })}
      </div>
    </section>
  );
}


