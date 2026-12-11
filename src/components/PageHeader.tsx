// src/components/PageHeader.tsx
import Link from "next/link";

export default function PageHeader({ title }: { title: string }) {
  return (
    <section className="bg-[#26060F] pt-36 pb-20 text-center border-b border-[#D4AF37]/20">
      <h1 className="font-heading text-4xl sm:text-5xl font-extrabold text-white mb-4">
        {title}
      </h1>
      <div className="flex justify-center gap-2 text-xs uppercase tracking-widest font-semibold">
        <Link href="/" className="text-[#D4AF37]">Home</Link>
        <span className="text-gray-500">/</span>
        <span className="text-gray-300">{title}</span>
      </div>
    </section>
  );
}