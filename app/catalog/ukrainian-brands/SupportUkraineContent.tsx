"use client";

import Link from "next/link";

// Тестові дані українських брендів на маркетплейсі
const localBrands = [
  { id: 1, name: "Кава по-львівськи", category: "Продукти харчування", emoji: "☕", itemsCount: 42, slug: "lviv-coffee" },
  { id: 2, name: "Козацький Одяг", category: "Текстиль та одяг", emoji: "👕", itemsCount: 118, slug: "kozaks-wear" },
  { id: 3, name: "Гуцульська Кераміка", category: "Дім та декор", emoji: "🏺", itemsCount: 29, slug: "hutsul-decor" },
  { id: 4, name: "Карпатські Трави", category: "Краса та здоров'я", emoji: "🌿", itemsCount: 65, slug: "carpathian-herbs" },
  { id: 5, name: "Волинська Іграшка", category: "Дитячі товари", emoji: "🧸", itemsCount: 54, slug: "volyn-toys" },
  { id: 6, name: "Київська Книгарня", category: "Книги та канцтовари", emoji: "📚", itemsCount: 88, slug: "kyiv-books" },
];

export default function SupportUkraineContent() {
  return (
    <div className="min-h-screen bg-gray-50 text-slate-800 antialiased py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-10">
        
        {/* Хлібні крихти */}
        <nav className="text-xs sm:text-sm text-gray-400 font-semibold flex items-center gap-2">
          <Link href="/" className="hover:text-blue-600 transition">Головна</Link>
          <span>/</span>
          <span className="text-gray-600">Підтримуємо Україну</span>
        </nav>

        {/* Великий Патріотичний Банер */}
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-blue-500 to-amber-400 p-8 sm:p-12 text-white shadow-xl shadow-blue-500/10">
          {/* Напівпрозорий шар для читабельності тексту */}
          <div className="absolute inset-0 bg-slate-900/10 backdrop-blur-xs"></div>
          
          <div className="relative z-10 max-w-xl space-y-4">
            <span className="bg-white text-blue-600 font-black text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-md inline-block shadow-xs">
              Зроблено в Україні 🇺🇦
            </span>
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight leading-none">
              Разом до перемоги економіки!
            </h1>
            <p className="text-sm sm:text-base text-white/90 font-bold leading-relaxed">
              Кожна покупка товару українського виробництва на Marketo — це підтримка локальних робочих місць, сплата податків та прямий внесок у стабільність нашої держави.
            </p>
          </div>
        </div>

        {/* Чому це важливо: Інфо-картки */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white border border-gray-100 rounded-2xl p-5 space-y-2 shadow-xs">
            <div className="text-2xl">💼</div>
            <h3 className="font-extrabold text-sm text-slate-900">Підтримка бізнесу</h3>
            <p className="text-xs text-gray-400 font-semibold leading-normal">Допомагаємо малим крафтовим виробникам та сімейним мануфактурам розвиватися.</p>
          </div>
          <div className="bg-white border border-gray-100 rounded-2xl p-5 space-y-2 shadow-xs">
            <div className="text-2xl">🌱</div>
            <h3 className="font-extrabold text-sm text-slate-900">Екологічність</h3>
            <p className="text-xs text-gray-400 font-semibold leading-normal">Локальне виробництво зменшує транспортний слід та підтримує екологію країни.</p>
          </div>
          <div className="bg-white border border-gray-100 rounded-2xl p-5 space-y-2 shadow-xs">
            <div className="text-2xl">🎖️</div>
            <h3 className="font-extrabold text-sm text-slate-900">Особлива якість</h3>
            <p className="text-xs text-gray-400 font-semibold leading-normal">Товари, виготовлені з душею, проходять суворий ручний та локальний контроль якості.</p>
          </div>
        </div>

        {/* Секція локальних брендів */}
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">Популярні українські бренди</h2>
            <span className="text-xs text-gray-400 font-bold">{localBrands.length} брендів</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {localBrands.map((brand) => (
              <Link
                key={brand.id}
                href={`/catalog/ukrainian-brands/${brand.slug}`}
                className="bg-white border border-gray-100 rounded-2xl p-5 flex items-center justify-between group hover:shadow-md hover:border-blue-200 transition"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center text-2xl group-hover:scale-105 transition-transform">
                    {brand.emoji}
                  </div>
                  <div>
                    <h4 className="font-extrabold text-sm text-slate-900 group-hover:text-blue-600 transition-colors">
                      {brand.name}
                    </h4>
                    <p className="text-[11px] text-gray-400 font-semibold mt-0.5">{brand.category}</p>
                  </div>
                </div>
                <span className="text-xs font-bold text-gray-400 bg-gray-50 px-2.5 py-1 rounded-md group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">
                  {brand.itemsCount} тов.
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* Благодійний Віджет магазину */}
        <div className="bg-blue-50/50 rounded-3xl p-6 sm:p-8 border border-blue-100 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <h3 className="font-extrabold text-lg text-blue-950 flex items-center justify-center md:justify-start gap-2">
              🕊️ Благодійна ініціатива Marketo
            </h3>
            <p className="text-xs sm:text-sm text-blue-700/80 font-semibold leading-relaxed max-w-xl">
              5% від прибутку з кожного придбаного товару в цьому розділі ми щомісяця перераховуємо на перевірені гуманітарні та волонтерські фонди України. Звіти публікуються у нашому блозі.
            </p>
          </div>
          <Link 
            href="/catalog" 
            className="bg-blue-600 text-white font-bold text-xs sm:text-sm px-6 py-3.5 rounded-xl hover:bg-blue-700 transition active:scale-98 shadow-md shadow-blue-600/10 whitespace-nowrap"
          >
            До покупок бренду
          </Link>
        </div>

      </div>
    </div>
  );
}
