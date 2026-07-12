import { Metadata } from "next";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { FolderOpen, ChevronRight, LayoutGrid, Package } from "lucide-react";

export const metadata: Metadata = {
  title: "Глобальний каталог товарів | Marketo",
  description: "Оберіть категорію та знайдіть найкращі пропозиції від перевірених крамниць і брендів України.",
};

export default async function CatalogPage() {
  // 🔥 ОДНИМ ЗАПИТОМ ТЯГНЕМО ВСІ КАТЕГОРІЇ ТА АГРЕГОВАНИЙ ПІДРАХУНОК КІЛЬКОСТІ ТОВАРІВ
  const categoriesWithCount = await prisma.category.findMany({
    select: {
      id: true,
      name: true,
      slug: true,
      imageUrl: true,
      // На рівні Postgres рахуємо лише активні товари, що належать цій категорії
      _count: {
        select: {
          products: {
            where: { isActive: true }
          }
        }
      }
    },
    orderBy: {
      name: "asc" // Сортуємо за алфавітом від А до Я для зручності покупців
    }
  });

  return (
    <div className="min-h-screen bg-gray-50 text-slate-800 antialiased py-10 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* ХЛІБНІ КРИХТИ ТА ХЕДЕР КАТАЛОГУ */}
        <div className="space-y-2 border-b border-gray-200/60 pb-5">
          <div className="flex items-center gap-2 text-xs font-semibold text-gray-400">
            <Link href="/" className="hover:text-blue-600 transition">Головна</Link>
            <span>/</span>
            <span className="text-gray-500 font-bold">Усі категорії каталогу</span>
          </div>
          
          <div className="flex items-center justify-between">
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight flex items-center gap-3">
              <span className="p-2.5 bg-blue-600 text-white rounded-2xl text-xl sm:text-2xl shadow-md shadow-blue-600/10">
                <LayoutGrid size={22} />
              </span>
              Глобальний каталог товарів
            </h1>
            
            {/* Загальний лічильник знайдених категорій */}
            <span className="text-xs font-bold text-gray-400 bg-white border px-3 py-1.5 rounded-xl shadow-xs">
              Усього розділів: {categoriesWithCount.length}
            </span>
          </div>
        </div>

        {/* СІТКА КАТЕГОРІЙ З ФОТО ТА ЛІЧИЛЬНИКАМИ ТОВАРІВ */}
        {categoriesWithCount.length === 0 ? (
          <div className="text-center py-16 text-xs font-bold text-gray-400 bg-white border border-dashed rounded-3xl max-w-md mx-auto space-y-2">
            <div className="text-4xl select-none">📁</div>
            <p>Наразі каталог товарів повністю порожній.</p>
            <p className="text-[10px] text-gray-300 font-semibold">Адміністрація Marketo вже працює над наповненням.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {categoriesWithCount.map((cat) => {
              const itemsCount = cat._count.products;

              return (
                <Link
                  key={cat.id}
                  href={`/catalog/${cat.slug}`} // Веде на щойно створену нами динамічну сторінку
                  className="bg-white border border-gray-150/60 rounded-3xl p-4 flex flex-col justify-between hover:shadow-lg hover:border-blue-200 transition duration-200 group relative focus:outline-none"
                >
                  <div className="space-y-4">
                    {/* КАРТКА ОБКЛАДИНКИ КАТЕГОРІЇ З BLOB ЗОБРАЖЕННЯМ */}
                    <div className="w-full aspect-video rounded-2xl bg-gray-50 border border-gray-100 flex items-center justify-center overflow-hidden relative shadow-xs">
                      {cat.imageUrl ? (
                        <img
                          src={cat.imageUrl}
                          alt={cat.name}
                          className="w-full h-full object-cover group-hover:scale-103 transition duration-300 animate-in fade-in"
                        />
                      ) : (
                        // Фолбек, якщо адмін створив категорію без завантаження фото
                        <div className="flex flex-col items-center gap-1.5 text-gray-300 select-none">
                          <FolderOpen size={36} className="text-gray-200" />
                          <span className="text-[10px] font-bold text-gray-400 bg-gray-100/50 px-2 py-0.5 rounded-md uppercase">Marketo</span>
                        </div>
                      )}
                    </div>

                    {/* НАЗВА ТА КІЛЬКІСТЬ ТОВАРІВ */}
                    <div className="px-1 space-y-1">
                      <h3 className="font-extrabold text-slate-900 text-base tracking-tight leading-tight group-hover:text-blue-600 transition-colors line-clamp-1">
                        {cat.name}
                      </h3>
                      
                      {/* Живий підрахунок асортименту в Neon */}
                      <div className="flex items-center gap-1.5 text-xs text-gray-400 font-semibold pt-0.5">
                        <Package size={14} className="text-gray-300" />
                        <span>
                          {itemsCount === 0 ? "Немає товарів" : 
                           itemsCount === 1 ? "1 товар" : 
                           itemsCount > 1 && itemsCount < 5 ? `${itemsCount} товари` : 
                           `${itemsCount} товарів`}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* НИЖНЯ ПАНЕЛЬ: СТРІЛКА-УКАЗНИК ПЕРЕХОДУ */}
                  <div className="pt-3 border-t border-gray-50 mt-4 flex justify-end items-center text-xs font-bold text-gray-400 group-hover:text-blue-600 transition-colors">
                    <span className="flex items-center gap-0.5 opacity-0 group-hover:opacity-100 group-hover:translate-x-0 -translate-x-2 transition duration-200 text-blue-600">
                      Перейти <ChevronRight size={14} />
                    </span>
                  </div>

                </Link>
              );
            })}
          </div>
        )}

      </div>
    </div>
  );
}
