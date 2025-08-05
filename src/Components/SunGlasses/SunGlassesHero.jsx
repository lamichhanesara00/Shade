import React, { useState } from "react";
import { Heart, Search, Filter, Star, ShoppingCart, Eye, ChevronDown, Grid, List } from "lucide-react";

export default function StatementEyewearStore() {
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState("featured");
  const [viewMode, setViewMode] = useState("grid");
  const [searchQuery, setSearchQuery] = useState("");
  const [wishlist, setWishlist] = useState([]);

  const categories = [
    { name: "Aviator Style", count: 14 },
    { name: "Polarized Lenses", count: 10 },
    { name: "Oversized Frames", count: 8 },
    { name: "Round Sunglasses", count: 12 },
    { name: "UV Protection", count: 18 },
  ];

  const brands = [
    { name: "RayBan", count: 25 },
    { name: "Limitless", count: 30 },
    { name: "Vincent Chase", count: 18 },
    { name: "Fastrack", count: 20 },
  ];

  const products = [
    {
      id: 1,
      name: "Matte Black Aviator Sunglasses",
      image: "/images (5).jpeg",
      originalPrice: 3500,
      discountPrice: 3150,
      rating: 4.7,
      reviews: 89,
      badge: "Bestseller",
      features: ["Polarized", "UV Protection"],
      colors: ["black", "brown", "silver"]
    },
    {
      id: 2,
      name: "Bold Square Frame Shades",
      image: "/images.png",
      originalPrice: 3000,
      discountPrice: 2700,
      rating: 4.6,
      reviews: 105,
      badge: "New",
      features: ["HD Vision", "Anti-Glare"],
      colors: ["black", "blue", "gray"]
    },
    {
      id: 3,
      name: "Round Retro Sunglasses",
      image: "/SPR8a.webp",
      originalPrice: 2800,
      discountPrice: 2500,
      rating: 4.8,
      reviews: 95,
      badge: "Premium",
      features: ["Stylish Frame", "Comfort Fit"],
      colors: ["gold", "silver", "black"]
    },
    {
      id: 4,
      name: "Classic Brown Tinted Sunglasses",
      image: "/images (6).jpeg",
      originalPrice: 3200,
      discountPrice: 2880,
      rating: 4.5,
      reviews: 78,
      badge: "Sale",
      features: ["Scratch Resistant", "UV 400"],
      colors: ["brown", "amber", "black"]
    },
    {
      id: 5,
      name: "Sporty Wrap Around Shades",
      image: "/stofiy.png",
      originalPrice: 4000,
      discountPrice: 3600,
      rating: 4.9,
      reviews: 120,
      features: ["Impact Resistant", "Ultra Flex"],
      colors: ["black", "red", "blue"]
    },
    {
      id: 6,
      name: "Clear Lens Fashion Sunglass",
      image: "/stofy.webp",
      originalPrice: 2600,
      discountPrice: 2340,
      rating: 4.3,
      reviews: 64,
      badge: "Trending",
      features: ["Clear Lens", "Lightweight"],
      colors: ["clear", "light-blue", "pink"]
    },
  ];

  const toggleCategory = (category) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
  };

  const toggleBrand = (brand) => {
    setSelectedBrands((prev) =>
      prev.includes(brand)
        ? prev.filter((b) => b !== brand)
        : [...prev, brand]
    );
  };

  const toggleWishlist = (productId) => {
    setWishlist((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const getBadgeColor = (badge) => {
    switch (badge) {
      case "Bestseller":
        return "bg-orange-500 text-white";
      case "New":
        return "bg-green-500 text-white";
      case "Sale":
        return "bg-red-500 text-white";
      case "Premium":
        return "bg-purple-500 text-white";
      case "Trending":
        return "bg-blue-500 text-white";
      default:
        return "bg-gray-500 text-white";
    }
  };

  const getColorClass = (color) => {
    const colorMap = {
      black: "bg-gray-900",
      brown: "bg-amber-800",
      silver: "bg-gray-400",
      blue: "bg-blue-500",
      gray: "bg-gray-500",
      gold: "bg-yellow-500",
      red: "bg-red-500",
      amber: "bg-amber-600",
      clear: "bg-white border-2 border-gray-300",
      "light-blue": "bg-blue-200",
      pink: "bg-pink-300"
    };
    return colorMap[color] || "bg-gray-400";
  };

  return (
    <div className="bg-white min-h-screen">
      {/* Header */}
     
<section className="relative overflow-hidden bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e] min-h-[90vh] flex items-center justify-center">
  {/* Background Glow Circles */}
  <div className="absolute inset-0">
    <div className="absolute w-[350px] h-[350px] bg-pink-500 opacity-20 rounded-full top-[-100px] left-[-100px] blur-[100px]" />
    <div className="absolute w-[300px] h-[300px] bg-cyan-400 opacity-20 rounded-full bottom-[-60px] right-[-80px] blur-[100px]" />
  </div>

  {/* Content */}
  <div className="relative z-10 text-center px-6 py-24 max-w-4xl">
    <div className="inline-flex items-center gap-2 px-4 py-2 bg-white bg-opacity-10 border border-white border-opacity-20 rounded-full backdrop-blur-sm mb-6">
      <Eye className="w-5 h-5 text-cyan-300" />
      <span className="text-sm text-cyan-300 font-medium tracking-wide">
        Fashion Meets Function
      </span>
    </div>

    <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight">
      <span className="block">Discover the Power of</span>
      <span className="block bg-gradient-to-r from-cyan-400 to-pink-400 bg-clip-text text-transparent">
        Bold, Modern Eyewear
      </span>
    </h1>

    <p className="text-lg md:text-xl text-gray-300 mt-6 max-w-2xl mx-auto leading-relaxed">
      Elevate your everyday look with frames crafted for performance, personality, and unmatched style. Explore our signature collection now.
    </p>

    <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
      <button className="group px-8 py-4 bg-gradient-to-r from-pink-500 to-cyan-500 text-white font-bold rounded-xl hover:scale-105 transition-all duration-300 hover:shadow-xl">
        <span className="flex items-center justify-center gap-2">
          Browse the Collection
          <ShoppingCart className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </span>
      </button>
      <button className="px-8 py-4 border border-white border-opacity-30 text-white rounded-xl font-semibold backdrop-blur-sm hover:bg-white hover:bg-opacity-10 transition">
        Try On Virtually
      </button>
    </div>
  </div>
</section>


      {/* Products Section */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header */}
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Eyeglasses Collection</h2>
            <p className="text-gray-600">Discover frames designed for your lifestyle</p>
          </div>

          {/* Search and Filter Bar */}
          <div className="bg-white rounded-lg shadow-sm border p-4 mb-8">
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Search eyeglasses..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              
              <div className="flex items-center gap-4">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="featured">Featured</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Top Rated</option>
                </select>
              </div>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar Filters */}
            <aside className="w-full lg:w-64 space-y-6">
              {/* Categories */}
              <div className="bg-white rounded-lg shadow-sm border p-6">
                <h3 className="font-semibold text-gray-900 mb-4">Categories</h3>
                <div className="space-y-3">
                  {categories.map((cat, idx) => (
                    <label key={idx} className="flex items-center justify-between cursor-pointer group">
                      <div className="flex items-center gap-3">
                        <input
                          type="checkbox"
                          checked={selectedCategories.includes(cat.name)}
                          onChange={() => toggleCategory(cat.name)}
                          className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                        />
                        <span className="text-sm text-gray-700 group-hover:text-gray-900">{cat.name}</span>
                      </div>
                      <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">{cat.count}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Brands */}
              <div className="bg-white rounded-lg shadow-sm border p-6">
                <h3 className="font-semibold text-gray-900 mb-4">Brands</h3>
                <div className="space-y-3">
                  {brands.map((brand, idx) => (
                    <label key={idx} className="flex items-center justify-between cursor-pointer group">
                      <div className="flex items-center gap-3">
                        <input
                          type="checkbox"
                          checked={selectedBrands.includes(brand.name)}
                          onChange={() => toggleBrand(brand.name)}
                          className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                        />
                        <span className="text-sm text-gray-700 group-hover:text-gray-900">{brand.name}</span>
                      </div>
                      <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">{brand.count}</span>
                    </label>
                  ))}
                </div>
              </div>
            </aside>

            {/* Products Grid */}
            <main className="flex-1">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map((product) => (
                  <div
                    key={product.id}
                    className="group bg-white rounded-lg shadow-sm border hover:shadow-lg transition-all duration-300 overflow-hidden"
                  >
                    <div className="relative aspect-square bg-gray-50 p-6">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                      />
                      
                      {/* Badge */}
                      {product.badge && (
                        <div className="absolute top-3 left-3">
                          <span className={`text-xs font-medium px-2 py-1 rounded ${getBadgeColor(product.badge)}`}>
                            {product.badge}
                          </span>
                        </div>
                      )}

                      {/* Wishlist Button */}
                      <button
                        onClick={() => toggleWishlist(product.id)}
                        className={`absolute top-3 right-3 p-2 rounded-full transition-all ${
                          wishlist.includes(product.id) 
                            ? "bg-red-500 text-white" 
                            : "bg-white text-gray-600 hover:bg-gray-50"
                        }`}
                      >
                        <Heart className="w-4 h-4" fill={wishlist.includes(product.id) ? "currentColor" : "none"} />
                      </button>
                    </div>

                    <div className="p-4">
                      <h3 className="font-medium text-gray-900 mb-2 line-clamp-2">
                        {product.name}
                      </h3>

                      {/* Rating */}
                      <div className="flex items-center gap-1 mb-3">
                        <div className="flex items-center">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`w-3 h-3 ${
                                i < Math.floor(product.rating)
                                  ? "fill-yellow-400 text-yellow-400"
                                  : "text-gray-300"
                              }`}
                            />
                          ))}
                        </div>
                        <span className="text-xs text-gray-600">({product.reviews} reviews)</span>
                      </div>

                      {/* Features */}
                      <div className="flex flex-wrap gap-1 mb-3">
                        {product.features.slice(0, 2).map((feature, i) => (
                          <span
                            key={i}
                            className="text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded"
                          >
                            {feature}
                          </span>
                        ))}
                      </div>

                      {/* Colors */}
                      <div className="flex items-center gap-1 mb-4">
                        {product.colors?.slice(0, 3).map((color, i) => (
                          <div
                            key={i}
                            className={`w-4 h-4 rounded-full ${getColorClass(color)} border border-gray-300`}
                          />
                        ))}
                        {product.colors?.length > 3 && (
                          <span className="text-xs text-gray-500">+{product.colors.length - 3}</span>
                        )}
                      </div>

                      {/* Price and Add to Cart */}
                      <div className="flex items-center justify-between pt-2 border-t">
                        <div>
                          <span className="text-lg font-bold text-gray-900">
                            Rs {product.discountPrice.toLocaleString()}
                          </span>
                          {product.originalPrice > product.discountPrice && (
                            <span className="ml-2 line-through text-sm text-gray-500">
                              Rs {product.originalPrice.toLocaleString()}
                            </span>
                          )}
                        </div>
                        <button className="px-4 py-2 bg-slate-800 text-white text-sm font-medium rounded-lg hover:bg-slate-700 transition-colors">
                          Add to Cart
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </main>
          </div>
        </div>
      </section>
    </div>
  );
}