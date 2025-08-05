import React from "react";

export default function CareerHero() {
  return (
    <section className="relative bg-black/80 text-white py-28 px-6">
      {/* Background Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-gray-900/80 to-black opacity-80 z-0" />

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
          Join Our Mission to Shape the Digital Future
        </h1>
        <p className="text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto mb-10 leading-relaxed">
          At IconiqNP, we’re not just building products — we’re building a
          culture of creativity, innovation, and impact. Explore opportunities
          to grow with us.
        </p>
      </div>
    </section>
  );
}