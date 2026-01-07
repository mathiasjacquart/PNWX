import { Link } from "react-router-dom";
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

export default function Home() {
  // Get featured products (first 6 products)
  const featuredProducts = products.slice(0, 6);
  
  // Get unique main categories
  const mainCategories = [
    ...new Set(products.flatMap((product) => product.categories[0])),
  ].slice(0, 4);

  return (
    <div className="min-h-screen">
      {/* Hero Section - Modern & Vibrant */}
      <section className="relative bg-gradient-to-br from-[var(--color-primary)] via-[var(--color-secondary)] to-[var(--color-primary)] text-white py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div 
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
          }}
        ></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-block mb-6 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-sm font-semibold">
              Professional Medical Equipment Since 1997
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Pacific Northwest
              <span className="block text-[var(--color-accent)]">X-Ray Inc.</span>
            </h1>
            <p className="text-xl md:text-2xl mb-10 opacity-95 max-w-3xl mx-auto leading-relaxed">
              Your trusted partner for premium radiological equipment, 
              protective gear, and medical imaging solutions
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/categories"
                className="group bg-white text-[var(--color-primary)] px-8 py-4 rounded-xl font-semibold text-lg hover:bg-[var(--color-accent)] hover:text-white transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-105"
              >
                Browse Products
                <span className="inline-block ml-2 group-hover:translate-x-1 transition-transform">→</span>
              </Link>
              <Link
                to="/delivery"
                className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-white hover:text-[var(--color-primary)] transition-all duration-300 backdrop-blur-sm"
              >
                Delivery Info
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Categories Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 text-[var(--color-dark)]">
              Shop by Category
            </h2>
            <p className="text-gray-600 text-lg">
              Explore our wide range of medical equipment and accessories
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {mainCategories.map((category) => {
              const categoryProducts = products.filter((p) =>
                p.categories.includes(category)
              );
              
              return (
                <Link
                  key={category}
                  to="/categories"
                  className="group relative bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-secondary)] rounded-2xl p-8 text-white overflow-hidden hover:shadow-2xl transition-all duration-300 hover:scale-105"
                >
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors"></div>
                  <div className="relative z-10">
                    <div className="w-16 h-16 bg-white/20 rounded-xl flex items-center justify-center mb-4 group-hover:bg-white/30 transition-colors">
                      <svg
                        className="w-8 h-8"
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
                    <h3 className="text-2xl font-bold mb-2">{category}</h3>
                    <p className="text-white/80 mb-4">
                      {categoryProducts.length} product{categoryProducts.length !== 1 ? 's' : ''} available
                    </p>
                    <span className="inline-flex items-center text-sm font-semibold group-hover:translate-x-1 transition-transform">
                      View all <span className="ml-1">→</span>
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-16 bg-[var(--color-light)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 text-[var(--color-dark)]">
              Featured Products
            </h2>
            <p className="text-gray-600 text-lg">
              Discover our most popular and trusted products
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts.map((product) => {
              const firstImage = product.images && product.images[0];
              const imagePath = firstImage ? getImagePath(firstImage.src) : null;

              return (
                <Link
                  key={product.id}
                  to={`/product/${product.id}`}
                  className="group bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
                >
                  {imagePath ? (
                    <div className="relative h-64 bg-gray-100 overflow-hidden">
                      <img
                        src={imagePath}
                        alt={firstImage.alt || product.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        onError={(e) => {
                          e.target.style.display = "none";
                          e.target.parentElement.innerHTML =
                            '<div class="h-64 bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-secondary)] flex items-center justify-center"><span class="text-white font-semibold">Image not available</span></div>';
                        }}
                      />
                      <div className="absolute top-4 right-4 bg-[var(--color-accent)] text-white px-3 py-1 rounded-full text-xs font-semibold">
                        {product.brand}
                      </div>
                    </div>
                  ) : (
                    <div className="h-64 bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-secondary)] flex items-center justify-center">
                      <span className="text-white font-semibold">No image</span>
                    </div>
                  )}
                  
                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-2 text-[var(--color-dark)] group-hover:text-[var(--color-primary)] transition-colors line-clamp-2">
                      {product.name}
                    </h3>
                    <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                      {product.shortDescription}
                    </p>
                    <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                      <span className="text-2xl font-bold text-[var(--color-primary)]">
                        {product.pricing.price > 0
                          ? `${product.pricing.price.toFixed(2)} ${product.pricing.currency}`
                          : "Call for price"}
                      </span>
                      <span className="text-[var(--color-primary)] font-semibold group-hover:translate-x-1 transition-transform inline-flex items-center">
                        View details <span className="ml-1">→</span>
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/categories"
              className="inline-block bg-[var(--color-primary)] text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-[var(--color-secondary)] transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
            >
              View All Products
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section - Enhanced */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-[var(--color-dark)]">
              Why Choose PNWX?
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              We've been serving the medical community for over 25 years with 
              quality products and exceptional service
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-8 rounded-2xl bg-gradient-to-br from-[var(--color-light)] to-white hover:shadow-xl transition-all duration-300 group">
              <div className="w-20 h-20 bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-secondary)] rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                <svg
                  className="w-10 h-10 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                  />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-3 text-[var(--color-dark)]">
                Certified Quality
              </h3>
              <p className="text-gray-600 leading-relaxed">
                All our products meet the strictest quality and safety standards 
                in the medical industry
              </p>
            </div>

            <div className="text-center p-8 rounded-2xl bg-gradient-to-br from-[var(--color-light)] to-white hover:shadow-xl transition-all duration-300 group">
              <div className="w-20 h-20 bg-gradient-to-br from-[var(--color-accent)] to-[var(--color-secondary)] rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                <svg
                  className="w-10 h-10 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-3 text-[var(--color-dark)]">
                Fast Delivery
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Express shipping available with some products ready to ship 
                within 24-48 hours
              </p>
            </div>

            <div className="text-center p-8 rounded-2xl bg-gradient-to-br from-[var(--color-light)] to-white hover:shadow-xl transition-all duration-300 group">
              <div className="w-20 h-20 bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-accent)] rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                <svg
                  className="w-10 h-10 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z"
                  />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-3 text-[var(--color-dark)]">
                Expert Support
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Our team of experts is here to help you find the perfect 
                equipment for your needs
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section - Enhanced */}
      <section className="py-20 pb-24 bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-secondary)] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl mb-10 opacity-95 leading-relaxed">
            Browse our complete catalog of professional radiological equipment 
            and find exactly what you need
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/categories"
              className="bg-white text-[var(--color-primary)] px-10 py-4 rounded-xl font-semibold text-lg hover:bg-[var(--color-accent)] hover:text-white transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-105"
            >
              Explore Catalog
            </Link>
            <Link
              to="/payment"
              className="bg-transparent border-2 border-white text-white px-10 py-4 rounded-xl font-semibold text-lg hover:bg-white hover:text-[var(--color-primary)] transition-all duration-300"
            >
              Payment Options
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
