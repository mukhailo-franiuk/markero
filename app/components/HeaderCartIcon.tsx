"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { ShoppingCart } from "lucide-react";

export default function HeaderCartIcon() {
  const { cartCount } = useCart();

  return (
    <Link href="/cart" className="flex flex-col items-center gap-1 hover:text-blue-600 transition group focus:outline-none">
      <div className="relative">
        <ShoppingCart size={20} className="group-hover:scale-105 transition" />
        {cartCount > 0 && (
          <span className="absolute -top-1.5 -right-2.5 bg-blue-600 text-white text-[9px] font-black rounded-full w-4 h-4 flex items-center justify-center border border-white shadow-xs animate-in scale-in duration-150">
            {cartCount}
          </span>
        )}
      </div>
      <span className="text-xs font-bold">Кошик</span>
    </Link>
  );
}
