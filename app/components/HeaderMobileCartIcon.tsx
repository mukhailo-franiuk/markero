"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { ShoppingCart } from "lucide-react";

export default function HeaderMobileCartIcon() {
  const { cartCount } = useCart();

  return (
    <Link href="/cart" className="p-2 hover:text-blue-600 transition relative">
      <ShoppingCart size={22} />
      {cartCount > 0 && (
        <span className="absolute top-1 right-1 bg-blue-600 text-white text-[9px] font-black rounded-full w-4 h-4 flex items-center justify-center border border-white animate-in scale-in duration-150">
          {cartCount}
        </span>
      )}
    </Link>
  );
}
