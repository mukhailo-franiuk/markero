import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { ArrowLeft, Tag } from "lucide-react";
// 🔥 ДОДАНО: Імпортуємо нашу ізольовану клієнтську кнопку кошика
import AddToCartButton from "@/app/components/AddToCartButton";

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

// ДИНАМІЧНА ГЕНЕРАЦІЯ METADATA ДЛЯ SEO ОПТИМІЗАЦІЇ
export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = await prisma.category.findUnique({
    where: { slug },
    select: { name: true }
  });

  return {
    title: category ? `${category.name} | Каталог Marketo` : "Категорія не знайдена | Marketo",
    description: category ? `Купити товари з категорії ${category.name} на маркетплейсі Marketo.` : "Каталог товарів Marketo",
  };
}

export default async function CategoryCatalogPage({ params }: CategoryPageProps) {
  const { slug } = await params;

  // ОДНИМ ЗАПИТОМ ТЯГНЕМО КАТЕГОРІЮ ТА ВСІ ЇЇ АКТИВНІ ТОВАРИ З ГАЛЕРЕЯМИ ЧЕРЕЗ PRISMA 7
  const categoryData = await prisma.category.findUnique({
    where: { slug },
    include: {
      products: {
        where: { isActive: true },
        orderBy: { createdAt: "desc" },
        include: {
          images: { where: { isMain: true }, take: 1 },
          shop: { select: { name: true } }
        }
      }
    }
  });

  if (!categoryData) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gray-50 text-slate-800 antialiased py-8 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* НАВІГАЦІЙНА ПАНЕЛЬ */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight flex items-center gap-3">
              <span className="p-2 bg-blue-50 text-blue-600 rounded-2xl text-xl sm:text-2xl select-none">📂</span>
              {categoryData.name}
            </h1>
          </div>
          <Link href="/catalog" className="flex items-center gap-2 bg-white border border-gray-200 text-gray-600 px-4 py-2 rounded-xl font-bold text-xs sm:text-sm hover:bg-gray-50 hover:text-slate-800 transition shadow-xs">
            <ArrowLeft size={16} /> Повернутись до каталогу
          </Link>
        </div>

        {/* СІТКА ТОВАРІВ ДАНOЇ КАТЕГОРІЇ */}
        {categoryData.products.length === 0 ? (
          <div className="bg-white border rounded-3xl p-12 text-center max-w-sm mx-auto font-bold text-xs text-gray-400">Товари відсутні</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {categoryData.products.map((product) => {
              // Безпечно зчитуємо посилання на фото з масиву першого елемента ProductImage
              const mainImage = product.images?.[0]?.url || null;

              // ДИНАМІЧНИЙ ТИЖНЕВИЙ РОЗРАХУНОК СТАТУСУ NEW ЧЕРЕЗ СЕРВЕРНИЙ ЧАС
              const ONE_WEEK_MS = 7 * 24 * 60 * 60 * 1000;
              const isNewProduct = (Date.now() - new Date(product.createdAt).getTime()) < ONE_WEEK_MS;

              return (
                <div key={product.id} className="bg-white border border-gray-150/60 rounded-3xl p-4 flex flex-col justify-between shadow-xs hover:shadow-md hover:border-blue-100 transition duration-200 relative overflow-hidden group">
                  
                  {/* Контейнер для бейджів у лівому верхньому кутку */}
                  <div className="absolute top-3 left-3 flex flex-col gap-1 z-10 select-none">
                    {product.discount && (
                      <span className="bg-red-500 text-white text-[9px] font-black px-2 py-0.5 rounded-md uppercase tracking-wider shadow-xs flex items-center gap-1">
                        <Tag size={10} /> {product.discount}
                      </span>
                    )}
                    
                    {isNewProduct && (
                      <span className="bg-blue-600 text-white text-[9px] font-black px-2 py-0.5 rounded-md uppercase tracking-wider shadow-xs animate-pulse">
                        🆕 Новинка
                      </span>
                    )}
                  </div>

                  {/* КЛІКАБЕЛЬНА ЗОНА КОНТЕНТУ КАРТКИ */}
                  <div className="space-y-4">
                    <Link href={`/product/${product.slug}`} className="w-full aspect-square rounded-2xl bg-gray-50 border border-gray-100 flex items-center justify-center overflow-hidden block">
                      {mainImage ? <img src={mainImage} alt={product.title} className="w-full h-full object-contain group-hover:scale-102 transition duration-300" /> : <span className="text-xl select-none">📦</span>}
                    </Link>
                    <div className="space-y-1">
                      <span className="text-[9px] font-black uppercase text-gray-400">
                        {product.shop ? `🏬 ${product.shop.name}` : "🛡️ Платформа Marketo"}
                      </span>
                      <h4 className="font-extrabold text-slate-900 text-sm line-clamp-2 hover:text-blue-600 transition-colors">
                        <Link href={`/product/${product.slug}`}>{product.title}</Link>
                      </h4>
                    </div>
                  </div>

                  {/* НИЖНЯ ПАНЕЛЬ: ЦІНА ТА КЛІЄНТСЬКА КНОПКА ДОДАННЯ В КОШИК */}
                  <div className="pt-4 border-t border-gray-50 mt-4 flex items-center justify-between gap-4">
                    <span className="text-base sm:text-lg font-black text-slate-900 whitespace-nowrap">
                      {Number(product.price).toLocaleString("uk-UA")}{" "}
                      <span className="text-xs sm:text-sm font-bold text-blue-600">₴</span>
                    </span>
                    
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
        )}
      </div>
    </div>
  );
}


