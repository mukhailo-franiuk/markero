// 🔽 НЕПРАВИЛЬНО (Викликає помилку Next.js):
// export default async function GlobalLoading() {

import { Loader2 } from "lucide-react";

// 🔥 ПРАВИЛЬНО (Синхронний React-компонент):
export default function GlobalLoading() {
  return (
    <div className="min-h-[75vh] w-full flex flex-col items-center justify-center p-4 font-sans text-slate-800 antialiased bg-gray-50/50">
      <div className="flex flex-col items-center gap-4 text-center max-w-xs animate-in fade-in duration-300">
        
        {/* ФІРМОВИЙ АНІМОВАНИЙ ЛОАДЕР */}
        <div className="relative flex items-center justify-center">
          <div className="absolute w-14 h-14 bg-blue-600/10 rounded-2xl animate-ping opacity-75" />
          <div className="w-12 h-12 bg-white border border-gray-150 rounded-2xl flex items-center justify-center shadow-md relative z-10">
            <Loader2 size={22} className="text-blue-600 animate-spin stroke-[2.5]" />
          </div>
        </div>

        {/* ТЕКСТОВИЙ СУПРОВІД */}
        <div className="space-y-1">
          <h3 className="text-sm font-black text-slate-900 uppercase tracking-wider">
            Завантаження
          </h3>
          <p className="text-[11px] text-gray-400 font-bold leading-normal uppercase tracking-wide">
            Синхронізація з Neon Postgres...
          </p>
        </div>

      </div>
    </div>
  );
}
