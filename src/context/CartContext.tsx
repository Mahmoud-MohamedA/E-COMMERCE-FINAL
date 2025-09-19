'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useAuth } from './AuthContext';
import axios from 'axios';

export interface CartProduct {
  count: number;
  price: number;
  product: {
    id: string;
    title: string;
    imageCover: string;
  };
}

export interface CartData {
  _id: string;
  totalCartPrice: number;
  products: CartProduct[];
}

export interface CartDetails {
  numOfCartItems: number;
  data: CartData;
}

interface CartContextType {
  cartItemCount: number;
  addToCart: (productId: string) => Promise<CartDetails | null>;
  removeItem: (productId: string) => Promise<CartDetails | null>;
  updateQuantity: (productId: string, count: number) => Promise<CartDetails | null>;
  clearCart: () => Promise<void>;
}

const CartContext = createContext<CartContextType | undefined>(undefined);
const BASE_URL = 'https://ecommerce.routemisr.com/api/v1';

export function CartProvider({ children }: { children: ReactNode }) {
  const [cartItemCount, setCartItemCount] = useState(0);
  const { token } = useAuth();

  useEffect(() => {
    if (!token) return;
    axios.get<CartDetails>(`${BASE_URL}/cart`, { headers: { token } })
      .then(res => setCartItemCount(res.data.numOfCartItems))
      .catch(() => setCartItemCount(0));
  }, [token]);

  const addToCart = async (productId: string): Promise<CartDetails | null> => {
    if (!token) return null;
    try {
      const res = await axios.post<CartDetails>(
        `${BASE_URL}/cart`,
        { productId },
        { headers: { token } }
      );
      setCartItemCount(res.data.numOfCartItems);
      return res.data;
    } catch {
      return null;
    }
  };

  const removeItem = async (productId: string): Promise<CartDetails | null> => {
    if (!token) return null;
    try {
      const res = await axios.delete<CartDetails>(`${BASE_URL}/cart/${productId}`, { headers: { token } });
      // ✅ **THE FIX:** Manually calculate the new total from the returned products list.
      const newTotalCount = res.data.data.products.reduce((acc, item) => acc + item.count, 0);
      setCartItemCount(newTotalCount);
      return res.data;
    } catch {
      return null;
    }
  };

  const updateQuantity = async (productId: string, count: number): Promise<CartDetails | null> => {
    if (!token) return null;
    try {
      const res = await axios.put<CartDetails>(`${BASE_URL}/cart/${productId}`, { count }, { headers: { token } });
      // ✅ **THE FIX:** Manually calculate the new total here as well for reliability.
      const newTotalCount = res.data.data.products.reduce((acc, item) => acc + item.count, 0);
      setCartItemCount(newTotalCount);
      return res.data;
    } catch {
      return null;
    }
  };

  const clearCart = async (): Promise<void> => {
    if (!token) return;
    try {
      await axios.delete(`${BASE_URL}/cart`, { headers: { token } });
      setCartItemCount(0);
    } catch (error) {
      console.error("Failed to clear cart:", error);
    }
  };

  return (
    <CartContext.Provider value={{ cartItemCount, addToCart, removeItem, updateQuantity, clearCart }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within a CartProvider');
  return context;
}
