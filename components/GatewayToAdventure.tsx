"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Heart } from "lucide-react";

export const getways = [
  {
    id: 1,
    title: "Mouris Hike",
    location: "Argolis, Montreal, Canada",
    rating: 4.8,
    reviews: "1.1k",
    days: "5 Hari",
    price: 15500000,
    image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 2,
    title: "Grand National",
    location: "Argolis, Montreal, Canada",
    rating: 4.8,
    reviews: "1.2k",
    days: "3 Hari",
    price: 12000000,
    image: "https://images.unsplash.com/photo-1498307833015-e7b400441eb8?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 3,
    title: "Inthanon National",
    location: "Argolis, Montreal, Canada",
    rating: 4.8,
    reviews: "1.5k",
    days: "6 Hari",
    price: 17500000,
    image: "https://images.unsplash.com/photo-1533130061792-64b345e4a833?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 4,
    title: "Santorini Paradise",
    location: "Santorini, Greece",
    rating: 4.9,
    reviews: "2.1k",
    days: "7 Hari",
    price: 24200000,
    image: "https://i.pinimg.com/1200x/22/9b/05/229b055491ab1fa3f2fe58a066e96e82.jpg",
  },
  {
    id: 5,
    title: "Alpine Explorer",
    location: "Swiss Alps, Switzerland",
    rating: 4.7,
    reviews: "890",
    days: "4 Hari",
    price: 18800000,
    image: "https://images.unsplash.com/photo-1454496522488-7a8e488e8606?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 6,
    title: "Kyoto Heritage",
    location: "Kyoto, Japan",
    rating: 4.9,
    reviews: "3.4k",
    days: "8 Hari",
    price: 25100000,
    image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 7,
    title: "Bali Surf Camp",
    location: "Kuta, Bali, Indonesia",
    rating: 4.6,
    reviews: "950",
    days: "10 Hari",
    price: 8800000,
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 8,
    title: "Machu Picchu Trek",
    location: "Cusco, Peru",
    rating: 4.8,
    reviews: "2.2k",
    days: "6 Hari",
    price: 32000000,
    image: "https://images.unsplash.com/photo-1587595431973-160d0d94add1?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 9,
    title: "Northern Lights",
    location: "Tromso, Norway",
    rating: 4.9,
    reviews: "1.8k",
    days: "5 Hari",
    price: 28500000,
    image: "https://images.unsplash.com/photo-1522856339183-0a711425e4c6?auto=format&fit=crop&q=80&w=800",
  },
];

export const GatewayToAdventure = () => {
  const [showAll, setShowAll] = useState(false);

  const displayedGateways = showAll ? getways : getways.slice(0, 6);

  return (
    <section className="relative mx-auto max-w-7xl px-4 pb-24 pt-20 sm:px-6 lg:px-8">
      <div className="flex flex-col md:flex-row justify-between md:items-end gap-6 mb-12">
        <div><p className="mb-3 text-xs font-semibold uppercase tracking-[.18em] text-[#218da4]">Pilihan TravelGo</p>
        <h2 className="max-w-md text-4xl leading-tight text-gray-900 md:text-5xl">Perjalanan yang <br /> jadi cerita</h2></div>
        <p className="text-gray-600 dark:text-gray-400 text-sm max-w-md">
          Temukan tempat terbaik pilihan kami dengan pengalaman yang paling berkesan. Siapkan diri Anda untuk menjelajahi keindahan di berbagai penjuru dunia.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        <AnimatePresence>
          {displayedGateways.map((item, index) => {
            const formattedPrice = new Intl.NumberFormat('id-ID', {
              style: 'currency',
              currency: 'IDR',
              minimumFractionDigits: 0
            }).format(item.price);

            return (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: index % 6 * 0.1, duration: 0.4 }}
                key={item.id}
                className="group block"
              >
                <div className="relative mb-4 aspect-[4/3] overflow-hidden rounded-[1.6rem] shadow-[0_12px_35px_rgba(12,48,65,.10)]">
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 font-medium mb-1 line-clamp-1">📍 {item.location}</p>
                  <h3 className="mb-2 text-xl text-gray-900 dark:text-white">{item.title}</h3>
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
                      <a href={`/paket-wisata/${item.id}`} className="rounded-full bg-[#b8f1ec] px-4 py-2 text-sm font-semibold text-[#103d57] shadow-sm transition-transform hover:scale-105 hover:bg-[#9de4df] active:scale-95">
                        Lihat Detail
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {getways.length > 6 && (
        <div className="flex justify-center mt-8">
          <button
            onClick={() => setShowAll(!showAll)}
            className="inline-flex items-center gap-2 rounded-full bg-[#103d57] px-8 py-3 font-semibold text-white shadow-sm transition-all hover:scale-105 hover:bg-[#1b5c79] active:scale-95"
          >
            {showAll ? "Lebih Sedikit" : "Lihat Lebih Banyak"}
            <motion.svg
              animate={{ rotate: showAll ? 180 : 0 }}
              className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
            </motion.svg>
          </button>
        </div>
      )}
    </section>
  );
};
