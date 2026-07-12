"use client";

import { useState } from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { createOrderAction } from "@/app/actions/create-order";
import { toast } from "react-hot-toast";
import { CreditCard, ShieldCheck, CheckCircle2, ShoppingBag } from "lucide-react";

export default function CheckoutFormClient({ initialUserData }: { initialUserData: any }) {
  const { cartItems, cartTotal, cartCount, clearCart } = useCart();
  const [loading, setLoading] = useState(false);
  const [successOrderNumber, setSuccessOrderNumber] = useState<string | null>(null);

  const handleSubmitOrder = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (loading) return;
    setLoading(true);

    const t = toast.loading("Створення замовлення та реєстрація чеку в Neon...");
    const formData = new FormData(e.currentTarget);

    const itemsPayload = cartItems.map((item) => ({
      id: item.id,
      price: item.price,
      quantity: item.quantity,
    }));

    try {
      const res = await createOrderAction(formData, itemsPayload);
      setLoading(false);

      if (res.success) {
        toast.success(res.message || "Успішно замовленo!", { id: t });
        setSuccessOrderNumber(res.orderNumber || "Успішно");
        clearCart();
      } else {
        toast.error(res.error || "Помилка", { id: t });
      }
    } catch {
      setLoading(false);
      toast.error("Помилка зв'язку з базою Postgres.", { id: t });
    }
  };

  if (successOrderNumber) {
    return (
      <div className="bg-white border border-gray-150 p-6 sm:p-10 max-w-md mx-auto text-center shadow-xl space-y-6 rounded-3xl animate-in zoom-in-95 duration-200">
        <div className="w-16 h-16 bg-emerald-50 text-emerald-500 rounded-2xl mx-auto flex items-center justify-center shadow-xs border border-emerald-100">
          <CheckCircle2 size={32} className="stroke-[2.5]" />
        </div>
        <div className="space-y-2">
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">Замовлення прийнято!</h2>
          <p className="text-xs sm:text-sm text-gray-400 font-semibold leading-relaxed">Номер вашого фінансового чеку:</p>
          <div className="bg-gray-50 border border-gray-200 px-5 py-3 rounded-2xl text-xl font-mono font-black text-blue-600 tracking-wider max-w-max mx-auto">
            #{successOrderNumber}
          </div>
        </div>
        <Link href="/catalog" className="block w-full bg-blue-600 hover:bg-blue-700 text-white font-black text-xs py-3.5 rounded-xl shadow-md transition">
          Повернутись до каталогу
        </Link>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="text-center py-12 font-bold text-sm text-gray-400 bg-white border border-dashed rounded-3xl max-w-md mx-auto">
        Ваш кошик порожній. Оформлення неможливе.
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmitOrder} className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
      
      {/* ОДЕРЖУВАЧ */}
      <div className="lg:col-span-3 bg-white border border-gray-150/60 p-6 rounded-3xl shadow-xs space-y-5 text-xs font-bold text-gray-400">
        <h3 className="text-sm font-black text-slate-900 uppercase tracking-wider border-b pb-3 flex items-center gap-2">
          👤 Контактні дані одержувача
        </h3>
        
        <div className="space-y-4">
          <div>
            <label className="block mb-1.5 uppercase tracking-wide">Прізвище та Ім'я</label>
            {/* 🔥 АВТОЗАПОВНЕННЯ: Підставляємо ім'я з бази */}
            <input name="name" type="text" required disabled={loading} defaultValue={initialUserData.name} placeholder="Іванов Іван" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm text-slate-900 font-medium focus:outline-none focus:border-blue-500 transition" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block mb-1.5 uppercase tracking-wide">Номер телефону</label>
              {/* 🔥 АВТОЗАПОВНЕННЯ: Підставляємо телефон із бази */}
              <input name="phone" type="tel" required disabled={loading} defaultValue={initialUserData.phone} placeholder="+380971234567" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm text-slate-900 font-medium focus:outline-none focus:border-blue-500 transition" />
            </div>
            <div>
              <label className="block mb-1.5 uppercase tracking-wide">Електронна пошта</label>
              {/* 🔥 АВТОЗАПОВНЕННЯ: Підставляємо email із бази */}
              <input name="email" type="email" disabled={loading} defaultValue={initialUserData.email} placeholder="ivan@gmail.com" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm text-slate-900 font-medium focus:outline-none focus:border-blue-500 transition" />
            </div>
          </div>
        </div>

        <h3 className="text-sm font-black text-slate-900 uppercase tracking-wider border-b pb-3 pt-3 flex items-center gap-2">
          📦 Відділення Нової Пошти
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="sm:col-span-1">
            <label className="block mb-1.5 uppercase tracking-wide">Місто</label>
            <input name="city" type="text" required disabled={loading} placeholder="Київ, Львів" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm text-slate-900 font-medium focus:outline-none focus:border-blue-500 transition" />
          </div>
          <div className="sm:col-span-2">
            <label className="block mb-1.5 uppercase tracking-wide">№ Відділення або Поштомат</label>
            <input name="warehouse" type="text" required disabled={loading} placeholder="Відділення №1 (вул. Головна, 15)" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm text-slate-900 font-medium focus:outline-none focus:border-blue-500 transition" />
          </div>
        </div>
      </div>

      {/* ПРАВА ПАНЕЛЬ ПІДРАХУНКУ */}
      <div className="lg:col-span-2 bg-white border border-gray-150/60 p-6 rounded-3xl shadow-xs space-y-5 lg:sticky lg:top-[160px]">
        <h3 className="font-extrabold text-xs uppercase tracking-wider text-gray-400 border-b pb-3 flex items-center gap-2">
          🧾 Склад вашого замовлення
        </h3>

        <div className="max-h-40 overflow-y-auto divide-y divide-gray-100 pr-1 space-y-2">
          {cartItems.map((item) => (
            <div key={item.id} className="flex items-center justify-between gap-3 text-xs pt-2 font-bold">
              <span className="text-slate-800 truncate max-w-[180px]">{item.title}</span>
              <span className="text-gray-400 font-medium whitespace-nowrap">{item.quantity} шт. х {item.price.toLocaleString("uk-UA")} ₴</span>
            </div>
          ))}
        </div>

        <div className="space-y-3 text-xs font-bold text-gray-500 pt-3 border-t">
          <div className="flex justify-between">
            <span>Усього позицій:</span>
            <span className="text-slate-800 font-extrabold">{cartCount} шт.</span>
          </div>
          <div className="flex justify-between items-baseline pt-2 border-t border-dashed">
            <span className="text-sm font-extrabold text-slate-900">Сума до сплати:</span>
            <span className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
              {cartTotal.toLocaleString("uk-UA")}{" "}
              <span className="text-sm font-bold text-blue-600">₴</span>
            </span>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs sm:text-sm py-4 px-4 rounded-xl shadow-md transition active:scale-98 flex items-center justify-center gap-2 focus:outline-none cursor-pointer disabled:bg-slate-800 disabled:text-slate-600"
        >
          <CreditCard size={16} />
          {loading ? "Запис чеку в Neon..." : "Підтвердити та замовити"}
        </button>

        <div className="flex items-center gap-2 p-3 bg-gray-50 rounded-xl border border-gray-100 text-[10px] text-gray-400 font-semibold leading-tight">
          <ShieldCheck size={22} className="text-blue-500 flex-shrink-0" />
          <span>Ваші дані підтягнуто автоматично та захищено шифруванням платформи Marketo.</span>
        </div>
      </div>

    </form>
  );
}
