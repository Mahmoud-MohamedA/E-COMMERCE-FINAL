'use client';

import Image from 'next/image';
import { useCart } from '@/context/CartContext';
import { useUI } from '@/context/UIContext';
import toast from 'react-hot-toast';
import { useWishlist } from '@/context/WishlistContext';
import { Product } from '@/types/product';
import LoadingLink from '@/components/LoadingLink';

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();
  const { showLoader, hideLoader } = useUI();
  const { wishlistProductIds, addToWishlist, removeFromWishlist } = useWishlist();

  const isFavorited = wishlistProductIds.has(product.id);

  const handleAddToCart = async () => {
    showLoader('product-add-to-cart');
    try {
      const success = await addToCart(product.id);
      if (success) {
        toast.success(`${product.title.substring(0, 20)}... added to cart!`);
      } else {
        toast.error('Failed to add product. Please try again.');
      }
    } catch {
      toast.error('An unexpected error occurred.');
    } finally {
      hideLoader('product-add-to-cart');
    }
  };

  const handleToggleWishlist = async () => {
    showLoader('product-wishlist');
    try {
      let success;
      if (isFavorited) {
        success = await removeFromWishlist(product.id);
        if (success) toast.success('Product removed from wish list');
      } else {
        success = await addToWishlist(product.id);
        if (success) toast.success('Product added to wish list');
      }
      if (!success) toast.error('Action failed. Please try again.');
    } catch {
      toast.error('An unexpected error occurred.');
    } finally {
      hideLoader('product-wishlist');
    }
  };

  return (
    <div className="product group border rounded-lg p-3 relative transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
      <button 
        onClick={handleToggleWishlist} 
        className="absolute top-4 right-4 z-10 p-1 bg-white rounded-full shadow"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className={`h-6 w-6 transition-colors ${isFavorited ? 'text-red-500' : 'text-gray-400 hover:text-red-500 cursor-pointer' }`} fill={isFavorited ? 'currentColor' : 'none'} viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      </button>

      {/* Replaced standard Link with your custom LoadingLink component */}
      <LoadingLink href={`/products/${product.id}`} className="cursor-pointer">
        <div className="bg-gray-100 rounded-lg overflow-hidden">
          <Image
            src={product.imageCover}
            alt={product.title}
            width={400}
            height={400}
            className="w-full h-48 object-contain mix-blend-multiply transition-transform duration-300 group-hover:scale-105"
          />
        </div>
        <div className="mt-4">
          <span className="text-slate-600 font-semibold text-sm">{product.category.name}</span>
          <h3 className="text-base font-bold text-gray-800 my-1 h-12 overflow-hidden">
            {product.title}
          </h3>
          <div className="flex justify-between items-center mt-2">
            <span className="font-bold text-lg">{product.price} EGP</span>
            <div className="flex items-center">
              <span className="font-bold text-yellow-500">⭐</span>
              <span className="ml-1 text-sm">{product.ratingsAverage}</span>
            </div>
          </div>
        </div>
      </LoadingLink>

      <button 
        onClick={handleAddToCart}
        className="w-full bg-slate-600 text-white py-2 rounded-lg mt-3 transition-opacity duration-300 opacity-0 group-hover:opacity-100 focus:opacity-100 hover:bg-slate-700 font-semibold"
      >
        + Add to Cart
      </button>
    </div>
  );
}