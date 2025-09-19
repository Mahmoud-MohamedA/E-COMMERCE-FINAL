"use client";

import LoadingLink from "./LoadingLink";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Image from "next/image";

export default function Header() {
  const { isAuthenticated, logout } = useAuth();
  const { cartItemCount } = useCart();
  const router = useRouter();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <nav className="container mx-auto px-4 py-4">
        {/* Desktop Layout */}
        <div className="flex justify-between items-center">
          {/* Logo */}
          <LoadingLink
            href={isAuthenticated ? "/home" : "/"}
            className="flex items-center gap-2"
          >
            <Image
              src="/images/logo.png"
              alt="ShopCom Logo"
              width={40}
              height={40}
              className="h-8 w-8 md:h-10 md:w-10"
              priority
            />
            <span className="text-xl md:text-2xl font-bold text-slate-600">
              ShopZii
            </span>
          </LoadingLink>

          {/* Desktop Navigation - Hidden on Mobile */}
          {isAuthenticated && (
            <div className="hidden lg:flex items-center gap-x-6 text-gray-700 font-medium">
              <LoadingLink
                href="/home"
                className="hover:text-slate-600 transition-colors"
              >
                Home
              </LoadingLink>
              <LoadingLink
                href="/cart"
                className="hover:text-slate-600 transition-colors"
              >
                Cart
              </LoadingLink>
              <LoadingLink
                href="/wishlist"
                className="hover:text-slate-600 transition-colors"
              >
                Wish List
              </LoadingLink>
              <LoadingLink
                href="/products"
                className="hover:text-slate-600 transition-colors"
              >
                Products
              </LoadingLink>
              <LoadingLink
                href="/categories"
                className="hover:text-slate-600 transition-colors"
              >
                Categories
              </LoadingLink>
              <LoadingLink
                href="/brands"
                className="hover:text-slate-600 transition-colors"
              >
                Brands
              </LoadingLink>
            </div>
          )}

          {/* Right Side Actions */}
          <div className="flex items-center gap-x-2 md:gap-x-4">
            {isAuthenticated ? (
              <>
                {/* Cart Icon */}
                <LoadingLink href="/cart" className="relative p-2">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6 text-gray-600"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                    />
                  </svg>
                  {cartItemCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-slate-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                      {cartItemCount}
                    </span>
                  )}
                </LoadingLink>

                {/* Logout Button - Desktop */}
                <button
                  onClick={handleLogout}
                  className="hidden md:block px-3 md:px-4 py-2 border border-transparent rounded-md text-sm md:text-base font-medium text-white bg-slate-700 hover:bg-slate-800"
                >
                  Log Out
                </button>

                {/* Mobile Menu Button */}
                <button
                  onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                  className="lg:hidden p-2 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100"
                >
                  <svg
                    className="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    {isMobileMenuOpen ? (
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M6 18L18 6M6 6l12 12"
                      />
                    ) : (
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M4 6h16M4 12h16M4 18h16"
                      />
                    )}
                  </svg>
                </button>
              </>
            ) : (
              <>
                <LoadingLink
                  href="/auth/login"
                  className="text-sm md:text-base hover:text-slate-600 transition-colors"
                >
                  Login
                </LoadingLink>
                <LoadingLink
                  href="/auth/register"
                  className="px-3 md:px-4 py-2 border border-transparent rounded-md text-sm md:text-base font-medium text-white bg-slate-600 hover:bg-slate-700"
                >
                  Register
                </LoadingLink>
              </>
            )}
          </div>
        </div>

        {/* Mobile Menu - Hidden on Desktop */}
        {isAuthenticated && isMobileMenuOpen && (
          <div className="lg:hidden mt-4 pb-4 border-t border-gray-200">
            <div className="flex flex-col space-y-3 pt-4">
              <div onClick={() => setIsMobileMenuOpen(false)}>
                <LoadingLink
                  href="/home"
                  className="text-gray-700 hover:text-slate-600 transition-colors py-2 block"
                >
                  Home
                </LoadingLink>
              </div>
              <div onClick={() => setIsMobileMenuOpen(false)}>
                <LoadingLink
                  href="/cart"
                  className="text-gray-700 hover:text-slate-600 transition-colors py-2 block"
                >
                  Cart
                </LoadingLink>
              </div>
              <div onClick={() => setIsMobileMenuOpen(false)}>
                <LoadingLink
                  href="/wishlist"
                  className="text-gray-700 hover:text-slate-600 transition-colors py-2 block"
                >
                  Wish List
                </LoadingLink>
              </div>
              <div onClick={() => setIsMobileMenuOpen(false)}>
                <LoadingLink
                  href="/products"
                  className="text-gray-700 hover:text-slate-600 transition-colors py-2 block"
                >
                  Products
                </LoadingLink>
              </div>
              <div onClick={() => setIsMobileMenuOpen(false)}>
                <LoadingLink
                  href="/categories"
                  className="text-gray-700 hover:text-slate-600 transition-colors py-2 block"
                >
                  Categories
                </LoadingLink>
              </div>
              <div onClick={() => setIsMobileMenuOpen(false)}>
                <LoadingLink
                  href="/brands"
                  className="text-gray-700 hover:text-slate-600 transition-colors py-2 block"
                >
                  Brands
                </LoadingLink>
              </div>
              <button
                onClick={handleLogout}
                className="text-left text-gray-700 hover:text-slate-600 transition-colors py-2 mt-2 pt-4 border-t border-gray-200"
              >
                Log Out
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
