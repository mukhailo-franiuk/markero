"use client";

import { useState } from "react";
import Link from "next/link";
import { logoutAction } from "@/app/actions/logout";
import { toast } from "react-hot-toast";
import { updateProfileAction } from "@/app/actions/update-profile";
interface CabinetContentProps {
  user: {
    name: string;
    email: string;
    phone: string;
    avatar: string | null;
    orders: Array<{
      id: string;
      number: number;
      status: string;
      date: string;
      total: number;
      items: Array<{ id: string; title: string; quantity: number; price: number; image: string | null }>;
    }>;
    favorites: Array<{
      id: string;
      title: string;
      price: number;
      oldPrice: number | null;
      discount: string | null;
      slug: string;
      image: string | null;
    }>;
  };
}

export default function CabinetContent({ user }: CabinetContentProps) {
  const [activeTab, setActiveTab] = useState<"profile" | "orders" | "favorites">("profile");
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  // 🌟 Усі стейти оголошено СТРОГО ПО ОДНОМУ РАЗУ:
  const [profileName, setProfileName] = useState(user.name);
  const [profilePhone, setProfilePhone] = useState(user.phone);
  const [profileEmail, setProfileEmail] = useState(user.email);
  const [previewImage, setPreviewImage] = useState<string | null>(user.avatar);

  return (
    <div className="min-h-screen bg-gray-50 text-slate-800 antialiased py-8 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-4 gap-8">

        {/* ЛІВА ЧАСТИНА: МЕНЮ */}
        <div className="bg-white border border-gray-100 p-6 rounded-3xl shadow-sm h-fit space-y-6">
          <div className="flex items-center gap-4">
            {/* Анімований круглий контейнер з підтримкою живого прев'ю фото профілю */}
            <div className="w-14 h-14 rounded-full bg-blue-600 text-white font-black flex items-center justify-center text-xl shadow-md overflow-hidden flex-shrink-0 border-2 border-white select-none">
              {previewImage ? (
                <img
                  src={previewImage}
                  alt="Аватар користувача"
                  className="w-full h-full object-cover"
                />
              ) : (
                user.name.substring(0, 2).toUpperCase()
              )}
            </div>

            <div className="min-w-0 flex-1">
              {/* Додано truncate для запобігання зламу верстки при довгому імені */}
              <h2 className="font-extrabold text-slate-900 tracking-tight leading-none truncate">
                {profileName}
              </h2>
              <p className="text-[11px] text-gray-400 font-bold mt-1">Особистий кабінет</p>
            </div>
          </div>


          <nav className="flex flex-col gap-1.5 border-t pt-4 border-gray-100">
            {[
              { id: "profile", label: "Мій профіль", icon: "👤" },
              { id: "orders", label: "Історія замовлень", icon: "🧾" },
              { id: "favorites", label: "Обрані товари", icon: "❤️" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-xs sm:text-sm transition-all duration-200 ${activeTab === tab.id
                  ? "bg-blue-600 text-white shadow-md shadow-blue-600/10 scale-102"
                  : "text-gray-500 hover:bg-gray-50 hover:text-slate-800"
                  }`}
              >
                <span>{tab.icon}</span>
                <span>{tab.label}</span>
              </button>
            ))}

            {/* Кнопка виходу тепер просто відкриває кастомне модальне вікно */}
            <button
              onClick={() => setIsLogoutModalOpen(true)}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-xs sm:text-sm text-red-500 hover:bg-red-50 transition mt-4"
            >
              <span>🚪</span> Вийти з кабінету
            </button>
          </nav>
        </div>

        {/* ПРАВА ЧАСТИНА */}
        <div className="lg:col-span-3">

          {/* ВКЛАДКА 1: ПРОФІЛЬ (ПОВНЕ РЕДАГУВАННЯ З VERCEL BLOB) */}
          {activeTab === "profile" && (
            <div className="bg-white border border-gray-100 p-6 sm:p-8 rounded-3xl shadow-sm space-y-6 animate-in fade-in duration-200">
              <div>
                <h3 className="text-xl font-extrabold text-slate-900 tracking-tight">Персональні дані</h3>
                <p className="text-xs text-gray-400 font-semibold mt-0.5">Ви можете вільно змінити будь-яку інформацію про себе, включаючи аватар, пошту та телефон</p>
              </div>

              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  setLoading(true);

                  const formData = new FormData(e.currentTarget);
                  const profileToast = toast.loading("Завантаження фото у Vercel Blob та оновлення профілю...");

                  const result = await updateProfileAction(formData);
                  setLoading(false);

                  if (result.success) {
                    toast.success(result.message || "Профіль успішно оновлено!", { id: profileToast });
                    window.location.reload(); // Перезавантаження для синхронізації з куками
                  } else {
                    toast.error(result.error || "Помилка оновлення", { id: profileToast });
                  }
                }}
                encType="multipart/form-data"
                className="space-y-6 pt-2"
              >
                {/* Інтерактивний блок Аватара з живим прев'ю файлу */}
                <div className="flex flex-col sm:flex-row items-center gap-5 p-5 bg-gray-50 rounded-2xl border border-gray-100">
                  <div className="w-16 h-16 rounded-full bg-blue-600 text-white font-black flex items-center justify-center text-xl shadow-md overflow-hidden flex-shrink-0 border-2 border-white select-none">
                    {previewImage ? (
                      <img src={previewImage} alt="Аватар профілю" className="w-full h-full object-cover" />
                    ) : (
                      user.name.substring(0, 2).toUpperCase()
                    )}
                  </div>

                  <div className="flex-1 w-full space-y-1">
                    <label className="block text-xs font-black text-gray-400 uppercase tracking-wider">Оновити фотографію профілю</label>
                    <div className="relative flex items-center">
                      <input
                        name="avatarFile"
                        type="file"
                        accept="image/*"
                        disabled={loading}
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            if (file.size > 2 * 1024 * 1024) {
                              toast.error("Файл занадто великий! Максимум 2 МБ.");
                              e.target.value = "";
                              return;
                            }
                            // Створюємо миттєве локальне прев'ю в кружечку профілю
                            setPreviewImage(URL.createObjectURL(file));
                          }
                        }}
                        className="w-full text-xs text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-black file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 file:cursor-pointer transition"
                      />
                    </div>
                    <p className="text-[10px] text-gray-400 font-semibold">Допустимі формати: JPG, PNG. Ліміт: 2 МБ.</p>
                  </div>
                </div>

                {/* Поля текстових даних профілю покупця */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 font-semibold text-sm">
                  <div>
                    <label className="block text-xs font-bold text-gray-400 mb-1.5 uppercase tracking-wider">Повне ім'я</label>
                    <input
                      name="name"
                      type="text"
                      required
                      disabled={loading}
                      value={profileName}
                      onChange={(e) => setProfileName(e.target.value)}
                      className="w-full bg-gray-50/50 border border-gray-200 rounded-xl px-4 py-2.5 text-slate-800 font-medium focus:outline-none focus:border-blue-500 transition disabled:opacity-60"
                      placeholder="Олександр В."
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-400 mb-1.5 uppercase tracking-wider">Електронна пошта</label>
                    <input
                      name="email"
                      type="email"
                      required
                      disabled={loading}
                      value={profileEmail}
                      onChange={(e) => setProfileEmail(e.target.value)}
                      className="w-full bg-gray-50/50 border border-gray-200 rounded-xl px-4 py-2.5 text-slate-800 font-medium focus:outline-none focus:border-blue-500 transition disabled:opacity-60 font-mono"
                      placeholder="alex@gmail.com"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold text-gray-400 mb-1.5 uppercase tracking-wider">Номер телефону</label>
                    <input
                      name="phone"
                      type="text"
                      disabled={loading}
                      value={profilePhone === "Не вказано" ? "" : profilePhone}
                      onChange={(e) => setProfilePhone(e.target.value)}
                      className="w-full bg-gray-50/50 border border-gray-200 rounded-xl px-4 py-2.5 text-slate-800 font-medium focus:outline-none focus:border-blue-500 transition disabled:opacity-60"
                      placeholder="+380990000000"
                    />
                  </div>
                </div>

                {/* Розумна деактивація кнопки збереження при відсутності змін */}
                <div className="pt-3 border-t border-gray-100 flex justify-end">
                  <button
                    type="submit"
                    disabled={
                      loading ||
                      (profileName === user.name &&
                        profilePhone === user.phone &&
                        profileEmail === user.email &&
                        previewImage === user.avatar)
                    }
                    className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs sm:text-sm px-6 py-2.5 rounded-xl transition active:scale-95 disabled:bg-gray-100 disabled:text-gray-400 disabled:shadow-none shadow-md shadow-blue-600/10"
                  >
                    {loading ? "Збереження..." : "Зберегти зміни"}
                  </button>
                </div>
              </form>
            </div>
          )}




          {/* ВКЛАДКА 2: ІСТОРІЯ ЗАМОВЛЕНЬ */}
          {activeTab === "orders" && (
            <div className="space-y-4 animate-in fade-in duration-200">
              <h3 className="text-xl font-extrabold text-slate-900 tracking-tight px-1">Мої замовлення</h3>
              {user.orders.length === 0 ? (
                <div className="bg-white border border-gray-100 p-8 rounded-3xl text-center text-xs font-bold text-gray-400">
                  Ви ще не здійснювали покупок на Marketo.
                </div>
              ) : (
                user.orders.map((order) => (
                  <div key={order.id} className="bg-white border border-gray-100 rounded-3xl p-5 shadow-xs space-y-4">
                    <div className="flex flex-wrap justify-between items-center gap-2 border-b pb-3 border-gray-100">
                      <div className="text-sm font-extrabold text-slate-900">
                        Замовлення <span className="font-mono text-gray-400">#{order.number}</span> від {order.date}
                      </div>
                      <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase ${order.status === "DELIVERED" ? "bg-emerald-50 text-emerald-600" :
                        order.status === "PENDING" ? "bg-amber-50 text-amber-600" : "bg-blue-50 text-blue-600"
                        }`}>{order.status}</span>
                    </div>

                    <div className="divide-y divide-gray-50">
                      {order.items.map((item) => (
                        <div key={item.id} className="py-3 flex justify-between items-center text-xs sm:text-sm font-bold">
                          <div className="flex items-center gap-3 text-slate-700">
                            <div className="w-8 h-8 rounded-lg bg-gray-50 border flex items-center justify-center overflow-hidden flex-shrink-0">
                              {item.image ? (
                                <img src={item.image} alt={item.title} className="w-full h-full object-contain" />
                              ) : (
                                <span className="text-base">📦</span>
                              )}
                            </div>
                            <div className="flex flex-col sm:flex-row sm:items-center gap-0.5 sm:gap-2">
                              <span className="line-clamp-1">{item.title}</span>
                              <span className="text-gray-400 text-xs font-semibold">x{item.quantity}</span>
                            </div>
                          </div>
                          <span className="text-slate-900 whitespace-nowrap ml-4">{(item.price * item.quantity).toLocaleString("uk-UA")} ₴</span>
                        </div>
                      ))}
                    </div>
                    <div className="flex justify-between items-center pt-3 border-t border-gray-100 text-sm font-black">
                      <span className="text-gray-400">Разом до сплати:</span>
                      <span className="text-blue-600 text-base">{order.total.toLocaleString("uk-UA")} ₴</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {/* ВКЛАДКА 3: ОБРАНЕ */}
          {activeTab === "favorites" && (
            <div className="space-y-4 animate-in fade-in duration-200">
              <h3 className="text-xl font-extrabold text-slate-900 tracking-tight px-1">Обрані товари</h3>
              {user.favorites.length === 0 ? (
                <div className="bg-white border border-gray-100 p-8 rounded-3xl text-center text-xs font-bold text-gray-400">
                  Ваш список обраних товарів поки порожній.
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {user.favorites.map((prod) => (
                    <Link
                      key={prod.id}
                      href={`/product/${prod.slug}`}
                      className="bg-white border border-gray-100 rounded-2xl p-4 flex flex-col relative group hover:shadow-md transition"
                    >
                      {prod.discount && (
                        <span className="absolute top-3 left-3 bg-red-500 text-white text-[10px] font-black px-1.5 py-0.5 rounded-md z-10">
                          {prod.discount}
                        </span>
                      )}
                      <div className="h-32 w-full flex items-center justify-center bg-gray-50/50 rounded-xl overflow-hidden mb-3 group-hover:scale-102 transition">
                        {prod.image ? (
                          <img src={prod.image} alt={prod.title} className="w-full h-full object-contain p-2" />
                        ) : (
                          <span className="text-3xl">📦</span>
                        )}
                      </div>
                      <h4 className="text-xs font-bold text-gray-700 line-clamp-2 min-h-[32px] mb-2">{prod.title}</h4>
                      <div className="mt-auto flex flex-col font-black text-slate-900 text-sm">
                        {prod.oldPrice && <span className="text-[10px] text-gray-400 line-through font-bold">{prod.oldPrice.toLocaleString("uk-UA")} ₴</span>}
                        <span>{prod.price.toLocaleString("uk-UA")} ₴</span>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          )}

        </div>
      </div>

      {/* 
        СУЧАСНЕ МОДАЛЬНЕ ВІКНО ПІТВЕРДЖЕННЯ ВИХОДУ (Заміна confirm)
        Розташовується ізольовано в самому кінці розмітки компонента
      */}
      {isLogoutModalOpen && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center z-50 p-4 animate-in fade-in duration-200">
          <div className="bg-white border border-gray-100 p-6 rounded-3xl max-w-sm w-full space-y-5 shadow-2xl animate-in zoom-in-95 duration-200 text-center">
            <div className="text-3xl select-none">🚪</div>
            <div className="space-y-1.5">
              <h3 className="text-lg font-black text-slate-900 tracking-tight">Вихід з кабінету</h3>
              <p className="text-xs text-gray-400 font-semibold leading-relaxed">
                Ви впевнені, що хочете вийти зі свого особистого профілю? Щоб увійти знову, знадобиться пароль.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3 pt-1">
              <button
                onClick={() => setIsLogoutModalOpen(false)}
                className="bg-gray-100 hover:bg-gray-200 text-gray-600 font-bold text-xs py-3 rounded-xl transition active:scale-95"
              >
                Скасувати
              </button>
              <button
                onClick={async () => {
                  setIsLogoutModalOpen(false);
                  toast.loading("Очищення сесії...");
                  await logoutAction();
                }}
                className="bg-red-500 hover:bg-red-600 text-white font-bold text-xs py-3 rounded-xl transition active:scale-95 shadow-md shadow-red-500/10"
              >
                Вийти
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

