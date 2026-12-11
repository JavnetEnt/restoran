"use client";

import { useState } from "react";
import { Quote } from "lucide-react";
import { TESTIMONIALS } from "@/data/restaurantData";

export default function TestimonialSection() {
  const [activeIndex, setActiveIndex] = useState(1);

  return (
    <section className="py-20 max-w-7xl mx-auto px-4 sm:px-8">
      <div className="text-center mb-12">
        <span className="section-title-script section-title-script-both text-xl mb-2">
          Testimonial
        </span>
        <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#26060F]">
          Our Clients Say!!!
        </h2>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {TESTIMONIALS.map((item, idx) => {
          const isActive = idx === activeIndex;
          return (
            <div
              key={item.id}
              onClick={() => setActiveIndex(idx)}
              className={`cursor-pointer rounded-xl p-8 border transition-all duration-300 ${
                isActive
                  ? "bg-[#4A0E1E] text-white border-[#D4AF37] shadow-2xl scale-[1.02]"
                  : "bg-white text-gray-700 border-gray-200 hover:border-[#D4AF37]"
              }`}
            >
              <Quote
                className={`w-10 h-10 mb-4 ${
                  isActive ? "text-[#D4AF37]" : "text-[#4A0E1E]"
                }`}
              />
              <p className="text-sm leading-relaxed mb-6">{item.quote}</p>
              <div className="flex items-center gap-3">
                <img
                  src={item.avatar}
                  alt={item.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-[#D4AF37]"
                />
                <div>
                  <h5
                    className={`font-heading font-bold ${
                      isActive ? "text-[#D4AF37]" : "text-[#26060F]"
                    }`}
                  >
                    {item.name}
                  </h5>
                  <span
                    className={`text-xs ${
                      isActive ? "text-gray-300" : "text-gray-500"
                    }`}
                  >
                    {item.profession}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Pagination Dots */}
      <div className="flex justify-center gap-2.5 mt-8">
        {TESTIMONIALS.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setActiveIndex(idx)}
            aria-label={`Select testimonial ${idx + 1}`}
            className={`w-3.5 h-3.5 rounded-full transition-all ${
              activeIndex === idx
                ? "bg-[#4A0E1E] ring-2 ring-[#D4AF37]"
                : "bg-gray-300"
            }`}
          />
        ))}
      </div>
    </section>
  );
}