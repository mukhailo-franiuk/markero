"use client";

import { useState } from "react";
import { updatePlanAction } from "@/app/actions/update-plan";
import { toast } from "react-hot-toast";

interface SellerTariffsProps {
  currentPlan: "FREE" | "MINI" | "PRO";
}

export default function SellerTariffs({ currentPlan }: SellerTariffsProps) {
  const [loadingPlan, setLoadingPlan] = useState<string | null>(null);

  const handlePlanChange = async (plan: "FREE" | "MINI" | "PRO") => {
    setLoadingPlan(plan);
    const billingToast = toast.loading(plan === "FREE" ? "Обробка..." : "Підключення платіжного шлюзу...");

    // Симулюємо секундну затримку банківського еквайрингу перед запитом до Neon
    await new Promise((resolve) => setTimeout(resolve, 1000));

    try {
      const result = await updatePlanAction(plan);
      setLoadingPlan(null);

      if (result.success) {
        toast.success(result.message || "Тариф оновлено!", { id: billingToast });
        window.location.reload(); // Перезавантажуємо сторінку для оновлення бейджів
      } else {
        toast.error(result.error || "Помилка оплати", { id: billingToast });
      }
    } catch (error) {
      setLoadingPlan(null);
      toast.error("Помилка з'єднання.", { id: billingToast });
    }
  };

  const tariffPlans = [
    {
      id: "FREE",
      name: "🆓 FREE",
      price: "0",
      period: "назавжди",
      limit: "До 1 товару",
      desc: "Стартовий пакет для знайомства з платформою та тестування функціоналу.",
      color: "border-gray-200 hover:border-gray-400",
      btnClass: "bg-gray-100 hover:bg-gray-200 text-slate-800"
    },
    {
      id: "MINI",
      name: "📦 MINI пакет",
      price: "199",
      period: "місяць",
      limit: "До 5 товарів",
      desc: "Ідеальний вибір для крафтових майстрів та невеликих локальних брендів.",
      color: "border-blue-200 hover:border-blue-400 bg-blue-50/10",
      btnClass: "bg-blue-600 hover:bg-blue-700 text-white shadow-md shadow-blue-600/10"
    },
    {
      id: "PRO",
      name: "🚀 PRO Безліміт",
      price: "499",
      period: "місяць",
      limit: "Безлімітно товарів",
      desc: "Професійне рішення для великих магазинів з автоматизацією та підтримкою.",
      color: "border-purple-200 hover:border-purple-400 bg-purple-50/10 ring-2 ring-purple-500/20",
      btnClass: "bg-purple-600 hover:bg-purple-700 text-white shadow-md shadow-purple-600/10"
    }
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      <div>
        <h3 className="text-xl font-extrabold text-slate-900 tracking-tight px-1">Тарифи та ліміти платформи</h3>
        <p className="text-xs text-gray-400 font-semibold mt-0.5 px-1">Оберіть оптимальний пакет для масштабування ваших продажів</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {tariffPlans.map((plan) => {
          const isCurrent = currentPlan === plan.id;
          return (
            <div 
              key={plan.id} 
              className={`bg-white border rounded-3xl p-6 flex flex-col justify-between shadow-xs transition duration-200 relative overflow-hidden ${plan.color}`}
            >
              {isCurrent && (
                <span className="absolute top-3 right-3 bg-emerald-500 text-white text-[9px] font-black px-2 py-0.5 rounded-md uppercase tracking-wider">
                  Активний
                </span>
              )}

              <div className="space-y-4">
                <div>
                  <h4 className="font-black text-slate-900 text-sm sm:text-base uppercase tracking-wide">{plan.name}</h4>
                  <div className="mt-2 flex items-baseline font-black text-slate-900">
                    <span className="text-2xl sm:text-3xl">{plan.price}</span>
                    <span className="text-xs text-gray-400 font-bold ml-1">₴ / {plan.period}</span>
                  </div>
                </div>

                <div className="inline-flex bg-gray-50 border px-2.5 py-1 rounded-xl text-xs font-black text-slate-700">
                  📋 {plan.limit}
                </div>

                <p className="text-xs text-gray-400 font-semibold leading-relaxed min-h-[48px]">
                  {plan.desc}
                </p>
              </div>

              <div className="pt-6 border-t border-gray-50 mt-6">
                <button
                  type="button"
                  disabled={isCurrent || loadingPlan !== null}
                  onClick={() => handlePlanChange(plan.id as any)}
                  className={`w-full py-2.5 rounded-xl text-xs font-bold transition active:scale-98 disabled:opacity-40 disabled:scale-100 disabled:cursor-not-allowed ${plan.btnClass}`}
                >
                  {loadingPlan === plan.id ? "Обробка..." : isCurrent ? "Поточний тариф" : plan.id === "FREE" ? "Перейти" : "Оплатити тариф"}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
