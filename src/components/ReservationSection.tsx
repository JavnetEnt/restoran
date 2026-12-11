"use client";

import { useState } from "react";
import { Play, X, CheckCircle2 } from "lucide-react";

export default function ReservationSection() {
  const [videoOpen, setVideoOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4500);
  };

  return (
    <section className="py-12 max-w-7xl mx-auto px-4 sm:px-8">
      <div className="grid lg:grid-cols-2 rounded-xl overflow-hidden shadow-2xl">
        {/* Left: Video Thumbnail with Pulsing Gold Play Button */}
        <div
          className="relative min-h-[380px] bg-cover bg-center flex items-center justify-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1000&q=80')",
          }}
        >
          <div className="absolute inset-0 bg-[#26060F]/55" />
          <button
            onClick={() => setVideoOpen(true)}
            aria-label="Play Dining Experience Video"
            className="relative z-10 w-20 h-20 rounded-full bg-[#D4AF37] text-[#26060F] flex items-center justify-center shadow-2xl hover:scale-105 transition-transform"
          >
            <span className="absolute inset-0 rounded-full bg-[#D4AF37] animate-pulse-ring" />
            <Play className="w-8 h-8 fill-current ml-1" />
          </button>
        </div>

        {/* Right: Deep Wine Reservation Form */}
        <div className="bg-[#26060F] p-8 sm:p-12">
          <span className="font-script text-xl text-[#D4AF37] block mb-1">
            Reservation
          </span>
          <h2 className="font-heading text-3xl font-extrabold text-white mb-6">
            Book A Table Online
          </h2>

          {submitted && (
            <div className="mb-5 flex items-center gap-3 bg-[#4A0E1E] border border-[#D4AF37] text-[#F3E5AB] px-4 py-3 rounded text-sm">
              <CheckCircle2 className="w-5 h-5 text-[#D4AF37] shrink-0" />
              Table reservation request received. Our concierge will confirm shortly.
            </div>
          )}

          <form onSubmit={handleSubmit} className="grid sm:grid-cols-2 gap-4">
            <input
              type="text"
              required
              placeholder="Your Name"
              className="bg-[#4A0E1E]/60 border border-[#D4AF37]/30 text-white placeholder-gray-300 px-4 py-3.5 rounded focus:outline-none focus:border-[#D4AF37]"
            />
            <input
              type="email"
              required
              placeholder="Your Email"
              className="bg-[#4A0E1E]/60 border border-[#D4AF37]/30 text-white placeholder-gray-300 px-4 py-3.5 rounded focus:outline-none focus:border-[#D4AF37]"
            />
            <input
              type="datetime-local"
              required
              className="bg-[#4A0E1E]/60 border border-[#D4AF37]/30 text-white px-4 py-3.5 rounded focus:outline-none focus:border-[#D4AF37]"
            />
            <select
              defaultValue="2"
              className="bg-[#4A0E1E] border border-[#D4AF37]/30 text-white px-4 py-3.5 rounded focus:outline-none focus:border-[#D4AF37]"
            >
              <option value="1">1 Guest</option>
              <option value="2">2 Guests</option>
              <option value="4">4 Guests</option>
              <option value="6">6 Guests (Private Booth)</option>
            </select>
            <textarea
              rows={3}
              placeholder="Wine Pairing or Dietary Request"
              className="sm:col-span-2 bg-[#4A0E1E]/60 border border-[#D4AF37]/30 text-white placeholder-gray-300 px-4 py-3.5 rounded focus:outline-none focus:border-[#D4AF37]"
            />
            <button
              type="submit"
              className="sm:col-span-2 bg-[#D4AF37] hover:bg-[#B89327] text-[#26060F] font-heading font-extrabold uppercase tracking-wider py-4 rounded transition-colors"
            >
              Book Now
            </button>
          </form>
        </div>
      </div>

      {/* Video Modal */}
      {videoOpen && (
        <div
          onClick={() => setVideoOpen(false)}
          className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl bg-[#26060F] border border-[#D4AF37]/40 rounded-xl overflow-hidden"
          >
            <button
              onClick={() => setVideoOpen(false)}
              className="absolute top-3 right-3 z-10 bg-[#D4AF37] text-[#26060F] p-1.5 rounded-full"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="aspect-video">
              <iframe
                className="w-full h-full"
                src="https://www.youtube.com/embed/dA0VGEbbw4g?autoplay=1"
                title="Fine Dining Showcase"
                allow="autoplay; encrypted-media"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}