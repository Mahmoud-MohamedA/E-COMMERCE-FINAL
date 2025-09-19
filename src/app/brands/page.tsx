import Link from 'next/link';
import Image from 'next/image';
import ProtectedRoute from '@/components/ProtectedRoute';

// Define a type for the Brand data to ensure type safety
interface Brand {
  _id: string;
  name: string;
  image: string;
}

// Function to fetch all brands from the API
async function getBrands() {
  try {
    const res = await fetch('https://ecommerce.routemisr.com/api/v1/brands', {
      next: { revalidate: 3600 } // Revalidate data every hour
    });
    if (!res.ok) throw new Error('Failed to fetch brands');
    return res.json();
  } catch (error) {
    console.error("Error fetching brands:", error);
    return { data: [] };
  }
}

export default async function BrandsPage() {
  const brandsResult = await getBrands();
  const brands: Brand[] = brandsResult.data;

  return (
    <ProtectedRoute>
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8 text-center text-gray-800">All Brands</h1>
        
        {brands && brands.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {brands.map((brand) => (
              <div 
                key={brand._id} 
                className="group relative rounded-lg overflow-hidden shadow-md p-4 bg-white transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
              >
                {/* Use Link to navigate to a specific brand page (if you create one later) */}
                <div>
                  <div className="flex justify-center items-center h-40">
                    <Image
                      src={brand.image}
                      alt={brand.name}
                      width={200}
                      height={100}
                      className="object-contain mix-blend-multiply transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="text-center py-2">
                    <h2 className="text-lg font-semibold text-gray-700">{brand.name}</h2>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-500 mt-10">Could not load brands at the moment. Please try again later.</p>
        )}
      </main>
    </ProtectedRoute>
  );
}