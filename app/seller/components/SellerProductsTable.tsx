"use client";

interface ProductItem {
  id: string;
  title: string;
  price: number;
  category: string;
  isActive: boolean;
  image: string | null;
}

interface SellerProductsTableProps {
  products: ProductItem[];
  setIsAddProductModalOpen: (open: boolean) => void;
}

export default function SellerProductsTable({ products, setIsAddProductModalOpen }: SellerProductsTableProps) {
  return (
    <div className="bg-white border border-gray-100 p-6 sm:p-8 rounded-3xl shadow-sm space-y-6 animate-in fade-in duration-200">
      <div className="flex flex-wrap justify-between items-center gap-4">
        <h3 className="text-lg font-extrabold text-slate-900 tracking-tight">Мій каталог товарів</h3>
        <button 
          onClick={() => setIsAddProductModalOpen(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs sm:text-sm px-4 py-2.5 rounded-xl shadow-xs transition active:scale-95"
        >
          ➕ Додати новий товар
        </button>
      </div>

      {products.length === 0 ? (
        <div className="text-center py-12 text-xs font-bold text-gray-400 border border-dashed rounded-2xl">
          Ви ще не додали жодного товару до вашої крамниці.
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-bold border-collapse">
            <thead>
              <tr className="text-gray-400 border-b uppercase text-[10px]">
                <th className="pb-3">Товар</th>
                <th className="pb-3">Категорія</th>
                <th className="pb-3">Статус</th>
                <th className="pb-3 text-right">Ціна</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 text-slate-600">
              {products.map((p) => (
                <tr key={p.id} className="hover:bg-gray-50/50 transition">
                  <td className="py-3.5 flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-gray-50 border flex items-center justify-center overflow-hidden flex-shrink-0">
                      {p.image ? (
                        <img src={p.image} alt={p.title} className="w-full h-full object-cover" />
                      ) : (
                        <span className="text-sm">📦</span>
                      )}
                    </div>
                    <span className="text-slate-900 font-extrabold max-w-[200px] truncate">{p.title}</span>
                  </td>
                  <td>{p.category}</td>
                  <td>
                    <span className={`px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-wider ${
                      p.isActive ? "bg-emerald-50 text-emerald-600" : "bg-gray-100 text-gray-500"
                    }`}>
                      {p.isActive ? "Активний" : "Прихований"}
                    </span>
                  </td>
                  <td className="text-right font-black text-slate-900">{p.price.toLocaleString("uk-UA")} ₴</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
