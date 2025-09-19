'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import axios from 'axios';
import toast from 'react-hot-toast';

import { useAuth } from '@/context/AuthContext';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import { useUI } from '@/context/UIContext';
import { Product } from '@/types/product';
import ProtectedRoute from '@/components/ProtectedRoute';

export default function WishlistPage() {
  const [wishlistItems, setWishlistItems] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const { token } = useAuth();
  const { addToCart } = useCart();
  const { removeFromWishlist } = useWishlist();
  const { showLoader, hideLoader } = useUI();

  const getWishlistDetails = useCallback(async () => {
    if (!token) return setIsLoading(false);
    try {
      setIsLoading(true);
      const response = await axios.get<{ data: Product[] }>(
        'https://ecommerce.routemisr.com/api/v1/wishlist',
        { headers: { token } }
      );
      setWishlistItems(response.data.data);
    } catch (error) {
      console.error("Failed to fetch wishlist", error);
      setWishlistItems([]);
    } finally {
      setIsLoading(false);
    }
  }, [token]);

  useEffect(() => {
    getWishlistDetails();
  }, [getWishlistDetails]);

  const handleRemove = async (productId: string, productName: string) => {
    showLoader('wishlist-remove');
    try {
      const success = await removeFromWishlist(productId);
      if (success) {
        setWishlistItems(prevItems => prevItems.filter(item => item.id !== productId));
        toast.success(`${productName.substring(0, 15)}... removed from wishlist`);
      } else {
        toast.error('Failed to remove item');
      }
    } finally {
      hideLoader('wishlist-remove');
    }
  };

  const handleAddToCart = async (productId: string, productName: string) => {
    showLoader('wishlist-add-to-cart');
    try {
      const success = await addToCart(productId);
      if (success) {
        toast.success(`${productName.substring(0, 15)}... added to cart`);
      } else {
        toast.error('Failed to add to cart');
      }
    } finally {
      hideLoader('wishlist-add-to-cart');
    }
  };

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="flex justify-center items-center py-20">
          <div className="w-12 h-12 border-4 border-dashed rounded-full animate-spin border-slate-500"></div>
        </div>
      );
    }

    if (wishlistItems.length === 0) {
      return (
        <div className="text-center py-20 px-6">
          <div className="mb-6">
            <svg className="mx-auto h-24 w-24 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Your wishlist is empty</h2>
          <p className="text-gray-600 mb-6">Start adding items you love to your wishlist!</p>
          <Link 
            href="/home" 
            className="inline-block bg-slate-600 text-white px-8 py-3 rounded-lg hover:bg-slate-700 transition-colors font-semibold"
          >
            Discover Products
          </Link>
        </div>
      );
    }

    return (
      <div className="space-y-4">
        {wishlistItems.map(item => (
          <div key={item.id} className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow">
            <div className="p-6">
              <div className="flex flex-col sm:flex-row gap-4">
                {/* Product Image */}
                <Link href={`/products/${item.id}`} className="flex-shrink-0">
                  <div className="w-24 h-24 bg-gray-100 rounded-lg overflow-hidden hover:opacity-75 transition-opacity">
                    <Image 
                      src={item.imageCover} 
                      alt={item.title}
                      width={96}
                      height={96}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </Link>
                
                {/* Product Details */}
                <div className="flex-1 min-w-0">
                  <Link href={`/products/${item.id}`} className="block group">
                    <h3 className="font-bold text-lg text-gray-900 group-hover:text-slate-600 transition-colors mb-2">
                      {item.title}
                    </h3>
                  </Link>
                  
                  <div className="flex items-center gap-4 mb-3">
                    <p className="text-2xl font-bold text-slate-600">{item.price} EGP</p>
                    {item.ratingsAverage && (
                      <div className="flex items-center">
                        <span className="text-yellow-400">★</span>
                        <span className="ml-1 font-semibold">{item.ratingsAverage}</span>
                        {item.ratingsAverage && (
                          <span className="ml-1 text-sm text-gray-500">({item.ratingsAverage})</span>
                        )}
                      </div>
                    )}
                  </div>
                  
                  <button 
                    onClick={() => handleRemove(item.id, item.title)} 
                    className="text-red-500 hover:text-red-700 transition-colors text-sm font-medium"
                  >
                    Remove from wishlist
                  </button>
                </div>
                
                {/* Action Button */}
                <div className="flex sm:flex-col gap-2">
                  <button 
                    onClick={() => handleAddToCart(item.id, item.title)} 
                    className="flex-1 sm:flex-none bg-slate-600 text-white px-6 py-2 rounded-lg hover:bg-slate-700 transition-colors font-semibold"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  };

  return (
    <ProtectedRoute>
      <main className="container mx-auto px-4 py-8 bg-gray-50 min-h-screen">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">My Wishlist ❤️</h1>
          <nav className="text-sm">
            <Link href="/home" className="text-slate-600 hover:underline">Home</Link>
            <span className="mx-2 text-gray-400">/</span>
            <span className="text-gray-600">Wishlist</span>
          </nav>
        </div>

        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          {renderContent()}
        </div>
      </main>
    </ProtectedRoute>
  );
}