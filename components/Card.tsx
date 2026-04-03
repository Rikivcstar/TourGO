"use client";

import { motion } from "framer-motion";
import { Star, Clock } from "lucide-react";
import Link from "next/link";
import type { Destination } from "@/hooks/useDestinations";

type CardProps = {
  destination: Destination;
  className?: string;
};

export const Card = ({ destination, className = "" }: CardProps) => {
  const formattedPrice = new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0
  }).format(destination.price);

  return (
    <motion.div
      whileHover={{ y: -8 }}
      className={`group relative overflow-hidden rounded-3xl cursor-pointer shadow-lg hover:shadow-xl transition-all duration-300 ${className}`}
    >
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
        style={{ backgroundImage: `url(${destination.imageUrl})` }}
      />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-gray-900/90 via-gray-900/40 to-transparent" />

      {/* Content */}
      <div className="absolute bottom-0 w-full p-6 flex flex-col justify-end">
        <div className="flex justify-between items-end mb-2">
          <h3 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
            {destination.location}
          </h3>
          <div className="flex items-center gap-1 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-white font-medium">
            <Star className="w-4 h-4 fill-gold-accent text-gold-accent" />
            <span className="text-sm">{destination.rating}</span>
          </div>
        </div>

        <div className="flex items-center justify-between mt-2">
          <div className="flex items-center gap-2 text-gray-300 text-sm">
            <Clock className="w-4 h-4" />
            <span>{destination.duration}</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-lg font-bold text-white text-right">
              {formattedPrice}
            </div>
            <Link 
              href={`/checkout?location=${encodeURIComponent(destination.location)}&tab=Destinasi`}
              className="bg-[#F6D000] hover:bg-[#E5C100] text-gray-900 px-4 py-2 flex items-center justify-center rounded-full font-bold text-sm shadow-sm transition-all hover:scale-105 active:scale-95 z-20"
            >
              Pesan
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
