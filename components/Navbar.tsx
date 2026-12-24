"use client";

import { useState, useEffect } from "react";
import { Menu, X, MapPin } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";
import Link from "next/link";

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  useEffect(() => {
    const update = () => setIsScrolled(window.scrollY > 20 || pathname !== "/");
    window.addEventListener("scroll", update);
    update();
    return () => window.removeEventListener("scroll", update);
  }, [pathname]);
  const links = [
    { name: "Home", href: "/" },
    { name: "Tentang Kami", href: "/#about" },
    { name: "Paket Wisata", href: "/paket-wisata" },
    { name: "Destinasi", href: "/destinasi" },
  ];
  return <nav className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${isScrolled ? "py-3" : "py-4 md:py-5"}`}>
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><div className={`flex items-center justify-between rounded-full px-5 transition-all ${isScrolled ? "bg-white/95 py-3 shadow-[0_8px_30px_rgba(10,45,65,.10)] backdrop-blur-xl" : "border border-white/15 bg-white/10 py-3 backdrop-blur-md"}`}>
      <Link href="/" className="flex items-center gap-2"><div className="rounded-full bg-[#b8f1ec] p-1.5"><MapPin className="h-5 w-5 text-[#103d57]" /></div><span className={`text-xl font-bold tracking-tight ${isScrolled ? "text-[#103d57]" : "text-white"}`}>TravelGo</span></Link>
      <div className="hidden items-center gap-1 md:flex">{links.map((link) => <Link key={link.name} href={link.href} className={`rounded-full px-3 py-2 text-sm font-medium transition-colors ${isScrolled ? "text-gray-600 hover:bg-[#eef7f7] hover:text-[#103d57]" : "text-white/90 hover:bg-white/10 hover:text-white"}`}>{link.name}</Link>)}</div>
      <button onClick={() => setIsOpen(!isOpen)} aria-label={isOpen ? "Tutup menu" : "Buka menu"} className={`p-2 md:hidden ${isScrolled ? "text-gray-900" : "text-white"}`}>{isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}</button>
    </div></div>
    <AnimatePresence>{isOpen && <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="absolute left-4 right-4 top-full mt-2 overflow-hidden rounded-3xl border border-gray-100 bg-white p-3 shadow-xl md:hidden">{links.map((link) => <Link key={link.name} href={link.href} className="block rounded-xl px-3 py-3 text-sm font-medium text-gray-900 hover:bg-[#eef7f7]" onClick={() => setIsOpen(false)}>{link.name}</Link>)}</motion.div>}</AnimatePresence>
  </nav>;
};
