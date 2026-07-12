"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { toast } from "react-hot-toast";

export interface CartItem {
  id: string;
  title: string;
  price: number;
  image: string | null;
  slug: string;
  shopName: string | null;
  quantity: number;
}

interface CartContextType {
  cartItems: CartItem[];
  addToCart: (product: Omit<CartItem, "quantity">) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  cartCount: number;
  cartTotal: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isInitialized, setIsInitialized] = useState(false);

  // 1. Безпечне зчитування при монтуванні
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem("marketo_cart");
      if (savedCart) {
        setCartItems(JSON.parse(savedCart));
      }
    } catch (error) {
      console.error("Помилка парсингу localStorage:", error);
    }
    setIsInitialized(true);
  }, []);

  // 2. Безпечне збереження при зміні стейту
  useEffect(() => {
    if (isInitialized) {
      localStorage.setItem("marketo_cart", JSON.stringify(cartItems));
    }
  }, [cartItems, isInitialized]);

  // 3. ДОДАТИ В КОШИК (ТОАСТИ ВИПРАВЛЕНО)
  const addToCart = (product: Omit<CartItem, "quantity">) => {
    // Спочатку робимо пошук у поточному стані БЕЗ зміни самого стану
    const existingItem = cartItems.find((item) => item.id === product.id);

    if (existingItem) {
      if (existingItem.quantity >= 10) {
        toast.error("Досягнуто максимальної кількості цього товару для одного замовлення!");
        return;
      }
      toast.success(`Кількість товару "${product.title}" в кошику збільшено!`);
      setCartItems((prev) =>
        prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        )
      );
    } else {
      toast.success(`Товар "${product.title}" успішно додано до кошика!`);
      setCartItems((prev) => [...prev, { ...product, quantity: 1 }]);
    }
  };

  // 4. ВИДАЛИТИ З КОШИКА (ТОАСТИ ВИПРАВЛЕНО)
  const removeFromCart = (id: string) => {
    const item = cartItems.find((p) => p.id === id);
    
    // Викликаємо тоаст ДО оновлення стану, у чистій фазі виконання події кліку
    if (item) {
      toast.error(`Товар "${item.title}" видалено з кошика.`);
    }

    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  // 5. ОНОВЛЕННЯ КІЛЬКОСТІ (ТОАСТИ ВИПРАВЛЕНО)
  const updateQuantity = (id: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(id);
      return;
    }
    if (quantity > 10) {
      toast.error("Максимальна кількість для замовлення — 10 одиниць.");
      return;
    }
    setCartItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity } : item))
    );
  };

  // 6. ОЧИЩЕННЯ КОШИКА
  const clearCart = () => {
    setCartItems([]);
    if (typeof window !== "undefined") {
      localStorage.removeItem("marketo_cart");
    }
  };

  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);
  const cartTotal = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartCount,
        cartTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error("useCart має використовуватись строго всередині надійного CartProvider");
  }
  return context;
}
