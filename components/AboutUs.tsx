"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Users, MapPin, Award } from "lucide-react";

export const AboutUs = () => {
  const stats = [
    { label: "Pelanggan Senang", value: "50+", suffix: "K", icon: <Users className="w-5 h-5" /> },
    { label: "Destinasi Pilihan", value: "150", suffix: "+", icon: <MapPin className="w-5 h-5" /> },
    { label: "Tahun Pengalaman", value: "15", suffix: "+", icon: <Award className="w-5 h-5" /> },
  ];

  const features = [
    "Pemandu wisata profesional bersertifikat lokal",
    "Fasilitas transportasi eksekutif yang nyaman",
    "Asuransi perjalanan komprehensif 100% aman",
    "Itinerari fleksibel disesuaikan keinginan Anda"
  ];

  return (
    <section id="about" className="mx-auto max-w-7xl overflow-hidden bg-white px-4 pb-12 pt-16 dark:bg-gray-900 sm:px-6 lg:px-8 lg:pt-20 scroll-mt-24">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

        {/* Left Side: Modern Image Collage */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative"
        >
          {/* Main Large Image */}
          <div className="rounded-[2.5rem] overflow-hidden shadow-2xl relative z-10 aspect-[4/5] w-[85%] border-8 border-white dark:border-gray-900 bg-gray-100">
            <img
              src="https://images.unsplash.com/photo-1527631746610-bca00a040d60?auto=format&fit=crop&q=80&w=800"
              alt="Turis menjelajahi dunia"
              className="w-full h-full object-cover"
            />
            {/* Overlay Gradient */}
            <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/60 to-transparent"></div>
          </div>

          {/* Secondary Overlapping Image */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="absolute -bottom-8 -right-4 lg:-right-12 w-[55%] aspect-square rounded-full border-8 border-white dark:border-gray-900 shadow-xl overflow-hidden z-20 bg-gray-100"
          >
            <img
              src="https://images.unsplash.com/photo-1507608616759-54f48f0af0ee?auto=format&fit=crop&q=80&w=600"
              alt="Pengalaman liburan bahagia"
              className="w-full h-full object-cover"
            />
          </motion.div>

          {/* Floating Element */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            className="absolute top-12 -left-6 bg-white dark:bg-gray-800 p-4 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] z-20 flex items-center gap-3 border border-gray-50 dark:border-gray-700"
          >
            <div className="bg-[#2A9DBD]/10 p-3 rounded-full">
              <Award className="w-6 h-6 text-[#2A9DBD]" />
            </div>
            <div>
              <p className="text-sm text-gray-500 font-medium">Penghargaan</p>
              <p className="font-bold text-gray-900 dark:text-white">Agen Terbaik 2025</p>
            </div>
          </motion.div>

          {/* Abstract Shape Background */}
          <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-[#2A9DBD]/5 rounded-full blur-3xl"></div>
        </motion.div>

        {/* Right Side: Text & Content */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
        >
          <div className="flex items-center gap-2 mb-4">
            <span className="h-[2px] w-8 bg-[#F6D000]"></span>
            <span className="text-[#2A9DBD] font-bold tracking-wider uppercase text-sm">Tentang TravelGo</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-6 leading-[1.15]">
            Membuka Pintu Menuju <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2A9DBD] to-[#4EBFE2]">Pengalaman Magis</span>
          </h2>

          <p className="text-gray-600 dark:text-gray-400 text-lg mb-8 leading-relaxed">
            Berdiri sejak tahun awal abad ke-21, <strong>TravelGo</strong> berkomitmen untuk mengubah setiap perjalanan yang biasa menjadi kisah eksplorasi dunia yang tak terlupakan.
            Misi kami adalah menghadirkan kemewahan petualangan tanpa menghilangkan keintiman sentuhan budaya lokal.
          </p>

          <div className="space-y-4 mb-10">
            {features.map((feature, idx) => (
              <div key={idx} className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-[#F6D000] shrink-0 mt-0.5" />
                <span className="text-gray-700 dark:text-gray-300 font-medium">{feature}</span>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-3 gap-6 pt-8 border-t border-gray-100 dark:border-gray-800">
            {stats.map((stat, idx) => (
              <div key={idx} className="flex flex-col">
                <div className="flex items-baseline gap-1 mb-1">
                  <span className="text-4xl font-black text-gray-900 dark:text-white">{stat.value}</span>
                  <span className="text-xl font-bold text-[#2A9DBD]">{stat.suffix}</span>
                </div>
                <span className="text-sm font-medium text-gray-500 flex items-center gap-1.5">
                  {stat.icon} {stat.label}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
};
