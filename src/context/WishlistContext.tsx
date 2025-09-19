'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useAuth } from './AuthContext';
import axios from 'axios';
import { Product } from '@/types/product';

// Define the shape of the context's value
interface WishlistContextType {
  wishlistProductIds: Set<string>; // Using a Set for fast lookups
  addToWishlist: (productId: string) => Promise<boolean>;
  removeFromWishlist: (productId: string) => Promise<boolean>;
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined);
const BASE_URL = 'https://ecommerce.routemisr.com/api/v1';

export function WishlistProvider({ children }: { children: ReactNode }) {
  const [wishlistProductIds, setWishlistProductIds] = useState<Set<string>>(new Set());
  const { token } = useAuth();

  useEffect(() => {
    async function getInitialWishlist() {
      if (!token) return;
      try {
        const response = await axios.get<{ data: Product[] }>(`${BASE_URL}/wishlist`, {
          headers: { token },
        });
        // The API returns a list of product objects, we just need their IDs
        const ids = new Set(response.data.data.map(product => product.id));
        setWishlistProductIds(ids);
      } catch {
        // We're just logging a generic message, so we don't need the error variable.
        console.error("Failed to fetch wishlist");
        setWishlistProductIds(new Set());
      }
    }
    getInitialWishlist();
  }, [token]);

  const addToWishlist = async (productId: string): Promise<boolean> => {
    if (!token) return false;
    try {
      await axios.post(`${BASE_URL}/wishlist`, { productId }, { headers: { token } });
      setWishlistProductIds(prevIds => new Set(prevIds).add(productId));
      return true;
    } catch {
      return false;
    }
  };

  const removeFromWishlist = async (productId: string): Promise<boolean> => {
    if (!token) return false;
    try {
      await axios.delete(`${BASE_URL}/wishlist/${productId}`, { headers: { token } });
      setWishlistProductIds(prevIds => {
        const newIds = new Set(prevIds);
        newIds.delete(productId);
        return newIds;
      });
      return true;
    } catch {
      return false;
    }
  };

  return (
    <WishlistContext.Provider value={{ wishlistProductIds, addToWishlist, removeFromWishlist }}>
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const context = useContext(WishlistContext);
  if (context === undefined) {
    throw new Error('useWishlist must be used within a WishlistProvider');
  }
  return context;
}
