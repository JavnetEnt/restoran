"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Utensils, ChevronDown, Menu, X } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 45);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { name: "HOME", href: "/" },
    { name: "ABOUT", href: "/about" },
    { name: "SERVICE", href: "/service" },
    { name: "MENU", href: "/menu" },
  ];

  const pageLinks = [
    { name: "Booking", href: "/booking" },
    { name: "Our Team", href: "/team" },
    { name: "Testimonial", href: "/testimonial" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#26060F]/95 backdrop-blur-md shadow-xl py-3 border-b border-[#D4AF37]/20"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <Utensils className="w-9 h-9 text-[#D4AF37] transition-transform duration-300 group-hover:rotate-12" />
          <span className="font-heading text-3xl sm:text-4xl font-extrabold tracking-tight text-[#D4AF37]">
            Restoran
          </span>
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden lg:flex items-center gap-7">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`text-sm font-semibold tracking-wider transition-colors ${
                  isActive
                    ? "text-[#D4AF37]"
                    : "text-white hover:text-[#D4AF37]"
                }`}
              >
                {link.name}
              </Link>
            );
          })}

          {/* Pages Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setDropdownOpen(true)}
            onMouseLeave={() => setDropdownOpen(false)}
          >
            <button className="flex items-center gap-1 text-sm font-semibold tracking-wider text-white hover:text-[#D4AF37] py-2">
              PAGES <ChevronDown className="w-4 h-4" />
            </button>
            {dropdownOpen && (
              <div className="absolute top-full left-0 w-44 bg-[#26060F] border border-[#D4AF37]/30 rounded shadow-2xl py-2">
                {pageLinks.map((sub) => (
                  <Link
                    key={sub.name}
                    href={sub.href}
                    className="block px-4 py-2 text-sm text-gray-200 hover:bg-[#4A0E1E] hover:text-[#D4AF37] transition-colors"
                  >
                    {sub.name}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            href="/contact"
            className={`text-sm font-semibold tracking-wider transition-colors ${
              pathname === "/contact"
                ? "text-[#D4AF37]"
                : "text-white hover:text-[#D4AF37]"
            }`}
          >
            CONTACT
          </Link>

          <Link
            href="/booking"
            className="ml-2 bg-[#D4AF37] hover:bg-[#B89327] text-[#26060F] font-heading font-bold text-sm uppercase tracking-wider px-6 py-3 rounded transition-all shadow-lg hover:shadow-[#D4AF37]/30"
          >
            Book A Table
          </Link>
        </nav>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden text-[#D4AF37] border border-[#D4AF37]/40 p-2 rounded"
          aria-label="Toggle Menu"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#26060F] border-t border-[#D4AF37]/20 px-6 py-5 space-y-3">
          {[...navLinks, ...pageLinks, { name: "CONTACT", href: "/contact" }].map(
            (item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="block py-2 text-sm font-semibold text-white hover:text-[#D4AF37]"
              >
                {item.name.toUpperCase()}
              </Link>
            )
          )}
          <Link
            href="/booking"
            onClick={() => setMobileOpen(false)}
            className="block text-center bg-[#D4AF37] text-[#26060F] font-bold py-3 rounded uppercase text-sm mt-3"
          >
            Book A Table
          </Link>
        </div>
      )}
    </header>
  );
}