import { Link, useParams } from "react-router-dom";
import products from "../products.json";

// Helper function to get image path using Vite's asset handling
const getImagePath = (imageSrc) => {
  if (!imageSrc) return null;
  try {
    // In Vite, we need to use a different approach for dynamic imports
    // Using import.meta.env.BASE_URL for the base path
    const baseUrl = import.meta.env.BASE_URL || '/';
    // Remove leading slash from imageSrc if present
    const cleanPath = imageSrc.startsWith('/') ? imageSrc.slice(1) : imageSrc;
    // Construct the full path
    return `${baseUrl}src/assets/img/${cleanPath}`;
  } catch (error) {
    console.error("Error loading image:", imageSrc, error);
    return null;
  }
};

export default function Categories() {
  const { category } = useParams();
  
  // Main categories (first category in each product's categories array)
  const mainCategories = ["Accessories", "Equipment", "Parts", "Supplies"];
  
  // Get products for selected category (filter by first category in array)
  const selectedCategoryProducts = category
    ? products.filter((product) => product.categories[0] === category)
    : [];

  return (
    <div className="min-h-screen bg-[var(--color-light)] py-8 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold mb-8 text-[var(--color-dark)]">
          {category ? `${category} Products` : "Our Product Categories"}
        </h1>

        {/* Main Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {mainCategories.map((mainCategory) => {
            // Count products in this main category
            const productCount = products.filter(
              (product) => product.categories[0] === mainCategory
            ).length;

            const isActive = category === mainCategory;

            return (
              <Link
                key={mainCategory}
                to={`/categories/${encodeURIComponent(mainCategory)}`}
                className={`group relative rounded-2xl p-8 overflow-hidden transition-all duration-300 hover:scale-105 ${
                  isActive
                    ? "bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-secondary)] text-white shadow-2xl"
                    : "bg-white text-[var(--color-dark)] shadow-lg hover:shadow-xl"
                }`}
              >
                <div
                  className={`absolute inset-0 transition-colors ${
                    isActive
                      ? "bg-black/10 group-hover:bg-black/20"
                      : "bg-gradient-to-br from-[var(--color-primary)]/5 to-[var(--color-secondary)]/5 group-hover:from-[var(--color-primary)]/10 group-hover:to-[var(--color-secondary)]/10"
                  }`}
                ></div>
                <div className="relative z-10">
                  <div
                    className={`w-16 h-16 rounded-xl flex items-center justify-center mb-4 transition-colors ${
                      isActive
                        ? "bg-white/20 group-hover:bg-white/30"
                        : "bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-secondary)]"
                    }`}
                  >
                    <svg
                      className={`w-8 h-8 ${isActive ? "text-white" : "text-white"}`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                      />
                    </svg>
                  </div>
                  <h2 className="text-2xl font-bold mb-2">{mainCategory}</h2>
                  <p className={`text-sm mb-4 ${isActive ? "text-white/90" : "text-gray-600"}`}>
                    {productCount} product{productCount !== 1 ? "s" : ""} available
                  </p>
                  <span
                    className={`inline-flex items-center text-sm font-semibold group-hover:translate-x-1 transition-transform ${
                      isActive ? "text-white" : "text-[var(--color-primary)]"
                    }`}
                  >
                    {isActive ? "Viewing" : "View all"} <span className="ml-1">→</span>
                  </span>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Products List for Selected Category */}
        {category && (
          <section className="mt-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-3xl font-bold text-[var(--color-dark)]">
                {selectedCategoryProducts.length} Product
                {selectedCategoryProducts.length !== 1 ? "s" : ""} in {category}
              </h2>
              <Link
                to="/categories"
                className="text-[var(--color-primary)] hover:text-[var(--color-secondary)] font-semibold transition-colors"
              >
                ← Back to all categories
              </Link>
            </div>

            {selectedCategoryProducts.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {selectedCategoryProducts.map((product) => {
                  const firstImage = product.images && product.images[0];
                  const imagePath = firstImage
                    ? getImagePath(firstImage.src)
                    : null;

                  return (
                    <div
                      key={product.id}
                      className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                    >
                      {imagePath ? (
                        <div className="h-48 bg-gray-200 overflow-hidden">
                          <img
                            src={imagePath}
                            alt={firstImage.alt || product.name}
                            className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                            onError={(e) => {
                              e.target.style.display = "none";
                              e.target.parentElement.innerHTML =
                                '<div class="h-48 bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-secondary)] flex items-center justify-center"><span class="text-white font-semibold">Image not available</span></div>';
                            }}
                          />
                        </div>
                      ) : (
                        <div className="h-48 bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-secondary)] flex items-center justify-center">
                          <span className="text-white font-semibold">No image</span>
                        </div>
                      )}
                      <div className="p-6">
                        <div className="flex items-start justify-between mb-2">
                          <h3 className="text-lg font-semibold text-[var(--color-dark)] line-clamp-2">
                            {product.name}
                          </h3>
                          <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded whitespace-nowrap ml-2">
                            {product.brand}
                          </span>
                        </div>
                        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                          {product.shortDescription}
                        </p>
                        <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                          <span className="text-2xl font-bold text-[var(--color-primary)]">
                            {product.pricing.price > 0
                              ? `${product.pricing.price.toFixed(2)} ${product.pricing.currency}`
                              : "Call for price"}
                          </span>
                          <Link
                            to={`/product/${product.id}`}
                            className="bg-[var(--color-primary)] text-white px-4 py-2 rounded-lg hover:bg-[var(--color-secondary)] transition-colors text-sm font-semibold"
                          >
                            View details
                          </Link>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="bg-white rounded-xl shadow-md p-12 text-center">
                <p className="text-gray-600 text-lg">
                  No products found in this category.
                </p>
                <Link
                  to="/categories"
                  className="inline-block mt-4 text-[var(--color-primary)] hover:text-[var(--color-secondary)] font-semibold"
                >
                  ← Back to categories
                </Link>
              </div>
            )}
          </section>
        )}

        {/* Show all products if no category selected */}
        {!category && (
          <section className="mt-12">
            <h2 className="text-3xl font-bold mb-6 text-[var(--color-dark)]">
              All Our Products
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product) => {
                const firstImage = product.images && product.images[0];
                const imagePath = firstImage
                  ? getImagePath(firstImage.src)
                  : null;

                return (
                  <div
                    key={product.id}
                    className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                  >
                    {imagePath ? (
                      <div className="h-48 bg-gray-200 overflow-hidden">
                        <img
                          src={imagePath}
                          alt={firstImage.alt || product.name}
                          className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                          onError={(e) => {
                            e.target.style.display = "none";
                            e.target.parentElement.innerHTML =
                              '<div class="h-48 bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-secondary)] flex items-center justify-center"><span class="text-white font-semibold">Image not available</span></div>';
                          }}
                        />
                      </div>
                    ) : (
                      <div className="h-48 bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-secondary)] flex items-center justify-center">
                        <span className="text-white font-semibold">No image</span>
                      </div>
                    )}
                    <div className="p-6">
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="text-lg font-semibold text-[var(--color-dark)] line-clamp-2">
                          {product.name}
                        </h3>
                        <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded whitespace-nowrap ml-2">
                          {product.brand}
                        </span>
                      </div>
                      <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                        {product.shortDescription}
                      </p>
                      <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                        <span className="text-2xl font-bold text-[var(--color-primary)]">
                          {product.pricing.price > 0
                            ? `${product.pricing.price.toFixed(2)} ${product.pricing.currency}`
                            : "Call for price"}
                        </span>
                        <Link
                          to={`/product/${product.id}`}
                          className="bg-[var(--color-primary)] text-white px-4 py-2 rounded-lg hover:bg-[var(--color-secondary)] transition-colors text-sm font-semibold"
                        >
                          View details
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
