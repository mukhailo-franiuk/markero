"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { ShoppingCart, Tag, Search, SlidersHorizontal } from "lucide-react";

export default function ShopCatalogView({ products, categories }: any) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const filteredProducts = useMemo(() => {
    return products.filter((p: any) => {
      const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === "all" || p.categoryId === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [products, searchQuery, selectedCategory]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
      {/* Панель фільтрів ліворуч */}
      <div className="bg-white border p-6 rounded-3xl space-y-4">
        <div className="relative">
          <input type="text" placeholder="Пошук..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full pl-3 pr-8 py-2 border rounded-xl text-xs font-semibold" />
          <Search size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
        </div>
      </div>

      {/* Сітка товарів праворуч */}
      <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {filteredProducts.map((product: any) => {
          
          // 🔥 АВТОМАТИЧНИЙ ТИЖНЕВИЙ РОЗРАХУНОК НА КЛІЄНТІ ДЛЯ КРАМНИЦІ
          const ONE_WEEK_MS = 7 * 24 * 60 * 60 * 1000;
          const isNewProduct = (Date.now() - new Date(product.createdAt).getTime()) < ONE_WEEK_MS;

          return (
            <div key={product.id} className="bg-white border rounded-3xl p-4 flex flex-col justify-between relative overflow-hidden group">
              <div className="absolute top-3 left-3 flex flex-col gap-1 z-10">
                {product.discount && (
                  <span className="bg-red-500 text-white text-[9px] font-black px-2 py-0.5 rounded-md uppercase tracking-wider">
                    <Tag size={10} /> {product.discount}
                  </span>
                )}
                
                {/* 🔥 ДИНАМІЧНИЙ БЕЙДЖ: Показується тільки перший тиждень */}
                {isNewProduct && (
                  <span className="bg-blue-600 text-white text-[9px] font-black px-2 py-0.5 rounded-md uppercase tracking-wider shadow-xs anonymity animate-pulse">
                    🆕 Новинка
                  </span>
                )}
              </div>

              <div className="space-y-4">
                <Link href={`/product/${product.slug}`} className="w-full aspect-square rounded-2xl bg-gray-50 flex items-center justify-center overflow-hidden block">
                  {product.image ? <img src={product.image} alt="" className="w-full h-full object-contain" /> : <span>📦</span>}
                </Link>
                <h4 className="font-extrabold text-slate-900 text-sm line-clamp-2"><Link href={`/product/${product.slug}`}>{product.title}</Link></h4>
              </div>

              <div className="pt-4 border-t mt-4 flex items-center justify-between">
                <span className="text-base font-black text-slate-900">{product.price.toLocaleString("uk-UA")} ₴</span>
                <button type="button" className="bg-blue-600 text-white p-2.5 rounded-xl"><ShoppingCart size={15} /></button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
