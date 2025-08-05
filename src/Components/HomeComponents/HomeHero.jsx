import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function HomeHero() {
  return (
    <>
      {/* HERO SECTION */}
      <section className="relative overflow-hidden min-h-screen flex items-center justify-center px-6 py-20 bg-[#eefdff]">
        {/* Inspired Background Circles */}
        <div className="absolute w-[250px] h-[250px] bg-yellow-400 rounded-full top-[-100px] left-[-100px] opacity-50 blur-3xl z-0" />
        <div className="absolute w-[150px] h-[150px] bg-cyan-400 rounded-full top-[20%] left-[35%] opacity-40 blur-2xl z-0" />
        <div className="absolute w-[600px] h-[600px] bg-yellow-300 rounded-full bottom-[-200px] right-[-150px] opacity-40 blur-[140px] z-0" />
        <div className="absolute w-[200px] h-[200px] bg-cyan-300 rounded-full bottom-[10%] left-[15%] opacity-30 blur-3xl z-0" />
        <div className="absolute w-[180px] h-[180px] bg-cyan-400 rounded-full top-[5%] right-[5%] opacity-20 blur-[80px] z-0" />

        {/* Main Content */}
        <div className="relative z-10 max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          {/* Hero Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9 }}
            className="flex justify-center"
          >
            <img
              src="/prada.webp"
              alt="Model with Shades"
              className="w-full max-w-md rounded-2xl shadow-xl object-cover"
            />
          </motion.div>

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            className="text-center md:text-left"
          >
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-snug mb-4">
              Discover the <span className="text-cyan-600">Future</span> of Eyewear
            </h1>
            <p className="text-lg text-gray-700 mb-6 max-w-md md:max-w-lg">
              Premium shades that elevate your look. Designed in Nepal, made for every face.
            </p>
            <div className="flex flex-col sm:flex-row justify-center md:justify-start gap-4">
              <a
                href="#collection"
                className="bg-cyan-600 hover:bg-cyan-700 text-white px-6 py-3 rounded-full font-semibold shadow-md transition duration-300"
              >
                Explore Collection
              </a>
              <a
                href="https://wa.me/9779852030175"
                target="_blank"
                rel="noopener noreferrer"
                className="border border-cyan-600 text-cyan-600 hover:bg-cyan-50 px-6 py-3 rounded-full font-semibold shadow-md transition duration-300"
              >
                Chat on WhatsApp
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FEATURED COLLECTIONS */}
      <section className="bg-white py-20 px-6 max-w-7xl mx-auto" id="collection">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900">Our Best Selling Collections</h2>
          <p className="text-gray-600 mt-3 text-base max-w-xl mx-auto">
            Step into a world of clarity and confidence with our top picks — curated
            for every mood and every moment.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          {/* Eyeglasses */}
          <Link
            to="/eyeglasses"
            className="group block bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition duration-300"
          >
            <div className="h-[400px] overflow-hidden">
              <img
                src="/Black-1-300x300.png"
                alt="Eyeglasses"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <div className="p-6">
              <h3 className="text-2xl font-semibold text-gray-200 group-hover:text-cyan-600 transition">
                Eyeglasses
              </h3>
              <p className="text-sm text-gray-600 mt-2">
                Stylish blue-light and prescription-ready frames crafted for modern living.
              </p>
            </div>
          </Link>

          {/* Sunglasses */}
          <Link
            to="/sunglasses"
            className="group block bg-white rounded-4xl overflow-hidden shadow-md hover:shadow-xl transition duration-300"
          >
            <div className="h-[400px] overflow-hidden">
              <img
                src="/images.jpeg"
                alt="Sunglasses"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <div className="p-6">
              <h3 className="text-2xl font-semibold text-gray-900 group-hover:text-cyan-600 transition">
                Sunglasses
              </h3>
              <p className="text-sm text-gray-600 mt-2">
                UV-protected, polarized, and bold — elevate your outdoor style instantly.
              </p>
            </div>
          </Link>
        </div>
      </section>
    </>
  );
}
