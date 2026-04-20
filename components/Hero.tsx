"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { Compass, ShieldCheck, Headset, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const heroSlides = [
  {
    image: "https://images.unsplash.com/photo-1506929562872-bb421503ef21?auto=format&fit=crop&q=80&w=2000",
    title: "Temukan Ragam\nPetualangan Barumu",
    subtitle: "Jelajahi keindahan dunia bersama pemandu profesional kami",
    location: "Maldives",
  },
  {
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&q=80&w=2000",
    title: "Surga Tersembunyi\ndi Indonesia",
    subtitle: "Nikmati pesona alam Bali yang memukau dan budaya yang kaya",
    location: "Bali, Indonesia",
  },
  {
    image: "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&q=80&w=2000",
    title: "Romantisme Kota\nEropa Klasik",
    subtitle: "Rasakan kemewahan arsitektur dan kuliner khas benua Eropa",
    location: "Paris, France",
  },
  {
    image: "https://images.unsplash.com/photo-1512100356356-de1b84283e18?auto=format&fit=crop&q=80&w=2000",
    title: "Petualangan Alam\nTanpa Batas",
    subtitle: "Eksplorasi gunung, danau, dan pantai yang menakjubkan",
    location: "New Zealand",
  },
];

const advantages = [
  {
    title: "Ragam Destinasi Eksklusif",
    desc: "Menyediakan akses prioritas ke berbagai tempat eksotis di seluruh benua pilihan Anda.",
    icon: <Compass className="w-6 h-6 text-[#2A9DBD]" />,
  },
  {
    title: "Tanpa Biaya Tersembunyi",
    desc: "Harga jujur dan transparan untuk paket wisata agar kantong Anda tetap aman.",
    icon: <ShieldCheck className="w-6 h-6 text-[#2A9DBD]" />,
  },
  {
    title: "Layanan Ahli 24/7",
    desc: "Tim pemandu profesional lokal siap menemani dan menjaga Anda kapanpun dibutuhkan.",
    icon: <Headset className="w-6 h-6 text-[#2A9DBD]" />,
  },
];

export const Hero = () => {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);

  const nextSlide = useCallback(() => {
    setDirection(1);
    setCurrent((prev) => (prev + 1) % heroSlides.length);
  }, []);

  const prevSlide = useCallback(() => {
    setDirection(-1);
    setCurrent((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  }, []);

  // Auto-play carousel
  useEffect(() => {
    const interval = setInterval(nextSlide, 6000);
    return () => clearInterval(interval);
  }, [nextSlide]);

  const slide = heroSlides[current];

  return (
    <section className="relative pt-0 pb-0 overflow-visible min-h-[95vh] flex flex-col justify-start">
      {/* Carousel Background */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div
            key={current}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
            className="absolute inset-0"
          >
            <div
              className="w-full h-full bg-cover bg-center"
              style={{ backgroundImage: `url('${slide.image}')` }}
            />
          </motion.div>
        </AnimatePresence>
        {/* Dark overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/70 z-10" />
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 w-full flex-1 flex flex-col pt-40 md:pt-48">
        <div className="max-w-3xl mb-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center gap-2 mb-6">
                <div className="h-px w-8 bg-[#F6D000]" />
                <span className="text-[#F6D000] text-sm font-bold uppercase tracking-[0.2em]">
                  📍 {slide.location}
                </span>
              </div>

              <h1 className="text-5xl md:text-7xl font-black text-white leading-[1.05] mb-6 whitespace-pre-line drop-shadow-lg">
                {slide.title}
              </h1>

              <p className="text-lg md:text-xl text-white/80 font-medium max-w-lg mb-10">
                {slide.subtitle}
              </p>

              <div className="flex items-center gap-4">
                <Link
                  href="/paket-wisata"
                  className="bg-[#F6D000] hover:bg-[#E5C100] text-gray-900 px-8 py-4 rounded-full font-bold shadow-lg shadow-[#F6D000]/20 transition-all hover:scale-105 active:scale-95 text-base"
                >
                  Jelajahi Paket
                </Link>
                <Link
                  href="/destinasi"
                  className="bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white px-8 py-4 rounded-full font-bold border border-white/20 transition-all hover:scale-105 active:scale-95 text-base"
                >
                  Lihat Destinasi
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Carousel Controls */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            {heroSlides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => { setDirection(idx > current ? 1 : -1); setCurrent(idx); }}
                className={`transition-all duration-300 rounded-full ${idx === current ? "w-10 h-3 bg-[#F6D000]" : "w-3 h-3 bg-white/40 hover:bg-white/60"}`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={prevSlide}
              className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-all"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={nextSlide}
              className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-all"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Floating Advantages Section */}
      <div className="relative z-30 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 translate-y-1/2">
        <div className="bg-white rounded-3xl shadow-xl shadow-gray-200/50 p-6 lg:p-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:divide-x md:divide-gray-100">
            {advantages.map((item, idx) => (
              <div key={idx} className={`flex flex-col items-start ${idx !== 0 ? 'md:pl-8' : ''}`}>
                <div className="p-3 bg-blue-50 rounded-2xl mb-4">{item.icon}</div>
                <h3 className="text-xl font-extrabold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-500 font-medium text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
