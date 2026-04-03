"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/Card";
import { useDestinations } from "@/hooks/useDestinations";
import Link from "next/link";

export const BentoGrid = () => {
  const { data, loading } = useDestinations();

  if (loading) {
    return (
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="animate-pulse">
          <div className="h-12 bg-gray-200 dark:bg-gray-800 rounded-xl w-64 mb-4"></div>
          <div className="h-6 bg-gray-200 dark:bg-gray-800 rounded-xl w-96 mb-12"></div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 auto-rows-[300px] lg:auto-rows-[400px]">
            <div className="bg-gray-200 dark:bg-gray-800 rounded-3xl md:col-span-2 lg:col-span-2 lg:row-span-2"></div>
            <div className="bg-gray-200 dark:bg-gray-800 rounded-3xl md:col-span-1 lg:col-span-2 lg:row-span-1"></div>
            <div className="bg-gray-200 dark:bg-gray-800 rounded-3xl md:col-span-1 lg:col-span-2 lg:row-span-1"></div>
            <div className="bg-gray-200 dark:bg-gray-800 rounded-3xl md:col-span-1 lg:col-span-1 lg:row-span-1"></div>
            <div className="bg-gray-200 dark:bg-gray-800 rounded-3xl md:col-span-1 lg:col-span-1 lg:row-span-1"></div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="destinations" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="mb-12 flex flex-col justify-center items-center text-center gap-4">
        <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900 dark:text-white">
          Destinasi Nyaman <br/> Pilihan Anda
        </h2>
        <p className="text-gray-600 dark:text-gray-400 text-sm max-w-md mt-2">
          Mulai perjalanan tak terlupakan dengan pengalaman wisata yang disusun khusus untuk Anda.
        </p>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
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

      <div className="mt-12 flex justify-center">
        <Link 
          href="/destinasi" 
          className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 px-8 py-3 rounded-full font-bold transition-colors shadow-sm inline-flex items-center gap-2 hover:scale-105 active:scale-95"
        >
          Lihat Semua Destinasi
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
        </Link>
      </div>
    </section>
  );
};
