import ProductCard from '@/components/ProductCard';
import CategorySlider from '@/components/CategorySlider';
import MainSlider from '@/components/MainSlider';
import { Product } from '@/types/product';
import ProtectedRoute from '@/components/ProtectedRoute';

async function getProducts() {
  try {
    const res = await fetch('https://ecommerce.routemisr.com/api/v1/products', {
      next: { revalidate: 3600 }
    });
    if (!res.ok) throw new Error('Failed to fetch products');
    return res.json();
  } catch (error) {
    console.error("Error fetching products:", error);
    return { data: [] };
  }
}

async function getCategories() {
  try {
    const res = await fetch('https://ecommerce.routemisr.com/api/v1/categories');
    if (!res.ok) throw new Error('Failed to fetch categories');
    return res.json();
  } catch (error) {
    console.error("Error fetching categories:", error);
    return { data: [] };
  }
}

export default async function AuthenticatedHomePage() {
  const productsResult = await getProducts();
  const categoriesResult = await getCategories();
  
  const products: Product[] = productsResult.data;
  const categories = categoriesResult.data;
    
  return (
    <ProtectedRoute>
      <main className="container mx-auto px-4 py-8">
        
        <MainSlider />
        
        {categories && categories.length > 0 && <CategorySlider categories={categories} />}
        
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