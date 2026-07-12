import Link from "next/link";

export default function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2.5 select-none group">
      {/* Іконка з буквою M */}
      <div className="relative w-11 h-11 bg-amber-400 rounded-xl flex items-center justify-center shadow-sm group-hover:bg-amber-500 transition-colors duration-200">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-[2px] w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-b-[4px] border-b-amber-400" />
        <span className="text-white font-black text-2xl tracking-tighter leading-none mt-[1px]">
          M
        </span>
      </div>

      {/* Текстова частина */}
      <div className="flex flex-col justify-center">
        <h1 className="text-2xl font-black text-blue-600 tracking-tight leading-none group-hover:text-blue-700 transition-colors duration-200">
          Marketo
        </h1>
        <p className="text-[10px] text-gray-400 font-semibold tracking-wide mt-1 leading-none">
          Все найкраще для тебе
        </p>
      </div>
    </Link>
  );
}

