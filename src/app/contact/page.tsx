"use client";

import { useState } from "react";
import PageHeader from "@/components/PageHeader";
import { Mail, MapPin, Phone, CheckCircle2 } from "lucide-react";

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4500);
  };

  return (
    <>
      <PageHeader title="Contact Us" />
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-8">
        <div className="text-center mb-12">
          <span className="section-title-script section-title-script-both text-xl mb-2">
            Contact Us
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#26060F]">
            Contact For Any Query
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-[#4A0E1E]/10">
            <h5 className="font-script text-lg text-[#4A0E1E] mb-2">Booking</h5>
            <p className="flex items-center gap-2 text-sm text-gray-600">
              <Mail className="w-4 h-4 text-[#D4AF37]" /> booking@restoran.com
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-[#4A0E1E]/10">
            <h5 className="font-script text-lg text-[#4A0E1E] mb-2">General</h5>
            <p className="flex items-center gap-2 text-sm text-gray-600">
              <Phone className="w-4 h-4 text-[#D4AF37]" /> +234 800 737 8672
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-[#4A0E1E]/10">
            <h5 className="font-script text-lg text-[#4A0E1E] mb-2">Location</h5>
            <p className="flex items-center gap-2 text-sm text-gray-600">
              <MapPin className="w-4 h-4 text-[#D4AF37]" /> 123 Vintage Avenue, Victoria Island
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 items-stretch">
          <div className="min-h-[360px] rounded-xl overflow-hidden shadow-md border border-[#4A0E1E]/15">
            <iframe
              className="w-full h-full min-h-[360px]"
              src="https://www.openstreetmap.org/export/embed.html?bbox=3.40%2C6.42%2C3.44%2C6.45&layer=mapnik"
              title="Restoran Location Map"
            />
          </div>

          <div className="bg-white p-8 rounded-xl shadow-md border border-[#4A0E1E]/10">
            {sent && (
              <div className="mb-4 flex items-center gap-2 bg-[#4A0E1E] text-[#F3E5AB] px-4 py-3 rounded text-sm">
                <CheckCircle2 className="w-4 h-4 text-[#D4AF37]" />
                Message sent! Our concierge team will respond shortly.
              </div>
            )}
            <form onSubmit={handleSubmit} className="grid sm:grid-cols-2 gap-4">
              <input
                type="text"
                required
                placeholder="Your Name"
                className="border border-gray-300 px-4 py-3 rounded focus:outline-none focus:border-[#4A0E1E]"
              />
              <input
                type="email"
                required
                placeholder="Your Email"
                className="border border-gray-300 px-4 py-3 rounded focus:outline-none focus:border-[#4A0E1E]"
              />
              <input
                type="text"
                required
                placeholder="Subject"
                className="sm:col-span-2 border border-gray-300 px-4 py-3 rounded focus:outline-none focus:border-[#4A0E1E]"
              />
              <textarea
                rows={4}
                required
                placeholder="Message"
                className="sm:col-span-2 border border-gray-300 px-4 py-3 rounded focus:outline-none focus:border-[#4A0E1E]"
              />
              <button
                type="submit"
                className="sm:col-span-2 bg-[#4A0E1E] hover:bg-[#26060F] text-[#D4AF37] font-heading font-bold uppercase tracking-wider py-4 rounded transition-colors"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}