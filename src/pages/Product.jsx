import { useParams, Link, useNavigate } from "react-router-dom";
import { useState } from "react";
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

export default function Product() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find((p) => p.id === id);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [selectedVariant, setSelectedVariant] = useState(null);

  if (!product) {
    return (
      <div className="min-h-screen bg-[var(--color-light)] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4 text-[var(--color-dark)]">
            Product Not Found
          </h1>
          <p className="text-gray-600 mb-8">
            The product you're looking for doesn't exist.
          </p>
          <Link
            to="/categories"
            className="inline-block bg-[var(--color-primary)] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[var(--color-secondary)] transition-colors"
          >
            Back to Categories
          </Link>
        </div>
      </div>
    );
  }

  const mainImage = product.images && product.images[selectedImageIndex];
  const mainImagePath = mainImage ? getImagePath(mainImage.src) : null;

  return (
    <div className="min-h-screen bg-[var(--color-light)] py-8 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="mb-6">
          <ol className="flex items-center space-x-2 text-sm">
            <li>
              <Link
                to="/"
                className="text-[var(--color-primary)] hover:text-[var(--color-secondary)] transition-colors"
              >
                Home
              </Link>
            </li>
            <li className="text-gray-400">/</li>
            <li>
              <Link
                to="/categories"
                className="text-[var(--color-primary)] hover:text-[var(--color-secondary)] transition-colors"
              >
                Categories
              </Link>
            </li>
            <li className="text-gray-400">/</li>
            <li className="text-gray-600">{product.name}</li>
          </ol>
        </nav>

        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-8">
            {/* Image Gallery */}
            <div>
              {/* Main Image */}
              <div className="relative mb-4 rounded-xl overflow-hidden bg-gray-100 aspect-square">
                {mainImagePath ? (
                  <img
                    src={mainImagePath}
                    alt={mainImage.alt || product.name}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.style.display = "none";
                      e.target.parentElement.innerHTML =
                        '<div class="w-full h-full bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-secondary)] flex items-center justify-center"><span class="text-white font-semibold">Image not available</span></div>';
                    }}
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-secondary)] flex items-center justify-center">
                    <span className="text-white font-semibold">No image</span>
                  </div>
                )}
              </div>

              {/* Thumbnail Gallery */}
              {product.images && product.images.length > 1 && (
                <div className="grid grid-cols-4 gap-3">
                  {product.images.map((image, index) => {
                    const thumbPath = getImagePath(image.src);
                    return (
                      <button
                        key={index}
                        onClick={() => setSelectedImageIndex(index)}
                        className={`relative aspect-square rounded-lg overflow-hidden border-2 transition-all ${
                          selectedImageIndex === index
                            ? "border-[var(--color-primary)] ring-2 ring-[var(--color-primary)] ring-opacity-50"
                            : "border-gray-200 hover:border-[var(--color-secondary)]"
                        }`}
                      >
                        {thumbPath ? (
                          <img
                            src={thumbPath}
                            alt={image.alt || `${product.name} - View ${index + 1}`}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full bg-gray-200"></div>
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Product Info */}
            <div>
              {/* Brand & Categories */}
              <div className="flex items-center gap-3 mb-4">
                <span className="bg-[var(--color-accent)] text-white px-4 py-1 rounded-full text-sm font-semibold">
                  {product.brand}
                </span>
                <div className="flex flex-wrap gap-2">
                  {product.categories.map((category, index) => (
                    <span
                      key={index}
                      className="bg-[var(--color-light)] text-[var(--color-dark)] px-3 py-1 rounded-full text-xs font-medium"
                    >
                      {category}
                    </span>
                  ))}
                </div>
              </div>

              {/* Product Name */}
              <h1 className="text-3xl md:text-4xl font-bold mb-4 text-[var(--color-dark)]">
                {product.name}
              </h1>

              {/* Price */}
              <div className="mb-6">
                <div className="flex items-baseline gap-3">
                  <span className="text-4xl font-bold text-[var(--color-primary)]">
                    {product.pricing.price > 0
                      ? `${product.pricing.price.toFixed(2)} ${product.pricing.currency}`
                      : "Call for price"}
                  </span>
                  {product.inventory.stock > 0 && (
                    <span className="text-sm text-[var(--color-success)] font-semibold">
                      In Stock ({product.inventory.stock} available)
                    </span>
                  )}
                </div>
                <p className="text-sm text-gray-500 mt-2">
                  SKU: {product.inventory.sku}
                </p>
              </div>

              {/* Short Description */}
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                {product.shortDescription}
              </p>

              {/* Variants Selection */}
              {product.variants && product.variants.length > 0 && (
                <div className="mb-6">
                  <label className="block text-sm font-semibold text-[var(--color-dark)] mb-3">
                    Select Variant:
                  </label>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {product.variants.map((variant, index) => {
                      const variantKey = Object.keys(variant).find(
                        (key) => key !== "stock"
                      );
                      const variantValue = variant[variantKey];
                      const isSelected =
                        selectedVariant?.index === index ||
                        (!selectedVariant && index === 0);

                      return (
                        <button
                          key={index}
                          onClick={() => setSelectedVariant({ ...variant, index })}
                          className={`px-4 py-3 rounded-lg border-2 font-medium transition-all ${
                            isSelected
                              ? "border-[var(--color-primary)] bg-[var(--color-primary)] text-white"
                              : "border-gray-300 text-[var(--color-dark)] hover:border-[var(--color-secondary)]"
                          }`}
                        >
                          <div className="text-sm font-semibold">
                            {variantKey}: {variantValue}
                          </div>
                          {variant.stock !== undefined && (
                            <div className="text-xs mt-1 opacity-75">
                              {variant.stock} in stock
                            </div>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <button className="flex-1 bg-[var(--color-primary)] text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-[var(--color-secondary)] transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105">
                  Add to Cart
                </button>
                <button className="flex-1 bg-white border-2 border-[var(--color-primary)] text-[var(--color-primary)] px-8 py-4 rounded-xl font-semibold text-lg hover:bg-[var(--color-light)] transition-all duration-300">
                  Request Quote
                </button>
              </div>

              {/* Quick Info */}
              <div className="bg-[var(--color-light)] rounded-xl p-6 mb-6">
                <h3 className="font-semibold text-[var(--color-dark)] mb-4">
                  Quick Information
                </h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">SKU:</span>
                    <span className="font-medium">{product.inventory.sku}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Stock:</span>
                    <span className="font-medium">
                      {product.inventory.stock > 0
                        ? `${product.inventory.stock} units`
                        : "Out of stock"}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Brand:</span>
                    <span className="font-medium">{product.brand}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Specifications & Details */}
          <div className="border-t border-gray-200 p-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Specifications */}
              {product.specifications && (
                <div>
                  <h2 className="text-2xl font-bold mb-6 text-[var(--color-dark)]">
                    Specifications
                  </h2>
                  <div className="space-y-4">
                    {Object.entries(product.specifications).map(
                      ([key, value], index) => {
                        if (Array.isArray(value)) {
                          return (
                            <div key={index}>
                              <h3 className="font-semibold text-[var(--color-dark)] mb-2 capitalize">
                                {key.replace(/([A-Z])/g, " $1").trim()}:
                              </h3>
                              <ul className="list-disc list-inside space-y-1 text-gray-700">
                                {value.map((item, i) => (
                                  <li key={i}>{item}</li>
                                ))}
                              </ul>
                            </div>
                          );
                        } else if (
                          typeof value === "object" &&
                          value !== null
                        ) {
                          return (
                            <div key={index}>
                              <h3 className="font-semibold text-[var(--color-dark)] mb-2 capitalize">
                                {key.replace(/([A-Z])/g, " $1").trim()}:
                              </h3>
                              <ul className="space-y-1 text-gray-700">
                                {Object.entries(value).map(([k, v]) => (
                                  <li key={k} className="flex justify-between">
                                    <span className="capitalize">
                                      {k.replace(/([A-Z])/g, " $1").trim()}:
                                    </span>
                                    <span className="font-medium">{v}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          );
                        } else {
                          return (
                            <div
                              key={index}
                              className="flex justify-between py-2 border-b border-gray-100"
                            >
                              <span className="text-gray-600 capitalize">
                                {key.replace(/([A-Z])/g, " $1").trim()}:
                              </span>
                              <span className="font-medium text-[var(--color-dark)]">
                                {value}
                              </span>
                            </div>
                          );
                        }
                      }
                    )}
                  </div>
                </div>
              )}

              {/* Additional Information */}
              <div>
                <h2 className="text-2xl font-bold mb-6 text-[var(--color-dark)]">
                  Additional Information
                </h2>
                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold text-[var(--color-dark)] mb-2">
                      Categories
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {product.categories.map((category, index) => (
                        <Link
                          key={index}
                          to="/categories"
                          className="bg-[var(--color-light)] text-[var(--color-primary)] px-3 py-1 rounded-lg text-sm font-medium hover:bg-[var(--color-primary)] hover:text-white transition-colors"
                        >
                          {category}
                        </Link>
                      ))}
                    </div>
                  </div>

                  {product.variants && product.variants.length > 0 && (
                    <div>
                      <h3 className="font-semibold text-[var(--color-dark)] mb-2">
                        Available Variants
                      </h3>
                      <div className="space-y-2">
                        {product.variants.map((variant, index) => {
                          const variantKey = Object.keys(variant).find(
                            (key) => key !== "stock"
                          );
                          return (
                            <div
                              key={index}
                              className="flex justify-between items-center py-2 border-b border-gray-100"
                            >
                              <span className="text-gray-600 capitalize">
                                {variantKey}: {variant[variantKey]}
                              </span>
                              {variant.stock !== undefined && (
                                <span className="text-sm font-medium">
                                  {variant.stock} in stock
                                </span>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Back Button */}
        <div className="mt-8">
          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center text-[var(--color-primary)] hover:text-[var(--color-secondary)] font-semibold transition-colors"
          >
            <svg
              className="w-5 h-5 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 19l-7-7m0 0l7-7m-7 7h18"
              />
            </svg>
            Back to Products
          </button>
        </div>
      </div>
    </div>
  );
}

