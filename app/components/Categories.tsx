import Link from "next/link";
import { prisma } from "@/lib/prisma";

export default async function Categories() {
  // 🔥 1. ВИТЯГУЄМО РЕАЛЬНІ КАТЕГОРІЇ З БАЗИ NEON ЧЕРЕЗ PRISMA 7
  // Беремо перші 8 штук, які мають іконки, відсортовані від нових до старих
  const dbCategories = await prisma.category.findMany({
    take: 8,
    select: {
      id: true,
      name: true,
      slug: true,
      imageUrl: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  // Масив пастельних Tailwind-фонів для іконок, які циклічно підставлятимуться за індексом
  const bgColors = [
    "bg-gray-100",
    "bg-amber-100",
    "bg-emerald-100",
    "bg-orange-100",
    "bg-pink-100",
    "bg-indigo-100",
    "bg-slate-200",
    "bg-blue-100"
  ];

  return (
    <section className="space-y-4 text-slate-800 antialiased">
      <div className="flex justify-between items-center">
        <h3 className="text-xl font-extrabold text-slate-900 tracking-tight">Популярні категорії</h3>
        <Link href="/catalog" className="text-xs font-bold text-blue-600 hover:text-blue-700 transition">
          Переглянути всі
        </Link>
      </div>

      {dbCategories.length === 0 ? (
        // Якщо адмін ще нічого не створив, показуємо акуратний заглушку-бейдж
        <div className="text-center py-8 text-xs font-bold text-gray-400 border border-dashed rounded-2xl border-gray-200">
          Каталог категорій наразі оновлюється платформною Marketo.
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
          {dbCategories.map((cat, idx) => {
            // Циклічно вибираємо колір фону: якщо категорій більше ніж 8, оператор % не дозволить вийти за межі масиву
            const currentBg = bgColors[idx % bgColors.length];

            return (
              <Link 
                key={cat.id} 
                href={`/catalog/${cat.slug}`} // 🔥 Використовує реальний згенерований латинський slug
                className="bg-white border border-gray-100 rounded-2xl p-4 flex flex-col items-center text-center gap-3 hover:shadow-md hover:border-blue-200 transition group focus:outline-none"
              >
                {/* Круглий контейнер іконки */}
                <div className={`w-16 h-16 ${currentBg} rounded-full flex items-center justify-center overflow-hidden group-hover:scale-105 transition shadow-xs`}>
                  {cat.imageUrl ? (
                    // 🔥 Рендеримо реальну обкладинку з Vercel Blob
                    <img 
                      src={cat.imageUrl} 
                      alt={cat.name} 
                      className="w-full h-full object-cover animate-in fade-in duration-300" 
                    />
                  ) : (
                    // Фолбек на випадок якщо адмін не завантажив зображення
                    <span className="text-xl select-none">📁</span>
                  )}
                </div>
                <span className="text-xs font-bold text-slate-800 leading-tight tracking-tight max-w-full truncate px-1">
                  {cat.name}
                </span>
              </Link>
            );
          })}
        </div>
      )}
    </section>
  );
}

