'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { useCart, CartData } from '@/context/CartContext';
import { useUI } from '@/context/UIContext';
import toast from 'react-hot-toast';
import OrderSummary from '@/components/OrderSummary';

export default function CheckoutPage() {
  const [address, setAddress] = useState({ name: '', details: '', phone: '', city: '' });
  const [cartDetails, setCartDetails] = useState<CartData | null>(null);
  const router = useRouter();
  const { token } = useAuth();
  const { clearCart } = useCart();
  const { showLoader, hideLoader } = useUI();
  const [isDataLoading, setIsDataLoading] = useState(true);

  // Fetch cart data on component mount
  useEffect(() => {
    async function getCart() {
      if (!token) {
        toast.error("You must be logged in to access checkout.");
        router.push('/auth/login');
        return;
      }
      try {
        const res = await fetch('https://ecommerce.routemisr.com/api/v1/cart', {
          headers: { token },
        });
        const data = await res.json();
        if (data.status === 'success' && data.data?.products.length > 0) {
          setCartDetails(data.data);
        } else {
          toast.error("Your cart is empty. Please add items before checking out.");
          router.push('/cart');
        }
      } catch {
        // The `error` variable is not used here, so we remove it.
        toast.error("An error occurred while fetching cart details.");
        router.push('/cart');
      } finally {
        setIsDataLoading(false);
      }
    }
    getCart();
  }, [token, router]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setAddress({ ...address, [e.target.name]: e.target.value });
  };

  const handlePlaceOrder = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!token || !cartDetails) return;

    showLoader('place-order');
    try {
      const orderRes = await fetch(
        `https://ecommerce.routemisr.com/api/v1/orders/${cartDetails._id}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            token,
          },
          body: JSON.stringify({ shippingAddress: address }),
        }
      );
      const orderData = await orderRes.json();

      if (orderData.status === 'success') {
        toast.success('Your order has been sent to be reviewed. Check your email soon.');
        clearCart();
        router.push('/home');
      } else {
        toast.error('Failed to place order. Please try again.');
      }
    } catch {
      // The `error` variable is not strictly needed for this logic.
      // We can also just log a generic message.
      console.error("Order placement failed.");
      toast.error('An unexpected error occurred. Please try again.');
    } finally {
      hideLoader('place-order');
    }
  };

  if (isDataLoading) {
    return (
      <div className="flex justify-center items-center h-screen bg-gray-50">
        <div className="w-16 h-16 border-4 border-dashed rounded-full animate-spin border-slate-500"></div>
      </div>
    );
  }

  if (!cartDetails) return null; // Or show a message that the cart is empty, though we handle this with toast and redirect

  return (
    <div className="container mx-auto px-4 py-8 min-h-screen bg-gray-50">
      <h1 className="text-3xl font-bold mb-8 text-gray-900">Checkout</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column - Order Summary (on small screens it's on top) */}
        <div className="lg:col-span-2">
          <OrderSummary cartData={cartDetails} />
        </div>
        
        {/* Right Column - Address Form */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
            <h2 className="text-2xl font-bold mb-4 text-gray-800">Shipping Address</h2>
            <form onSubmit={handlePlaceOrder} className="space-y-5">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  id="name"
                  value={address.name}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-slate-500 focus:border-slate-500"
                />
              </div>
              <div>
                <label htmlFor="details" className="block text-sm font-medium text-gray-700 mb-1">
                  Address Details
                </label>
                <input
                  type="text"
                  name="details"
                  id="details"
                  value={address.details}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-slate-500 focus:border-slate-500"
                />
              </div>
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                  Phone Number
                </label>
                <input
                  type="tel"
                  name="phone"
                  id="phone"
                  value={address.phone}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-slate-500 focus:border-slate-500"
                />
              </div>
              <div>
                <label htmlFor="city" className="block text-sm font-medium text-gray-700 mb-1">
                  City
                </label>
                <input
                  type="text"
                  name="city"
                  id="city"
                  value={address.city}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-slate-500 focus:border-slate-500"
                />
              </div>
              <button
                type="submit"
                className="w-full px-6 py-3 bg-slate-600 text-white rounded-lg font-semibold hover:bg-slate-700 transition-colors mt-6"
              >
                Pay
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}