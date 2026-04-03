"use client";

import { Navbar } from "@/components/Navbar";
import { motion } from "framer-motion";
import { Card } from "@/components/Card";
import { useDestinations } from "@/hooks/useDestinations";

export default function DestinasiPage() {
  const { data, loading } = useDestinations();

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 selection:bg-blue-main/30 pb-24">
      {/* Background container for Navbar */}
      <div className="bg-[#2A9DBD] sticky top-0 z-50 shadow-md">
        <Navbar />
      </div>

      {/* Hero Banner for Destinations */}
      <div className="relative w-full h-[40vh] min-h-[300px] overflow-hidden flex items-center justify-center">
        <div 
          className="absolute inset-0 bg-cover bg-center" 
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1506929562872-bb421503ef21?auto=format&fit=crop&q=80&w=2000')" }}
        ></div>
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative z-10 text-center px-4 max-w-3xl">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-4"
          >
            Katalog Destinasi
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-200"
          >
            Mulai perjalanan tak terlupakan dengan pengalaman wisata yang disusun khusus untuk Anda.
          </motion.p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        
        <div className="mb-12 flex flex-col justify-center items-center text-center gap-4">
          <h2 className="text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white">
            Pilihan Wisata Eksklusif
          </h2>
          <div className="h-1 w-20 bg-[#F6D000] rounded-full"></div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 auto-rows-[300px] lg:auto-rows-[400px]">
             {[...Array(6)].map((_, i) => (
                <div key={i} className="bg-gray-200 dark:bg-gray-800 rounded-3xl animate-pulse"></div>
             ))}
          </div>
        ) : (
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 auto-rows-[300px] lg:auto-rows-[400px]"
          >
            {data.map((destination) => {
              let spanClass = "";
              
              if (destination.size === "large") {
                spanClass = "sm:col-span-2 lg:col-span-2 lg:row-span-2";
              } else if (destination.size === "medium") {
                spanClass = "sm:col-span-1 lg:col-span-2 lg:row-span-1";
              } else {
                spanClass = "sm:col-span-1 lg:col-span-1 lg:row-span-1";
              }

              return (
                <Card 
                  key={destination.id} 
                  destination={destination} 
                  className={spanClass}
                />
              );
            })}
          </motion.div>
        )}
      </div>
    </div>
  );
}
