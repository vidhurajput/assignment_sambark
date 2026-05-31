import React, { createContext, useContext, useEffect, useState } from 'react';
import { CartItem, Product } from '../types';

type CartContextValue = {
  items: CartItem[];
  totalItems: number;
  totalValue: number;
  addToCart: (product: Product) => void;
  removeFromCart: (productId: number) => void;
};

const CartContext = createContext<CartContextValue | undefined>(undefined);

const STORAGE_KEY = 'assignment-app-cart';

const readStoredItems = (): CartItem[] => {
  const saved = localStorage.getItem(STORAGE_KEY);

  if (!saved) {
    return [];
  }

  try {
    const parsed = JSON.parse(saved) as CartItem[];

    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed.filter((item) => typeof item.id === 'number' && typeof item.quantity === 'number');
  } catch {
    return [];
  }
};

export const CartProvider = ({ children }: { children: React.ReactNode }) => {
  const [items, setItems] = useState<CartItem[]>(readStoredItems);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const addToCart = (product: Product) => {
    setItems((current) => {
      const found = current.find((item) => item.id === product.id);

      if (!found) {
        return [
          ...current,
          {
            id: product.id,
            title: product.title,
            price: product.price,
            image: product.images[0] || '',
            quantity: 1,
          },
        ];
      }

      return current.map((item) => {
        if (item.id !== product.id) {
          return item;
        }

        return {
          ...item,
          quantity: item.quantity + 1,
        };
      });
    });
  };

  const removeFromCart = (productId: number) => {
    setItems((current) => current.filter((item) => item.id !== productId));
  };

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalValue = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const value = {
    items,
    totalItems,
    totalValue,
    addToCart,
    removeFromCart,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = (): CartContextValue => {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error('useCart must be used inside CartProvider');
  }

  return context;
};
