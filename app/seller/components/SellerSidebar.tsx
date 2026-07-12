"use client";

interface SellerSidebarProps {
  activeTab: string;
  // 🔥 ВИПРАВЛЕНО: Додано "tariffs" у дозволені типи перемикання вкладок
  setActiveTab: (tab: "shop" | "products" | "orders" | "tariffs") => void;
  setIsLogoutModalOpen: (open: boolean) => void;
  sellerName: string;
  previewAvatar: string | null;
  shopName: string;
  isVerified: boolean;
  plan: "FREE" | "MINI" | "PRO";
}

export default function SellerSidebar({
  activeTab,
  setActiveTab,
  setIsLogoutModalOpen,
  sellerName,
  previewAvatar,
  shopName,
  isVerified,
  plan,
}: SellerSidebarProps) {
  return (
    <div className="bg-white border border-gray-100 p-6 rounded-3xl shadow-sm h-fit space-y-6">
      <div className="flex items-center gap-4">
        
        {/* Аватар з живим прев'ю або ініціалами */}
        <div className="w-14 h-14 rounded-full bg-blue-600 text-white font-black flex items-center justify-center text-xl shadow-md overflow-hidden flex-shrink-0 border-2 border-white select-none">
          {previewAvatar ? (
            <img src={previewAvatar} alt="Аватар продавця" className="w-full h-full object-cover" />
          ) : (
            (sellerName || "Продавець").substring(0, 2).toUpperCase()
          )}
        </div>
        
        <div className="min-w-0 flex-1">
          {/* Захист виведення імені в заголовку */}
          <h2 className="font-extrabold text-slate-900 tracking-tight leading-none truncate">
            {sellerName || "Продавець Marketo"}
          </h2>
          <div className="flex items-center gap-1.5 mt-1">
            <span className={`w-2 h-2 rounded-full ${isVerified ? "bg-emerald-500" : "bg-red-500"}`} />
            <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider truncate max-w-[120px]">
              {shopName}
            </span>
          </div>

          {/* Візуальний бейдж тарифного плану */}
          <div className="mt-2 flex">
            <span className={`px-2 py-0.5 rounded-md text-[9px] font-black uppercase tracking-wider border ${
              plan === "PRO" ? "bg-purple-50 text-purple-600 border-purple-100" :
              plan === "MINI" ? "bg-blue-50 text-blue-600 border-blue-100" :
              "bg-gray-100 text-gray-500 border-gray-200"
            }`}>
              {plan === "PRO" ? "🚀 PRO (Безліміт)" : plan === "MINI" ? "📦 MINI (До 5)" : "🆓 FREE (1 товар)"}
            </span>
          </div>
        </div>
      </div>

      {/* Навігаційний блок */}
      <nav className="flex flex-col gap-1.5 border-t pt-4 border-gray-100">
        {[
          { id: "shop", label: "Профіль продавця", icon: "👤" },
          { id: "products", label: "Керування товарами", icon: "📦" },
          { id: "orders", label: "Замовлення покупців", icon: "🧾" },
          { id: "tariffs", label: "Тарифи та оплата", icon: "💳" },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-xs sm:text-sm transition-all duration-200 ${
              activeTab === tab.id
                ? "bg-blue-600 text-white shadow-md shadow-blue-600/10 scale-102"
                : "text-gray-500 hover:bg-gray-50 hover:text-slate-800"
            }`}
          >
            <span>{tab.icon}</span>
            <span>{tab.label}</span>
          </button>
        ))}

        {/* 🔥 ВИПРАВЛЕНО: Повністю відновлено кнопку безпечного виходу */}
        <button
          onClick={() => setIsLogoutModalOpen(true)}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-xs sm:text-sm text-red-500 hover:bg-red-50 transition mt-4 text-left"
        >
          <span>🚪</span> Вийти з кабінету
        </button>
      </nav>

    </div>
  );
}



