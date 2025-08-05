import React from "react";
import { Link } from "react-router-dom";

export default function HomeInrto() {
  const topSellingProducts = [
    {
      id: 1,
      name: "Bold Square Shades",
      image: "/BoldSquare.jpg",
      price: "Rs. 2,899",
      link: "/product/bold-square",
    },
    {
      id: 2,
      name: "Matte Black Eyewear",
      image: "/Matte Black.webp",
      price: "Rs. 3,199",
      link: "/product/matte-black",
    },
    {
      id: 3,
      name: "Crystal Clear Frames",
      image: "/Crystle Fair.jpg",
      price: "Rs. 2,499",
      link: "/product/crystal-clear",
    },
    {
      id: 4,
      name: "SunGuard Aviators",
      image: "/SunGuard.jpg",
      price: "Rs. 3,499",
      link: "/product/sunguard-aviators",
    },
  ];

  return (
    <>
      {/* Top Selling Products Section */}
      <section className="bg-white py-16 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900">💎 Top Selling Products</h2>
          <p className="text-gray-600 mt-2 text-base max-w-xl mx-auto">
            Loved by thousands — these frames and shades are flying off the shelves.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {topSellingProducts.map((product) => (
            <Link
              to={product.link}
              key={product.id}
              className="group bg-gray-50 rounded-2xl overflow-hidden shadow hover:shadow-lg transition duration-300"
            >
              <div className="h-[280px] overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="p-4">
                <h3 className="text-lg font-semibold text-gray-800 group-hover:text-cyan-600 transition">
                  {product.name}
                </h3>
                <p className="text-sm text-gray-500 mt-1">{product.price}</p>
              </div>
            </Link>
          ))}
        </div>

        {/* CTA Button */}
        <div className="mt-12 text-center">
          <Link
            to="/products"
            className="inline-block bg-cyan-600 text-white px-8 py-3 rounded-full font-semibold shadow-md hover:bg-cyan-700 transition duration-300"
          >
            View All Products
          </Link>
        </div>
      </section>

      {/* Store Locations Section */}
      <section className="bg-[#f9fafb] py-20 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h3 className="text-sm uppercase tracking-widest text-gray-500">Store in Nepal</h3>
          <h2 className="text-4xl font-bold text-gray-900 mt-2">
            Come see the best of ShadeX at our stores.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Store 1 */}
          <div className="bg-white rounded-2xl shadow hover:shadow-lg transition duration-300 overflow-hidden">
            <img
              src="/Pulchowk-1024x774.webp"
              alt="Birtamode Outlet"
              className="w-full h-64 object-cover"
            />
            <div className="p-6">
              <h3 className="text-xl font-semibold text-gray-900">Birtamode Outlet</h3>
              <p className="text-gray-600 text-sm mt-2">
                Birtamode City Center, C-block, Birtamode
              </p>
            </div>
          </div>

          {/* Store 2 */}
          <div className="bg-white rounded-2xl shadow hover:shadow-lg transition duration-300 overflow-hidden">
            <img
              src="/stores/images (1).jpeg"
              alt="Chitwan Outlet"
              className="w-full h-64 object-cover"
            />
            <div className="p-6">
              <h3 className="text-xl font-semibold text-gray-900">Chitwan Outlet</h3>
              <p className="text-gray-600 text-sm mt-2">
                Bharatpur Height, Chitwan (between CG Landmark & Bhatbhateni)
              </p>
            </div>
          </div>

          {/* Store 3 */}
          <div className="bg-white rounded-2xl shadow hover:shadow-lg transition duration-300 overflow-hidden">
            <img
              src="/stores/bouddha-outlets-1024x774.png"
              alt="Biratnagar Outlet"
              className="w-full h-64 object-cover"
            />
            <div className="p-6">
              <h3 className="text-xl font-semibold text-gray-900">Biratnagar Outlet</h3>
              <p className="text-gray-600 text-sm mt-2">Jaljala Chowk, Biratnagar</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
