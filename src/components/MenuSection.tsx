"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Coffee, Sandwich, Utensils } from "lucide-react";
import { MENU_ITEMS } from "@/data/restaurantData";

const TABS = [
  { id: "breakfast", label: "Breakfast", sub: "Popular", icon: Coffee },
  { id: "lunch", label: "Lunch", sub: "Special", icon: Sandwich },
  { id: "dinner", label: "Dinner", sub: "Lovely", icon: Utensils },
] as const;

export default function MenuSection() {
  const [activeTab, setActiveTab] = useState<"breakfast" | "lunch" | "dinner">(
    "breakfast"
  );

  const filtered = MENU_ITEMS.filter((item) => item.category === activeTab);

  return (
    <section className="py-20 max-w-7xl mx-auto px-4 sm:px-8">
      <div className="text-center mb-12">
        <span className="section-title-script section-title-script-both text-xl mb-2">
          Food Menu
        </span>
        <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#26060F]">
          Most Popular Items
        </h2>
      </div>

      {/* Category Tabs */}
      <div className="flex justify-center border-b border-gray-200 max-w-xl mx-auto mb-12">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className="relative flex items-center gap-3 px-6 py-4 text-left transition-colors"
            >
              <Icon
                className={`w-7 h-7 ${
                  isActive ? "text-[#4A0E1E]" : "text-gray-400"
                }`}
              />
              <div>
                <span className="block text-xs text-gray-500">{tab.sub}</span>
                <span
                  className={`font-heading font-bold text-sm sm:text-base ${
                    isActive ? "text-[#26060F]" : "text-gray-600"
                  }`}
                >
                  {tab.label}
                </span>
              </div>
              {isActive && (
                <motion.div
                  layoutId="activeMenuTabUnderline"
                  className="absolute bottom-0 left-0 right-0 h-1 bg-[#D4AF37]"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Animated Dish Grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -15 }}
          transition={{ duration: 0.3 }}
          className="grid md:grid-cols-2 gap-8"
        >
          {filtered.map((dish) => (
            <div
              key={dish.id}
              className="flex items-center gap-5 p-3 rounded-lg hover:bg-white transition-colors"
            >
              <img
                src={dish.image}
                alt={dish.name}
                className="w-20 h-20 rounded-lg object-cover shrink-0 border border-[#D4AF37]/30"
              />
              <div className="w-full">
                <div className="flex items-center justify-between border-b border-gray-200 pb-2 mb-2">
                  <h4 className="font-heading font-bold text-lg text-[#26060F]">
                    {dish.name}
                  </h4>
                  <span className="font-heading font-extrabold text-lg text-[#4A0E1E]">
                    ${dish.price}
                  </span>
                </div>
                <p className="text-sm italic text-gray-600">
                  {dish.description}
                </p>
              </div>
            </div>
          ))}
        </motion.div>
      </AnimatePresence>
    </section>
  );
}