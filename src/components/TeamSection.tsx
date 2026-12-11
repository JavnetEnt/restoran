"use client";

import { motion } from "framer-motion";
import { CHEFS } from "@/data/restaurantData";

export default function TeamSection() {
  return (
    <section className="py-20 max-w-7xl mx-auto px-4 sm:px-8">
      <div className="text-center mb-12">
        <span className="section-title-script section-title-script-both text-xl mb-2">
          Team Members
        </span>
        <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#26060F]">
          Our Master Chefs
        </h2>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-7">
        {CHEFS.map((chef, idx) => (
          <motion.div
            key={chef.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="group bg-white rounded-xl pt-7 px-6 text-center shadow-md hover:shadow-xl transition-all overflow-hidden border border-[#4A0E1E]/10"
          >
            <div className="w-44 h-44 mx-auto rounded-full overflow-hidden mb-5 border-4 border-[#F3E5AB]">
              <img
                src={chef.image}
                alt={chef.name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
            </div>
            <h4 className="font-heading font-bold text-lg text-[#26060F]">
              {chef.name}
            </h4>
            <p className="text-xs text-gray-500 mb-5">{chef.designation}</p>

            {/* Sliding Gold Social Drawer */}
            <div className="flex justify-center gap-2 max-h-0 opacity-0 group-hover:max-h-14 group-hover:opacity-100 group-hover:pb-5 transition-all duration-300">
              {["IG", "X", "IN"].map((social) => (
                <a
                  key={social}
                  href="#team"
                  className="w-9 h-9 rounded-t-full bg-[#4A0E1E] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#26060F] flex items-center justify-center text-xs font-bold transition-colors"
                >
                  {social}
                </a>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}