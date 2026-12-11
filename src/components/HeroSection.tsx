"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center bg-[#26060F] overflow-hidden pt-28 pb-16">
      {/* Dark Wine Background Image Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-25"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=1600&q=80')",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#26060F] via-[#26060F]/95 to-[#4A0E1E]/85" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 w-full grid lg:grid-cols-2 gap-12 items-center">
        {/* Left Column */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center lg:text-left"
        >
          <span className="inline-block text-[#D4AF37] font-script text-2xl mb-3">
            Reserve Cellar & Fine Dining
          </span>
          <h1 className="font-heading text-4xl sm:text-6xl font-extrabold text-white leading-tight mb-6">
            Enjoy Our <br />
            <span className="text-[#D4AF37]">Delicious Meal</span>
          </h1>
          <p className="text-gray-300 text-base sm:text-lg max-w-xl mx-auto lg:mx-0 mb-8 leading-relaxed">
            Indulge in masterfully curated dishes paired with rare vintage wines
            in an intimate atmosphere crafted in deep burgundy and warm gold.
          </p>
          <Link
            href="/booking"
            className="inline-block bg-[#D4AF37] hover:bg-[#B89327] text-[#26060F] font-heading font-extrabold uppercase tracking-wider px-10 py-4 rounded shadow-xl transition-all hover:scale-105"
          >
            Book A Table
          </Link>
        </motion.div>

        {/* Right Column: 360° Rotating Platter */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9 }}
          className="flex justify-center items-center"
        >
          <div className="relative w-72 h-72 sm:w-[440px] sm:h-[440px] rounded-full p-3 border-2 border-dashed border-[#D4AF37]/40">
            <img
              src="https://images.unsplash.com/photo-1544025162-d76694265947?w=800&q=85"
              alt="Signature Wine & Grill Platter"
              className="w-full h-full object-cover rounded-full shadow-2xl animate-spin-platter"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}