import Link from 'next/link';
import Image from 'next/image';
import { Category } from '@/types/product'; // Assuming you have a type for Category
import ProtectedRoute from '@/components/ProtectedRoute';

// Function to fetch all categories from the API
async function getCategories() {
  try {
    const res = await fetch('https://ecommerce.routemisr.com/api/v1/categories', {
      next: { revalidate: 3600 } // Revalidate data every hour
    });
    if (!res.ok) throw new Error('Failed to fetch categories');
    return res.json();
  } catch (error) {
    console.error("Error fetching categories:", error);
    return { data: [] };
  }
}

export default async function CategoriesPage() {
  const categoriesResult = await getCategories();
  const categories: Category[] = categoriesResult.data;

  return (
    <ProtectedRoute>
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8 text-center text-gray-800">Shop by Category</h1>
        
        {categories && categories.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {categories.map((category) => (
              <div 
                key={category._id} 
                className="group relative rounded-lg overflow-hidden shadow-md transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
              >
                {/* Use Link to navigate to a specific category page (if you create one later) */}
                <div>
                  <div className="bg-white p-2">
                    <Image
                      src={category.image}
                      alt={category.name}
                      width={200}
                      height={200}
                      className="w-full h-40 object-contain mix-blend-multiply transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="text-center py-2">
                    <h2 className="text-lg font-semibold text-gray-700">{category.name}</h2>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-500 mt-10">Could not load categories at the moment. Please try again later.</p>
        )}
      </main>
    </ProtectedRoute>
  );
}