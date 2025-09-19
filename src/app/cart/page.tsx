'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import toast from 'react-hot-toast';
import { useAuth } from '@/context/AuthContext';
import { useCart, CartData } from '@/context/CartContext';
import { useUI } from '@/context/UIContext';
import LoadingLink from '@/components/LoadingLink';

export default function CartPage() {
  const [cartDetails, setCartDetails] = useState<CartData | null>(null);
  const [isContentLoading, setIsContentLoading] = useState(true);
  const { token } = useAuth();
  const { removeItem, updateQuantity, clearCart } = useCart();
  const { showLoader, hideLoader } = useUI();

  const getCartDetails = useCallback(async () => {
    if (!token) {
      setIsContentLoading(false);
      return;
    }
    try {
      setIsContentLoading(true);
      const res = await fetch('https://ecommerce.routemisr.com/api/v1/cart', {
        headers: { token },
      });
      const data = await res.json();
      // FIX: Access the nested 'data' property from the API response
      setCartDetails(data.data);
    } catch (error) {
      console.error(error);
      setCartDetails(null);
    } finally {
      setIsContentLoading(false);
    }
  }, [token]);

  useEffect(() => { getCartDetails(); }, [getCartDetails]);

  const handleRemoveItem = async (id: string, title: string) => {
    showLoader('cart-remove');
    try {
      const updated = await removeItem(id);
      setCartDetails(updated?.data || null);
      toast.success(`${title.substring(0, 15)}... removed from cart`);
    } catch {
      toast.error('Failed to remove item');
    } finally {
      hideLoader('cart-remove');
    }
  };

  const handleUpdateQuantity = async (id: string, count: number, title: string) => {
    if (count < 1) return handleRemoveItem(id, title);
    showLoader('cart-update');
    try {
      const updated = await updateQuantity(id, count);
      setCartDetails(updated?.data || null);
      toast.success('Quantity updated');
    } catch {
      toast.error('Failed to update quantity');
    } finally {
      hideLoader('cart-update');
    }
  };

  const handleClearCart = async () => {
    showLoader('cart-clear');
    try {
      await clearCart();
      setCartDetails(null);
      toast.success('Cart cleared successfully');
    } catch {
      toast.error('Failed to clear cart');
    } finally {
      hideLoader('cart-clear');
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 bg-gray-50 min-h-screen">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Shopping Cart</h1>
        <nav className="text-sm">
          <Link href="/home" className="text-slate-600 hover:underline">Home</Link>
          <span className="mx-2 text-gray-400">/</span>
          <span className="text-gray-600">Cart</span>
        </nav>
      </div>

      <div className="bg-white rounded-lg shadow-sm overflow-hidden">
        {isContentLoading ? (
          <div className="flex justify-center items-center py-20">
            <div className="w-12 h-12 border-4 border-dashed rounded-full animate-spin border-slate-500"></div>
          </div>
        ) : !cartDetails || cartDetails.products.length === 0 ? (
          <div className="text-center py-20 px-6">
            <div className="mb-6">
              <svg className="mx-auto h-24 w-24 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Your cart is empty</h2>
            <p className="text-gray-600 mb-6">Looks like you haven&apos;t added any items to your cart yet.</p>
            <Link 
              href="/home" 
              className="inline-block bg-slate-600 text-white px-8 py-3 rounded-lg hover:bg-slate-700 transition-colors font-semibold"
            >
              Start Shopping
            </Link>
          </div>
        ) : (
          <>
            {/* Cart Header */}
            <div className="border-b border-gray-200 p-6">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <p className="text-gray-600 mt-1">
                    {cartDetails.products.length} item{cartDetails.products.length !== 1 ? 's' : ''} in your cart
                  </p>
                </div>
                <button 
                  onClick={handleClearCart} 
                  className="bg-red-500 text-white px-6 py-2 rounded-lg hover:bg-red-600 transition-colors font-semibold"
                >
                  Clear Cart
                </button>
              </div>
            </div>

            {/* Cart Items */}
            <div className="divide-y divide-gray-200">
              {cartDetails.products.map(item => (
                <div key={item.product.id} className="p-6">
                  <div className="flex flex-col sm:flex-row gap-4">
                    {/* Product Image */}
                    <Link href={`/products/${item.product.id}`} className="flex-shrink-0">
                      <div className="w-24 h-24 bg-gray-100 rounded-lg overflow-hidden hover:opacity-75 transition-opacity">
                        <Image 
                          src={item.product.imageCover} 
                          alt={item.product.title}
                          width={96}
                          height={96}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </Link>
                    
                    {/* Product Details */}
                    <div className="flex-1 min-w-0">
                      <Link href={`/products/${item.product.id}`} className="block group">
                        <h4 className="font-semibold text-gray-900 group-hover:text-slate-600 transition-colors mb-2">
                          {item.product.title}
                        </h4>
                      </Link>
                      <p className="text-lg font-bold text-slate-600 mb-2">{item.price} EGP</p>
                      <button 
                        onClick={() => handleRemoveItem(item.product.id, item.product.title)} 
                        className="text-red-500 hover:text-red-700 transition-colors text-sm font-medium"
                      >
                        Remove from cart
                      </button>
                    </div>
                    
                    {/* Quantity Controls */}
                    <div className="flex items-center gap-3">
                      <button 
                        onClick={() => handleUpdateQuantity(item.product.id, item.count - 1, item.product.title)} 
                        className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50 transition-colors disabled:opacity-50"
                        disabled={item.count <= 1}
                      >
                        -
                      </button>
                      <span className="font-semibold text-lg min-w-[2ch] text-center">{item.count}</span>
                      <button 
                        onClick={() => handleUpdateQuantity(item.product.id, item.count + 1, item.product.title)} 
                        className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50 transition-colors"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Checkout Section */}
            <div className="border-t border-gray-200 p-6 bg-gray-50">
              <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                <div className="text-center sm:text-left">
                  <p className="text-3xl font-bold text-gray-900">{cartDetails.totalCartPrice} EGP</p>
                  <p className="text-gray-600 mt-1">Total amount</p>
                </div>
                {/* REPLACED with LoadingLink */}
                <LoadingLink 
                  href="/checkout" 
                  className="w-full sm:w-auto bg-slate-600 text-white px-8 py-3 rounded-lg hover:bg-slate-700 transition-colors font-semibold text-lg text-center"
                >
                  Proceed to Checkout
                </LoadingLink>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
