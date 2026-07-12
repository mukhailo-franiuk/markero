import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { Laptop, Shirt, Home, Baby, Sparkles, Trophy, Car, BookOpen, Percent, FolderOpen } from "lucide-react";

export default async function Navigation() {
  // 1. ВИТЯГУЄМО ЖИВІ КАТЕГОРІЇ З БАЗИ NEON ЧЕРЕЗ PRISMA 7
  const dbCategories = await prisma.category.findMany({
    select: {
      id: true,
      name: true,
      slug: true,
    },
    orderBy: {
      createdAt: "asc", 
    },
  });

  // Карта відповідності іконок за латинським slug для базових розділів
  const iconMap: Record<string, React.ReactNode> = {
    "electronics": <Laptop size={15} />,
    "clothes-shoes": <Shirt size={15} />,
    "home-garden": <Home size={15} />,
    "kids": <Baby size={15} />,
    "beauty-health": <Sparkles size={15} />,
    "sports": <Trophy size={15} />,
    "auto": <Car size={15} />,
    "books": <BookOpen size={15} />,
  };

  return (
    <nav className="bg-white border-b border-gray-100 overflow-x-auto scrollbar-none sticky top-[57px] lg:top-[93px] z-40 text-slate-800 antialiased font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ul className="flex items-center gap-6 py-2.5 text-xs sm:text-sm font-bold text-gray-500 min-w-max">
          
          {/* 🔥 2. ДИНАМІЧНИЙ РЕНДЕР КАТЕГОРІЙ З ПОСТГРЕСУ */}
          {dbCategories.slice(0 , 5).map((cat) => {
            // Якщо адмін створив нову категорію — підставиться красива іконка папки FolderOpen
            const currentIcon = iconMap[cat.slug] || <FolderOpen size={15} className="text-gray-400" />;

            return (
              <li key={cat.id} className="hover:text-blue-600 transition duration-150">
                {/* 🔥 ВИПРАВЛЕНО: Додано префікс /catalog/ до посилання */}
                <Link 
                  href={`/catalog/${cat.slug}`}
                  className="flex items-center gap-2 whitespace-nowrap py-1 focus:outline-none tracking-tight"
                >
                  {currentIcon}
                  {/* 🔥 ВИПРАВЛЕНО: Динамічно виводимо назву категорії з бази */}
                  <span className="text-slate-700 group-hover:text-blue-600 transition-colors">
                    {cat.name}
                  </span>
                </Link>
              </li>
            );
          })}

          {/* 3. СТАБІЛЬНИЙ КОМЕРЦІЙНИЙ БЛОК АКЦІЙ */}
          <li className="ml-auto pl-4 border-l border-gray-100 hidden sm:block">
            <Link 
              href="/catalog/promo"
              className="flex items-center gap-1.5 whitespace-nowrap text-amber-600 font-black uppercase tracking-wider text-[11px] bg-amber-50 border border-amber-100/50 px-2.5 py-1 rounded-xl hover:bg-amber-100 hover:text-amber-700 transition duration-150 focus:outline-none"
            >
              <Percent size={13} className="text-amber-500 animate-pulse" />
              <span>Акції</span>
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}

