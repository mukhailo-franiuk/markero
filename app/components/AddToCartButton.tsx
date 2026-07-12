"use client";

import { useCart } from "@/context/CartContext";
import { ShoppingCart } from "lucide-react";

interface AddToCartButtonProps {
  product: {
    id: string;
    title: string;
    price: number;
    image: string | null;
    slug: string;
    shopName: string | null;
  };
}

export default function AddToCartButton({ product }: AddToCartButtonProps) {
  const { addToCart } = useCart(); // 🔥 Абсолютно безпечний виклик на клієнті

  return (
    <button
      type="button"
      onClick={() => addToCart({
        id: product.id,
        title: product.title,
        price: product.price,
        image: product.image,
        slug: product.slug,
        shopName: product.shopName
      })}
      className="w-full bg-blue-600 hover:bg-blue-700 text-white font-black text-xs sm:text-sm py-3 px-5 rounded-xl transition active:scale-95 flex items-center justify-center gap-2 group focus:outline-none cursor-pointer"
    >
      <ShoppingCart size={16} className="group-hover:scale-105 transition" />
      Додати в кошик
    </button>
  );
}
