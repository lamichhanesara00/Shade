import React from "react";
import { Link } from "react-router-dom";
import { ShoppingCart, Search } from "lucide-react";

export default function Nav() {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-6 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <img
            src="/LOGO.jpeg.jpg"
            alt="ShadeX Logo"
            className="h-16 w-auto" // Increased from h-12 to h-16
          />
        </Link>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center space-x-8 text-base font-medium text-gray-800">
          <Link to="/sunglasses" className="hover:text-cyan-600">Sunglasses</Link>
          <Link to="/about" className="hover:text-cyan-600">About us</Link>
          <Link to="/eyeglasses" className="hover:text-cyan-600">Eyeglasses</Link>
          <Link to="/sporty" className="hover:text-cyan-600">Sporty Sunglass</Link>
          <Link to="/career" className="hover:text-cyan-600">Career</Link>
        </nav>

        {/* Actions */}
        <div className="flex items-center space-x-8">
          <Link to="/signin" className="text-base font-semibold hover:text-cyan-600">Sign In</Link>

          {/* Search Icon */}
          <button className="text-cyan-600 hover:text-cyan-700">
            <Search size={28} />
          </button>

          {/* Cart Icon with badge */}
          <div className="relative">
            <Link to="/cart" className="text-cyan-600 hover:text-cyan-700">
              <ShoppingCart size={26} />
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-1.5 py-0.5 rounded-full">
                
              </span>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
