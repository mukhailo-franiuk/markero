"use client";

import { useState } from "react";
// ВИНЕСЕНО ОКРЕМО: Виправляємо шляхи імпорту на правильну структуру підпапок
import SellerSidebar from "./components/SellerSidebar";
import SellerStats from "./components/SellerStats";
import SellerProfileForm from "./components/SellerProfileForm";
import SellerProductsTable from "./components/SellerProductsTable";
import SellerOrdersBlock from "./components/SellerOrdersBlock";
import SellerModalsBlock from "./components/SellerModalsBlock";
import SellerTariffs from "./components/SellerTariffs";

export default function SellerCabinetContent({ shop, categories }: any) {
  const [activeTab, setActiveTab] = useState<"shop" | "products" | "orders" | "tariffs">("shop");
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);
  const [isAddProductModalOpen, setIsAddProductModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  // Суворий захист fallback на випадок null/undefined значень із бази Neon
  const [sellerName, setSellerName] = useState(shop.profile?.name || "Продавець Marketo");
  const [sellerEmail, setSellerEmail] = useState(shop.profile?.email || "");
  const [sellerPhone, setSellerPhone] = useState(shop.profile?.phone || "Не вказано");
  const [previewAvatar, setPreviewAvatar] = useState<string | null>(shop.profile?.avatar || null);

  return (
    <div className="min-h-screen bg-gray-50 text-slate-800 antialiased py-8 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-4 gap-8">

        {/* ЛІВА ЧАСТИНА: СИДБАР */}
        <SellerSidebar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          setIsLogoutModalOpen={setIsLogoutModalOpen}
          sellerName={sellerName}
          previewAvatar={previewAvatar}
          shopName={shop.shopName}
          isVerified={shop.isVerified}
          plan={shop.plan || "FREE"}
        />

        {/* ПРАВА ЧАСТИНА: КОНТЕНТ ВКЛАДОК */}
        <div className="lg:col-span-3">

          {/* ВКЛАДКА 1: ПРОФІЛЬ ТА СТАТИСТИКА */}
          {activeTab === "shop" && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <SellerStats totalEarnings={shop.totalEarnings} productsCount={shop.products.length} />
              <SellerProfileForm
                loading={loading} setLoading={setLoading} shop={shop}
                previewAvatar={previewAvatar} setPreviewAvatar={setPreviewAvatar}
                sellerName={sellerName} setSellerName={setSellerName}
                sellerEmail={sellerEmail} setSellerEmail={setSellerEmail}
                sellerPhone={sellerPhone} setSellerPhone={setSellerPhone}
              />
            </div>
          )}

          {/* ВКЛАДКА 2: КЕРУВАННЯ ТОВАРАМИ */}
          {activeTab === "products" && (
            <SellerProductsTable products={shop.products} setIsAddProductModalOpen={setIsAddProductModalOpen} />
          )}

          {/* ВКЛАДКА 3: ЗАМОВЛЕННЯ */}
          {activeTab === "orders" && (
            <SellerOrdersBlock orders={shop.orders} />
          )}

          {/* ВКЛАДКА 4: ТАРИФИ ТА ОПЛАТА */}
          {activeTab === "tariffs" && (
            <SellerTariffs currentPlan={shop.plan || "FREE"} />
          )}

        </div>
      </div>

      {/* ГЛОБАЛЬНІ МОДАЛЬНІ ВІКНА */}
      <SellerModalsBlock
        isLogoutModalOpen={isLogoutModalOpen} setIsLogoutModalOpen={setIsLogoutModalOpen}
        isAddProductModalOpen={isAddProductModalOpen} setIsAddProductModalOpen={setIsAddProductModalOpen}
        loading={loading} setLoading={setLoading} categories={categories}
      />

    </div>
  );
}

