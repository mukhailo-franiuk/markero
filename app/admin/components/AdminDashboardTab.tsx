"use client";

interface AdminDashboardTabProps {
  totalRevenue: number; // Додаємо реальний оборот у типи
  recentOrders: any[];
  shopsCount: number;
  productsCount: number;
  usersCount: number;
  monthlyData: any[];
}

export default function AdminDashboardTab({
  totalRevenue,
  recentOrders,
  shopsCount,
  productsCount,
  usersCount,
  monthlyData,
}: AdminDashboardTabProps) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-slate-950 border border-slate-800 p-5 rounded-2xl flex flex-col justify-between hover:border-blue-500/50 transition">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Загальний Оборот</span>
          {/* 🔥 ВИПРАВЛЕНО: Рендеримо реальну суму з бази Neon з гарним розділювачем тисяч */}
          <span className="text-xl sm:text-2xl font-black text-white">
            {totalRevenue.toLocaleString("uk-UA")}{" "}
            <span className="text-sm font-medium text-blue-500">₴</span>
          </span>
        </div>
        <div className="bg-slate-950 border border-slate-800 p-5 rounded-2xl flex flex-col justify-between hover:border-amber-500/50 transition">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Замовлення</span>
          <span className="text-xl sm:text-2xl font-black text-white">{recentOrders.length} од.</span>
        </div>
        <div className="bg-slate-950 border border-slate-800 p-5 rounded-2xl flex flex-col justify-between hover:border-purple-500/50 transition">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Крамниці</span>
          <span className="text-xl sm:text-2xl font-black text-white">{shopsCount} фірм</span>
        </div>
        <div className="bg-slate-950 border border-slate-800 p-5 rounded-2xl flex flex-col justify-between hover:border-emerald-500/50 transition">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Користувачі</span>
          <span className="text-xl sm:text-2xl font-black text-white">{usersCount} акаунтів</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-slate-950 border border-slate-800 p-5 rounded-3xl flex flex-col justify-between">
          <h3 className="font-extrabold text-sm text-white uppercase tracking-wider mb-4">Динаміка доходів</h3>
          <div className="flex items-end justify-between h-48 px-2 border-b border-slate-800">
            {monthlyData.map((bar, idx) => (
              <div key={idx} className="flex flex-col items-center gap-2 group flex-1">
                <div style={{ height: `${bar.value}%` }} className="w-7 sm:w-8 bg-blue-600 rounded-t-lg transition-all duration-1000" />
                <span className="text-[10px] font-bold text-slate-400">{bar.month}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-slate-950 border border-slate-800 p-5 rounded-3xl lg:col-span-2 space-y-4">
          <h3 className="font-extrabold text-sm text-white uppercase tracking-wider">Останні транзакції</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-bold">
              <thead>
                <tr className="text-slate-400 border-b border-slate-800 uppercase text-[10px]">
                  <th className="pb-2">№ Чека</th>
                  <th className="pb-2">Покупець</th>
                  <th className="pb-2">Сума</th>
                  <th className="pb-2 text-right">Статус</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-900 text-slate-300">
                {recentOrders.map((o) => (
                  <tr key={o.id} className="hover:bg-slate-900/50 transition">
                    <td className="py-3 font-mono">#{o.number}</td>
                    <td className="py-3 text-white">{o.customer}</td>
                    <td className="py-3 font-black">{o.amount.toLocaleString("uk-UA")} ₴</td>
                    <td className="py-3 text-right">
                      <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 text-[10px] font-black">
                        {o.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
