import { cookies } from "next/headers";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import CheckoutFormClient from "./CheckoutFormClient";
import { ArrowLeft, Truck, LogIn, ShieldAlert } from "lucide-react";

export const metadata = {
  title: "Оформлення доставки | Marketo",
  description: "Швидке оформлення доставки замовлень Новою Поштою.",
};

export default async function CheckoutPage() {
  // 1. ЗЧИТУЄМО СЕСІЮ КОРИСТУВАЧА НА СЕРВЕРІ СТРОГО ЧЕРЕЗ КУКІ
  const cookieStore = await cookies();
  const userId = cookieStore.get("session_user_id")?.value || null;

  let userData = {
    name: "",
    phone: "",
    email: "",
  };

  if (userId) {
    // 🔥 ВИПРАВЛЕНО: Витягуємо тільки чисті String поля, жодних зв'язаних масивів реляцій
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: { 
        name: true, 
        phone: true,
        email: true
      }
    });

    if (user) {
      userData = {
        name: user.name || "",
        phone: user.phone || "", 
        email: user.email || "",
      };
    }
  }

  // 🛡️ ЗАХИСТ: Якщо користувач не авторизований, а схема вимагає обов'язковий userId для замовлення
  if (!userId) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4 sm:p-6 font-sans antialiased text-slate-800">
        <div className="bg-white border border-gray-150 p-6 sm:p-8 max-w-md w-full text-center shadow-xl space-y-5 rounded-3xl animate-in zoom-in-95 duration-200">
          <div className="w-14 h-14 bg-amber-50 text-amber-500 rounded-2xl mx-auto flex items-center justify-center shadow-xs border border-amber-100">
            <ShieldAlert size={28} className="stroke-[2.5]" />
          </div>
          <div className="space-y-2">
            <h2 className="text-xl font-black text-slate-900 tracking-tight">Потрібна авторизація</h2>
            <p className="text-xs sm:text-sm text-gray-400 font-semibold leading-relaxed">
              Для успішного запису фінансового чеку в базу Neon, будь ласка, увійдіть у свій особистий профіль Marketo перед покупкою.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <Link href="/catalog" className="w-full bg-gray-50 hover:bg-gray-100 border border-gray-200 text-gray-600 font-bold text-xs py-3.5 rounded-xl transition text-center flex items-center justify-center">
              Назад до каталогу
            </Link>
            <Link href="/auth/login" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-black text-xs py-3.5 rounded-xl shadow-md transition text-center flex items-center justify-center gap-2 group">
              <LogIn size={14} className="group-hover:translate-x-0.5 transition-transform" />
              Увійти в акаунт
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 text-slate-800 antialiased py-10 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-5xl mx-auto space-y-8">
        
        {/* ХЕДЕР СТОРІНКИ */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b pb-5 border-gray-200/60">
          <div className="space-y-1">
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight flex items-center gap-3">
              <span className="p-2.5 bg-blue-600 text-white rounded-2xl text-xl sm:text-2xl shadow-md shadow-blue-600/10">
                <Truck size={22} />
              </span>
              Оформлення доставки
            </h1>
          </div>
          <Link href="/cart" className="flex items-center gap-2 bg-white border border-gray-200 text-gray-600 px-4 py-2 rounded-xl font-bold text-xs sm:text-sm hover:bg-gray-50 hover:text-slate-800 transition shadow-xs">
            <ArrowLeft size={16} /> Назад до кошика
          </Link>
        </div>

        {/* СПУСКАЄМО ЧИСТІ СТРИНГОВІ ДАНІ З БАЗИ В КЛІЄНТСЬКУ ФОРМУ */}
        <CheckoutFormClient initialUserData={userData} />

      </div>
    </div>
  );
}
