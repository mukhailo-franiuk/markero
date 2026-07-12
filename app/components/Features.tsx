import Link from "next/link";
import { Truck, ShieldCheck, Headphones, Award, HeartHandshake } from "lucide-react";

const features = [
  { 
    icon: <Truck className="text-blue-600 group-hover:scale-110 transition duration-200" size={24} />, 
    title: "Швидка доставка", 
    desc: "по всій Україні",
    href: "/delivery"
  },
  { 
    icon: <ShieldCheck className="text-blue-600 group-hover:scale-110 transition duration-200" size={24} />, 
    title: "Безпечна оплата", 
    desc: "онлайн та при отриманні",
    href: "/payment-info"
  },
  { 
    icon: <Headphones className="text-blue-600 group-hover:scale-110 transition duration-200" size={24} />, 
    title: "Підтримка 24/7", 
    desc: "ми завжди поруч",
    href: "/support"
  },
  { 
    icon: <Award className="text-blue-600 group-hover:scale-110 transition duration-200" size={24} />, 
    title: "Гарантія якості", 
    desc: "на всі товари",
    href: "/warranty"
  },
  { 
    icon: <HeartHandshake className="text-amber-500 group-hover:scale-110 transition duration-200" size={24} />, 
    title: "Підтримуємо Україну", 
    desc: "разом до перемоги!",
    href: "/catalog/ukrainian-brands"
  },
];

export default function Features() {
  return (
    <section className="w-full bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      {/* 
        Мобільна версія: горизонтальний скрол (flex overflow-x-auto) з прихованим скролбаром
        Планшет/Десктоп: стандартна сітка (md:grid md:grid-cols-3 lg:grid-cols-5)
      */}
      <div className="flex overflow-x-auto scrollbar-none md:grid md:grid-cols-3 lg:grid-cols-5 divide-x divide-gray-50 md:divide-none snap-x snap-mandatory">
        {features.map((item, idx) => (
          <Link 
            key={idx} 
            href={item.href}
            className="flex items-start gap-3 p-4 sm:p-5 min-w-[240px] md:min-w-0 flex-shrink-0 snap-center hover:bg-gray-50/70 transition-colors duration-200 group"
          >
            {/* Контейнер для іконки з фіксованим розміром */}
            <div className="flex-shrink-0 mt-0.5 bg-blue-50/50 group-hover:bg-blue-50 p-2 rounded-xl transition-colors duration-200">
              {item.icon}
            </div>
            
            {/* Текстовий блок */}
            <div className="flex flex-col justify-center">
              <h4 className="font-extrabold text-xs sm:text-sm text-slate-900 group-hover:text-blue-600 transition-colors duration-200 leading-tight">
                {item.title}
              </h4>
              <p className="text-[11px] sm:text-xs text-gray-400 mt-0.5 font-medium leading-normal whitespace-nowrap md:whitespace-normal">
                {item.desc}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
