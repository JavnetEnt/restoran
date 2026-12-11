import type { Metadata } from "next";
import { Nunito, Heebo, Pacifico } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-nunito",
});

const heebo = Heebo({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-heebo",
});

const pacifico = Pacifico({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-pacifico",
});

export const metadata: Metadata = {
  title: "Restoran | Fine Wine & Culinary Excellence",
  description: "Experience luxury dining with a curated Wine & Gold aesthetic.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body
        className={`${nunito.variable} ${heebo.variable} ${pacifico.variable} font-sans bg-[#FAF6F2] text-[#2A1B1E] antialiased selection:bg-[#4A0E1E] selection:text-[#D4AF37]`}
      >
        <Navbar />
        <main>{children}</main>
        <Footer />
        <BackToTop />
      </body>
    </html>
  );
}