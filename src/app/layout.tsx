import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

// Providers and Components
import { AuthProvider } from "@/context/AuthContext";
import { CartProvider } from "@/context/CartContext";
import { WishlistProvider } from "@/context/WishlistContext";
import { UIProvider } from "@/context/UIContext";
import { Toaster } from "react-hot-toast";
import Header from "@/components/Header";
import AppWrapper from "@/components/AppWrapper";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "ShopZii - Your E-commerce Destination",
  description:
    "Shop the latest products with ShopZii - your trusted e-commerce platform",
  icons: {
    icon: [
      {
        url: "/images/logo.png",
        sizes: "any",
      },
    ],
    apple: {
      url: "/images/logo.png",
      sizes: "180x180",
      type: "image/png",
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/images/logo.png" type="image/png" />
        <link rel="apple-touch-icon" href="/images/logo.png" />
        <link rel="shortcut icon" href="/images/logo.png" />
      </head>
      <body className={inter.className} suppressHydrationWarning>
        <AuthProvider>
          <CartProvider>
            <WishlistProvider>
              <UIProvider>
                <Toaster
                  position="top-center"
                  toastOptions={{
                    duration: 3000,
                    style: {
                      background: "#363636",
                      color: "#fff",
                    },
                    success: {
                      style: {
                        background: "#10b981",
                      },
                    },
                    error: {
                      style: {
                        background: "#ef4444",
                      },
                    },
                  }}
                />
                <Header />
                <AppWrapper>{children}</AppWrapper>
              </UIProvider>
            </WishlistProvider>
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
