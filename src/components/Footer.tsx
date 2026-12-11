import Link from "next/link";
import { MapPin, Phone, Mail } from "lucide-react";
import CurrentYear from "./CurrentYear";

export default function Footer() {
  return (
    <footer className="bg-[#26060F] text-gray-300 pt-16 mt-12 border-t border-[#D4AF37]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12">
        <div>
          <h4 className="font-script text-xl text-[#D4AF37] mb-5">Company</h4>
          <ul className="space-y-2.5 text-sm">
            <li><Link href="/about" className="hover:text-[#D4AF37]">About Us</Link></li>
            <li><Link href="/contact" className="hover:text-[#D4AF37]">Contact Us</Link></li>
            <li><Link href="/booking" className="hover:text-[#D4AF37]">Reservation</Link></li>
            <li><Link href="/menu" className="hover:text-[#D4AF37]">Cellar & Menu</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-script text-xl text-[#D4AF37] mb-5">Contact</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-2.5"><MapPin className="w-4 h-4 text-[#D4AF37]" /> 123 Vintage Avenue, Victoria Island</li>
            <li className="flex items-center gap-2.5"><Phone className="w-4 h-4 text-[#D4AF37]" /> +234 800 737 8672</li>
            <li className="flex items-center gap-2.5"><Mail className="w-4 h-4 text-[#D4AF37]" /> concierge@restoran.com</li>
          </ul>
        </div>

        <div>
          <h4 className="font-script text-xl text-[#D4AF37] mb-5">Opening</h4>
          <p className="font-bold text-white text-sm">Monday - Saturday</p>
          <p className="text-sm mb-3">09:00 AM - 11:00 PM</p>
          <p className="font-bold text-white text-sm">Sunday</p>
          <p className="text-sm">12:00 PM - 10:00 PM</p>
        </div>

        <div>
          <h4 className="font-script text-xl text-[#D4AF37] mb-5">Newsletter</h4>
          <p className="text-sm mb-4">Receive private wine tasting invitations and seasonal menus.</p>
          <div className="flex bg-[#4A0E1E] border border-[#D4AF37]/40 rounded p-1">
            <input
              type="email"
              placeholder="Your email"
              className="bg-transparent px-3 py-2 text-sm text-white w-full focus:outline-none"
            />
            <button className="bg-[#D4AF37] text-[#26060F] font-bold text-xs uppercase px-4 rounded">
              SignUp
            </button>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 py-6 text-center text-xs text-gray-400">
        © <CurrentYear /> <span className="text-[#D4AF37]">Restoran</span>. All Rights Reserved.
      </div>
    </footer>
  );
}