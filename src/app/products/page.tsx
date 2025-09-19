import ProductCard from '@/components/ProductCard';
import { Product } from '@/types/product';
import ProtectedRoute from '@/components/ProtectedRoute';

// Function to fetch products from the API
async function getProducts() {
  try {
    const res = await fetch('https://ecommerce.routemisr.com/api/v1/products', {
      next: { revalidate: 3600 } // Revalidate data every hour
    });
    if (!res.ok) throw new Error('Failed to fetch products');
    return res.json();
  } catch (error) {
    console.error("Error fetching products:", error);
    return { data: [] };
  }
}



// The main page component
export default async function ProductsPage() {
  const productsResult = await getProducts();

  const products: Product[] = productsResult.data;
    
  return (
    <ProtectedRoute>
      <main className="container mx-auto px-4 py-8">
        
        {/* Products section */}
        <div className="my-10">
          <h2 className="text-3xl font-bold mb-6 text-center text-gray-800">Our Products</h2>
          {products && products.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
              {products.map((product: Product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <p className="text-center text-gray-500 mt-10">Could not load products at the moment. Please try again later.</p>
          )}
        </div>
        
      </main>
    </ProtectedRoute>
  );
}