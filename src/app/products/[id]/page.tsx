'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import toast from 'react-hot-toast';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import { useUI } from '@/context/UIContext';
import { Product } from '@/types/product';
import ProtectedRoute from '@/components/ProtectedRoute';

export default function ProductDetailsPage() {
  const { id } = useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState<string>('');
  const { addToCart } = useCart();
  const { wishlistProductIds, addToWishlist, removeFromWishlist } = useWishlist();
  const { showLoader, hideLoader } = useUI();

  const isInWishlist = product ? wishlistProductIds.has(product.id) : false;

  useEffect(() => {
    const fetchProduct = async () => {
      if (!id) return;

      try {
        setIsLoading(true);
        const response = await fetch(`https://ecommerce.routemisr.com/api/v1/products/${id}`);
        const data = await response.json();

        if (data.data) {
          setProduct(data.data);
          // Set the initial main image
          setSelectedImage(data.data.imageCover);
        }
      } catch (error) {
        console.error('Error fetching product:', error);
        toast.error('Failed to load product details');
      } finally {
        setIsLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleAddToCart = async () => {
    if (!product) return;

    showLoader('add-to-cart');
    try {
      const success = await addToCart(product.id);
      if (success) {
        toast.success(`${product.title.substring(0, 20)}... added to cart`);
      } else {
        toast.error('Failed to add to cart');
      }
    } finally {
      hideLoader('add-to-cart');
    }
  };

  const handleWishlistToggle = async () => {
    if (!product) return;

    showLoader('wishlist-toggle');
    try {
      const success = isInWishlist
        ? await removeFromWishlist(product.id)
        : await addToWishlist(product.id);

      if (success) {
        toast.success(isInWishlist ? 'Removed from wishlist' : 'Added to wishlist');
      } else {
        toast.error('Failed to update wishlist');
      }
    } finally {
      hideLoader('wishlist-toggle');
    }
  };

  if (isLoading) {
    return (
      <ProtectedRoute>
        <div className="container mx-auto px-4 py-8">
          <div className="flex justify-center items-center min-h-[400px]">
            <div className="w-12 h-12 border-4 border-dashed rounded-full animate-spin border-slate-500"></div>
          </div>
        </div>
      </ProtectedRoute>
    );
  }

  if (!product) {
    return (
      <ProtectedRoute>
        <div className="container mx-auto px-4 py-8">
          <div className="text-center py-20">
            <h2 className="text-2xl font-bold mb-4">Product not found</h2>
            <Link href="/home" className="bg-slate-600 text-white px-6 py-2 rounded-lg">
              Back to Home
            </Link>
          </div>
        </div>
      </ProtectedRoute>
    );
  }

  return (
    <ProtectedRoute>
      <div className="container mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <nav className="mb-8">
          <Link href="/home" className="text-slate-600 hover:underline">Home</Link>
          <span className="mx-2">/</span>
          <span className="text-gray-600">{product.title}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Product Images */}
          <div className="space-y-4">
            <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden">
              <Image
                src={selectedImage}
                alt={product.title}
                width={600}
                height={600}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <h1 className="text-4xl font-bold">{product.title}</h1>

            {/* Rating */}
            {product.ratingsAverage && (
              <div className="flex items-center gap-2">
                <div className="flex items-center">
                  <span className="text-yellow-400">★</span>
                  <span className="ml-1 font-semibold">{product.ratingsAverage}</span>
                </div>
              </div>
            )}

            {/* Price */}
            <div className="flex items-center gap-4">
              <span className="text-3xl font-bold text-slate-600">{product.price} EGP</span>
            </div>

            {/* Category */}
            {product.category && (
              <div>
                <span className="inline-block bg-gray-100 px-3 py-1 rounded-full text-sm text-gray-600">
                  {product.category.name}
                </span>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex gap-4">
              <button
                onClick={handleAddToCart}
                className="flex-1 bg-slate-600 text-white px-8 py-3 rounded-lg hover:bg-slate-700 transition-colors font-semibold"
              >
                Add to Cart
              </button>

              <button
                onClick={handleWishlistToggle}
                className={`px-6 py-3 rounded-lg border-2 transition-colors ${
                  isInWishlist
                    ? 'bg-red-500 text-white border-red-500 hover:bg-red-600'
                    : 'border-red-500 text-red-500 hover:bg-red-500 hover:text-white'
                }`}
              >
                {isInWishlist ? '♥' : '♡'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}