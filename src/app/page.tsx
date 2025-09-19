// Helper component for category icons
const CategoryIcon = ({ icon, name }: { icon: string; name: string }) => (
  <div className="flex flex-col items-center text-center p-4 transition-transform transform hover:scale-110">
    <div className="bg-white rounded-full p-4 shadow-md mb-2">
      <span className="text-3xl">{icon}</span>
    </div>
    <span className="text-gray-700 font-medium">{name}</span>
  </div>
);

export default function HomePage() {
  return (
    <main className="flex flex-col items-center justify-center text-center py-16 px-4 bg-gradient-to-b from-slate-50 to-white min-h-[calc(100vh-72px)]">
      <div className="max-w-4xl mx-auto">
        {/* Animated main headline */}
        <h1 className="text-5xl md:text-6xl font-extrabold text-gray-800 mb-4 animate-fade-in-down">
          Welcome to <span className="text-slate-600">ShopZii</span>
        </h1>

        {/* Improved subtitle */}
        <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto mb-10 animate-fade-in-up">
          Your one-stop destination for everything you need. Explore our vast
          collection across all categories, from fresh groceries to the latest
          electronics.
        </p>
      </div>

      {/* Visual section for categories */}
      <div className="w-full max-w-4xl mt-10">
        <h2 className="text-2xl font-bold text-gray-700 mb-6">
          Explore Our Categories
        </h2>
        <div className="flex flex-wrap items-center justify-center gap-6 md:gap-12">
          <CategoryIcon icon="🥕" name="Groceries" />
          <CategoryIcon icon="📱" name="Electronics" />
          <CategoryIcon icon="👕" name="Fashion" />
          <CategoryIcon icon="🏠" name="Home Goods" />
          <CategoryIcon icon="💄" name="Beauty" />
        </div>
      </div>
    </main>
  );
}
