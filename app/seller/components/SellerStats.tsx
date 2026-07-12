interface SellerStatsProps {
  totalEarnings: number;
  productsCount: number;
}

export default function SellerStats({ totalEarnings, productsCount }: SellerStatsProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <div className="bg-white border border-gray-100 p-6 rounded-3xl shadow-sm">
        <span className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Мій чистий дохід</span>
        <span className="text-2xl font-black text-slate-900">{totalEarnings.toLocaleString("uk-UA")} ₴</span>
        <p className="text-[10px] text-emerald-500 font-bold mt-1">Тільки доставлені замовлення</p>
      </div>
      <div className="bg-white border border-gray-100 p-6 rounded-3xl shadow-sm">
        <span className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Усього товарів</span>
        <span className="text-2xl font-black text-slate-900">{productsCount} од.</span>
        <p className="text-[10px] text-blue-500 font-bold mt-1">Розміщено на маркетплейсі</p>
      </div>
    </div>
  );
}
