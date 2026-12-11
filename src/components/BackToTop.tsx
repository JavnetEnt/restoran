// src/components/BackToTop.tsx
"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
      className="fixed bottom-7 right-7 z-40 w-12 h-12 rounded bg-[#D4AF37] hover:bg-[#B89327] text-[#26060F] flex items-center justify-center shadow-xl transition-transform hover:-translate-y-1"
    >
      <ArrowUp className="w-5 h-5" />
    </button>
  );
}