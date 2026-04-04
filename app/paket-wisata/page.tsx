"use client";

import { Navbar } from "@/components/Navbar";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Heart } from "lucide-react";
import { getways } from "@/components/GatewayToAdventure";

export default function PaketWisataPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 selection:bg-blue-main/30 pb-24">
      <div className="bg-[#2A9DBD] sticky top-0 z-50 shadow-md">
        <Navbar />
      </div>

      <div className="relative w-full h-[45vh] min-h-[350px] overflow-hidden flex items-center justify-center">
        <div 
          className="absolute inset-0 bg-cover bg-center" 
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&q=80&w=2000')" }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-black/20"></div>
        <div className="relative z-10 text-center px-4 max-w-3xl">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-block px-4 py-1.5 bg-[#F6D000] text-gray-900 rounded-full text-xs font-black uppercase tracking-widest mb-6"
          >
            Luxury Tour Packages
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl lg:text-7xl font-black text-white mb-4 leading-tight"
          >
            Paket Wisata <br /> Eksklusif 🌍
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-white/90 font-medium"
          >
            Rangkuman perjalanan terbaik yang disusun oleh para ahli travel kami.
          </motion.p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <div className="mb-12 flex flex-col justify-center items-center text-center gap-4">
          <h2 className="text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white">
            Semua Paket Wisata
          </h2>
          <div className="h-1 w-20 bg-[#F6D000] rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {getways.map((item, index) => {
              const formattedPrice = new Intl.NumberFormat('id-ID', {
                style: 'currency',
                currency: 'IDR',
                minimumFractionDigits: 0
              }).format(item.price);

              return (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05, duration: 0.4 }}
                  key={item.id}
                  className="group block"
                >
                  <div className="relative rounded-3xl overflow-hidden mb-4 md:aspect-[4/3] aspect-[16/9]">
                    <img src={item.image} alt={item.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 font-medium mb-1 line-clamp-1 truncate">📍 {item.location}</p>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{item.title}</h3>
                    <div className="flex items-center text-sm text-gray-600 dark:text-gray-400 mb-3 gap-3 font-medium">
                      <span className="flex items-center gap-1"><Star className="w-4 h-4 text-yellow-400 fill-current" /> {item.rating} ({item.reviews} ulasan)</span>
                      <span className="flex items-center gap-1">⌚ {item.days}</span>
                    </div>
                    <div className="flex justify-between items-center mt-4">
                      <p className="text-gray-500 text-sm font-medium">Mulai <span className="text-[#2A9DBD] font-bold text-lg block">{formattedPrice}</span></p>
                      <div className="flex items-center gap-2">
                        <button className="text-gray-400 hover:text-red-500 transition-colors bg-gray-100 dark:bg-gray-800 p-2 rounded-full">
                          <Heart className="w-5 h-5" />
                        </button>
                        <a href={`/checkout?location=${encodeURIComponent(item.title)}&tab=PaketWisata`} className="bg-[#F6D000] hover:bg-[#E5C100] text-gray-900 font-bold px-4 py-2 rounded-full text-sm transition-transform hover:scale-105 active:scale-95 shadow-sm">
                          Pesan
                        </a>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
