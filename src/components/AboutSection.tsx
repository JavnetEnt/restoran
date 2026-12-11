"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { Utensils } from "lucide-react";

function AnimatedCounter({ target }: { target: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1600;
    const stepTime = Math.max(Math.floor(duration / target), 20);
    const timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start >= target) clearInterval(timer);
    }, stepTime);
    return () => clearInterval(timer);
  }, [inView, target]);

  return (
    <span
      ref={ref}
      className="font-heading text-4xl sm:text-5xl font-extrabold text-[#4A0E1E]"
    >
      {count}
    </span>
  );
}

export default function AboutSection() {
  return (
    <section className="py-20 max-w-7xl mx-auto px-4 sm:px-8">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        {/* Left: 2x2 Staggered Image Grid */}
        <div className="grid grid-cols-2 gap-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <img
              src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&q=80"
              alt="Dining Hall"
              className="w-full h-56 sm:h-64 object-cover rounded-lg shadow-md"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="flex items-end"
          >
            <img
              src="https://images.unsplash.com/photo-1559339352-11d035aa65de?w=500&q=80"
              alt="Wine Cellar"
              className="w-3/4 h-44 sm:h-48 object-cover rounded-lg shadow-md"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="flex justify-end"
          >
            <img
              src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=500&q=80"
              alt="Plated Dish"
              className="w-3/4 h-44 sm:h-48 object-cover rounded-lg shadow-md"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.35 }}
          >
            <img
              src="https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?w=600&q=80"
              alt="Candlelight Table"
              className="w-full h-56 sm:h-64 object-cover rounded-lg shadow-md"
            />
          </motion.div>
        </div>

        {/* Right: Story & Counters */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-title-script text-xl mb-2">About Us</span>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#26060F] mb-6 flex items-center gap-3 flex-wrap">
            Welcome to <Utensils className="w-8 h-8 text-[#D4AF37]" /> Restoran
          </h2>
          <p className="text-gray-600 mb-4 leading-relaxed">
            Founded on a devotion to timeless gastronomy and rare Old World
            vintages, Restoran blends theatrical open-flame cooking with
            intimate wine cellar hospitality.
          </p>
          <p className="text-gray-600 mb-8 leading-relaxed">
            Every evening, our brigade transforms peak-season ingredients into
            unforgettable courses designed to linger on the palate.
          </p>

          {/* Animated Counters */}
          <div className="grid sm:grid-cols-2 gap-6 mb-8">
            <div className="flex items-center gap-4 border-l-4 border-[#D4AF37] pl-4">
              <AnimatedCounter target={15} />
              <div>
                <p className="text-xs uppercase tracking-wider text-gray-500">
                  Years of
                </p>
                <h6 className="font-heading font-bold uppercase text-[#26060F]">
                  Experience
                </h6>
              </div>
            </div>

            <div className="flex items-center gap-4 border-l-4 border-[#D4AF37] pl-4">
              <AnimatedCounter target={50} />
              <div>
                <p className="text-xs uppercase tracking-wider text-gray-500">
                  Popular
                </p>
                <h6 className="font-heading font-bold uppercase text-[#26060F]">
                  Master Chefs
                </h6>
              </div>
            </div>
          </div>

          <Link
            href="/about"
            className="inline-block bg-[#4A0E1E] hover:bg-[#26060F] text-[#D4AF37] border border-[#D4AF37] font-heading font-bold uppercase tracking-wider px-8 py-4 rounded transition-all"
          >
            Read More
          </Link>
        </motion.div>
      </div>
    </section>
  );
}