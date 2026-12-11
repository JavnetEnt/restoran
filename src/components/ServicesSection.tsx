"use client";

import { motion } from "framer-motion";
import { ChefHat, UtensilsCrossed, ShoppingBag, Headset } from "lucide-react";

const SERVICES = [
  {
    icon: ChefHat,
    title: "Master Chefs",
    desc: "Michelin-trained culinary artisans crafting seasonal menus with precision.",
  },
  {
    icon: UtensilsCrossed,
    title: "Quality Food",
    desc: "Ethically sourced prime cuts, organic produce, and rare estate vintages.",
  },
  {
    icon: ShoppingBag,
    title: "Online Order",
    desc: "White-glove private dining delivery packaged to preserve restaurant heat.",
  },
  {
    icon: Headset,
    title: "24/7 Concierge",
    desc: "Dedicated sommelier and event booking specialists always at your service.",
  },
];

export default function ServicesSection() {
  return (
    <section className="py-20 max-w-7xl mx-auto px-4 sm:px-8">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {SERVICES.map((item, idx) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.12 }}
              className="group bg-white hover:bg-gradient-to-br hover:from-[#4A0E1E] hover:to-[#26060F] rounded-lg p-8 shadow-md hover:shadow-2xl border border-[#4A0E1E]/10 transition-all duration-300 hover:-translate-y-2"
            >
              <Icon className="w-12 h-12 text-[#4A0E1E] group-hover:text-[#D4AF37] mb-5 transition-colors duration-300" />
              <h3 className="font-heading text-xl font-bold text-[#26060F] group-hover:text-white mb-3 transition-colors">
                {item.title}
              </h3>
              <p className="text-gray-600 group-hover:text-gray-200 text-sm leading-relaxed transition-colors">
                {item.desc}
              </p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}