'use client';

import Image from 'next/image';
import { CartData } from '@/context/CartContext';

interface OrderSummaryProps {
  cartData: CartData;
}

export default function OrderSummary({ cartData }: OrderSummaryProps) {
  return (
    <div className="bg-white rounded-lg shadow-sm p-6 mb-6 border border-gray-200">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">Order Summary</h2>
      
      {/* List of items in the cart */}
      <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2">
        {cartData.products.map(item => (
          <div key={item.product.id} className="flex items-center gap-4 border-b border-gray-100 pb-4 last:border-b-0">
            <div className="relative w-16 h-16 flex-shrink-0 bg-gray-100 rounded-md overflow-hidden">
              <Image 
                src={item.product.imageCover}
                alt={item.product.title}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                style={{ objectFit: 'contain' }}
              />
            </div>
            <div className="flex-1">
              <h3 className="text-sm font-medium text-gray-900 line-clamp-2">{item.product.title}</h3>
              <p className="text-xs text-gray-500 mt-1">Quantity: {item.count}</p>
            </div>
            <p className="text-sm font-semibold text-gray-700">{item.price} EGP</p>
          </div>
        ))}
      </div>
      
      {/* Total price */}
      <div className="mt-6 pt-4 border-t border-gray-200 flex justify-between items-center">
        <p className="text-xl font-bold text-gray-800">Total</p>
        <p className="text-2xl font-extrabold text-slate-600">{cartData.totalCartPrice} EGP</p>
      </div>
    </div>
  );
}