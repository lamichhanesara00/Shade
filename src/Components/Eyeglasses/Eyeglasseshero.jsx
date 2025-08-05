import React, { useState } from "react";
import { Heart, Search, Filter, Star, ShoppingCart, Eye } from "lucide-react";

export default function ModernEyeglassesPage() {
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState("featured");

  const categories = [
    { name: "Limitless Blake Series", count: 12 },
    { name: "Limitless Titanium Series", count: 8 },
    { name: "Material", count: 24, expandable: true },
    { name: "Oversized Eyeglasses", count: 15 },
    { name: "Shapes", count: 18, expandable: true },
  ];

  const brands = [
    { name: "BAUSCH+LOMB", count: 22 },
    { name: "Limitless", count: 35 },
    { name: "RayBan", count: 18 },
    { name: "Vincent Chase", count: 14 }
  ];

  const products = [
    {
      id: 1,
      name: "Shiny Black Rectangle Eyeglass",
      image: "/NP1001-C1_1.jpg",
      originalPrice: 3000,
      discountPrice: 2700,
      rating: 4.8,
      reviews: 124,
      badge: "Bestseller",
      features: ["Anti-glare", "Blue light protection"]
    },
    {
      id: 2,
      name: "Cat Eye Eyeglass in Gleaming Black",
      image: "/images (4).jpeg",
      originalPrice: 2800,
      discountPrice: 2500,
      rating: 4.6,
      reviews: 89,
      badge: "New",
      features: ["Lightweight", "Prescription ready"]
    },
    {
      id: 3,
      name: "Matte Brown Eyeglass",
      image: "/product_MX4710-1-2.webp",
      originalPrice: 2000,
      discountPrice: 1800,
      rating: 4.7,
      reviews: 156,
      badge: "Sale",
      features: ["Durable frame", "Comfortable fit"]
    },
    {
      id: 4,
      name: "Classic Silver Frame",
      image: "/NP1001-C1_1.jpg",
      originalPrice: 2500,
      discountPrice: 2250,
      rating: 4.5,
      reviews: 73,
      features: ["Titanium", "Hypoallergenic"]
    },
    {
      id: 5,
      name: "Modern Tortoise Shell",
      image: "/images (4).jpeg",
      originalPrice: 3200,
      discountPrice: 2880,
      rating: 4.9,
      reviews: 201,
      badge: "Premium",
      features: ["Acetate frame", "UV protection"]
    },
    {
      id: 6,
      name: "Minimalist Clear Frame",
      image: "/product_MX4710-1-2.webp",
      originalPrice: 1800,
      discountPrice: 1620,
      rating: 4.4,
      reviews: 95,
      features: ["Crystal clear", "Lightweight"]
    }
  ];

  const toggleCategory = (category) => {
    setSelectedCategories(prev => 
      prev.includes(category) 
        ? prev.filter(c => c !== category)
        : [...prev, category]
    );
  };

  const toggleBrand = (brand) => {
    setSelectedBrands(prev => 
      prev.includes(brand) 
        ? prev.filter(b => b !== brand)
        : [...prev, brand]
    );
  };

  const getBadgeColor = (badge) => {
    switch(badge) {
      case "Bestseller": return "bg-orange-100 text-orange-800";
      case "New": return "bg-green-100 text-green-800";
      case "Sale": return "bg-red-100 text-red-800";
      case "Premium": return "bg-purple-100 text-purple-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen">
        {/* ✅ UPDATED HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#1a1a2e] via-[#16213e] to-[#0f3460] min-h-[85vh] flex items-center justify-center">
        {/* Background Circles */}
        <div className="absolute inset-0">
          <div className="absolute w-[350px] h-[350px] bg-pink-400 opacity-20 rounded-full top-[-80px] left-[-100px] blur-3xl animate-pulse" />
          <div className="absolute w-[300px] h-[300px] bg-cyan-400 opacity-20 rounded-full bottom-[-60px] right-[-80px] blur-2xl animate-pulse" />
        </div>

        {/* Content */}
        <div className="relative z-10 text-center px-6 py-24 max-w-4xl">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white bg-opacity-10 border border-white border-opacity-20 rounded-full backdrop-blur-sm mb-6">
            <Eye className="w-5 h-5 text-cyan-300" />
            <span className="text-sm text-cyan-300 font-medium tracking-wide">
              Unleash Style with Vision
            </span>
          </div>

          <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight">
            <span className="block">Step into the World of</span>
            <span className="block bg-gradient-to-r from-cyan-400 to-pink-400 bg-clip-text text-transparent">
              Statement Eyewear
            </span>
          </h1>

          <p className="text-lg md:text-xl text-gray-300 mt-6 max-w-2xl mx-auto leading-relaxed">
            Redefine your look with designer eyeglasses built for comfort, clarity, and bold expressions. Browse our handpicked collection now.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <button className="group px-8 py-4 bg-gradient-to-r from-pink-500 to-cyan-500 text-white font-bold rounded-xl hover:scale-105 transition-all duration-300 hover:shadow-xl">
              <span className="flex items-center justify-center gap-2">
                Shop the Collection
                <ShoppingCart className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
            </button>
            <button className="px-8 py-4 border border-white border-opacity-30 text-white rounded-xl font-semibold backdrop-blur-sm hover:bg-white hover:bg-opacity-10 transition">
              Try Frames Virtually
            </button>
          </div>
        </div>
      </section>


      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Header with Search and Filters */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 mb-10">
          <div>
            <h2 className="text-4xl font-black text-gray-900 mb-2">Eyeglasses Collection</h2>
            <p className="text-gray-600">Discover {products.length} premium frames crafted for your lifestyle</p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
            {/* Search Bar */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search eyeglasses..."
                className="pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-cyan-500 focus:border-transparent w-full sm:w-80"
              />
            </div>
            
            {/* Sort & Filter */}
            <div className="flex gap-2">
              <select 
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
              >
                <option value="featured">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
              
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="lg:hidden flex items-center gap-2 px-4 py-3 bg-gray-900 text-white rounded-xl hover:bg-gray-800 transition-colors"
              >
                <Filter className="w-4 h-4" />
                Filters
              </button>
            </div>
          </div>
        </div>

        <div className="flex gap-8">
          {/* Sidebar Filters */}
          <aside className={`${showFilters ? 'block' : 'hidden'} lg:block w-full lg:w-80 space-y-8`}>
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              {/* Categories */}
              <div className="mb-8">
                <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <div className="w-2 h-2 bg-cyan-500 rounded-full"></div>
                  Categories
                </h3>
                <div className="space-y-3">
                  {categories.map((cat, idx) => (
                    <label key={idx} className="flex items-center justify-between p-3 rounded-xl hover:bg-gray-50 cursor-pointer transition-colors">
                      <div className="flex items-center gap-3">
                        <input
                          type="checkbox"
                          checked={selectedCategories.includes(cat.name)}
                          onChange={() => toggleCategory(cat.name)}
                          className="w-4 h-4 text-cyan-600 rounded focus:ring-cyan-500"
                        />
                        <span className="text-gray-700 font-medium">{cat.name}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">{cat.count}</span>
                        {cat.expandable && <span className="text-cyan-500 font-bold text-lg">+</span>}
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              {/* Brands */}
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                  Brands
                </h3>
                <div className="space-y-3">
                  {brands.map((brand, idx) => (
                    <label key={idx} className="flex items-center justify-between p-3 rounded-xl hover:bg-gray-50 cursor-pointer transition-colors">
                      <div className="flex items-center gap-3">
                        <input
                          type="checkbox"
                          checked={selectedBrands.includes(brand.name)}
                          onChange={() => toggleBrand(brand.name)}
                          className="w-4 h-4 text-purple-600 rounded focus:ring-purple-500"
                        />
                        <span className="text-gray-700 font-medium">{brand.name}</span>
                      </div>
                      <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">{brand.count}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* Product Grid */}
          <div className="flex-1">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
              {products.map((product) => (
                <div
                  key={product.id}
                  className="group bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
                >
                  {/* Product Image */}
                  <div className="relative overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-64 object-contain p-4 group-hover:scale-110 transition-transform duration-500"
                    />
                    
                    {/* Badge */}
                    {product.badge && (
                      <div className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-bold ${getBadgeColor(product.badge)}`}>
                        {product.badge}
                      </div>
                    )}
                    
                    {/* Heart Icon */}
                    <button className="absolute top-4 right-4 p-2 bg-white bg-opacity-80 backdrop-blur-sm rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white">
                      <Heart className="w-4 h-4 text-gray-600 hover:text-red-500" />
                    </button>
                    
                    {/* Quick Actions */}
                    <div className="absolute bottom-4 left-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="flex-1 bg-white bg-opacity-90 backdrop-blur-sm text-gray-900 py-2 px-4 rounded-xl font-semibold hover:bg-white transition-colors">
                        Quick View
                      </button>
                      <button className="bg-gradient-to-r from-cyan-500 to-purple-600 text-white p-2 rounded-xl hover:scale-110 transition-transform">
                        <ShoppingCart className="w-5 h-5" />
                      </button>
                    </div>
                  </div>

                  {/* Product Info */}
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-cyan-600 transition-colors">
                      {product.name}
                    </h3>
                    
                    {/* Rating */}
                    <div className="flex items-center gap-2 mb-3">
                      <div className="flex">
                        {Array.from({ length: 5 }, (_, i) => (
                          <Star key={i} className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} />
                        ))}
                      </div>
                      <span className="text-sm text-gray-600">
                        {product.rating} ({product.reviews} reviews)
                      </span>
                    </div>
                    
                    {/* Features */}
                    <div className="flex flex-wrap gap-1 mb-4">
                      {product.features.map((feature, idx) => (
                        <span key={idx} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                          {feature}
                        </span>
                      ))}
                    </div>
                    
                    {/* Price */}
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-lg font-bold text-gray-900">
                          Rs {product.discountPrice.toLocaleString()}
                        </span>
                        {product.originalPrice !== product.discountPrice && (
                          <span className="text-sm text-gray-400 line-through ml-2">
                            Rs {product.originalPrice.toLocaleString()}
                          </span>
                        )}
                      </div>
                      <div className="text-sm text-green-600 font-semibold">
                        Save Rs {(product.originalPrice - product.discountPrice).toLocaleString()}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Load More */}
            <div className="text-center mt-12">
              <button className="px-8 py-4 bg-gray-900 text-white rounded-xl font-semibold hover:bg-gray-800 transition-colors">
                Load More Products
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}