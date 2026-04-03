"use client";

import { motion } from "framer-motion";
import { CheckCircle2, TrendingUp } from "lucide-react";

export const EasilyBook = () => {
  return (
    <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900 dark:text-white mb-6 leading-tight">
            Pesan Liburan Anda <br /> Dengan Mudah
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-8 max-w-md">
            Mulai petualangan tak terlupakan dengan pengalaman bepergian yang telah kami atur khusus untuk Anda. Apapun tujuan Anda: menyatu dengan alam, relaksasi, maupun eksplorasi budaya, tim spesialis kami siap menyusun rencana perjalanan yang sempurna.
          </p>

          <div className="grid grid-cols-2 gap-8 mt-12 bg-gray-50/50 dark:bg-gray-800/50 p-6 rounded-3xl">
            <div>
              <h3 className="text-4xl font-extrabold text-blue-main mb-2">75%</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">Wisatawan memilih penginapan pantai estetik yang tenang.</p>
            </div>
            <div>
              <h3 className="text-4xl font-extrabold text-blue-main mb-2">80%</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">Beralih ke kualitas dan keamanan fasilitas sepanjang tahun.</p>
            </div>
          </div>
        </motion.div>

        {/* Right Image/Card Block */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          {/* Main Card */}
          <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/5] sm:aspect-[4/4] lg:aspect-[4/5] bg-gray-100 dark:bg-gray-800">
            <img
              src="https://images.unsplash.com/photo-1707343848552-893e05dba6ac?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDF8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              alt="Santorini, Greece"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-8">
              <h3 className="text-white text-3xl font-bold mb-2">Perjalanan Ke Yunani</h3>
              <p className="text-gray-300 text-sm mb-4">14-29 Juni, oleh Aliya</p>
              <div className="flex gap-2">
                <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center p-1.5"><img src="/window.svg" className="invert" /></div>
                <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center p-1.5"><img src="/file.svg" className="invert" /></div>
                <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center p-1.5"><img src="/globe.svg" className="invert" /></div>
              </div>
              <div className="flex items-center justify-between mt-6 pt-4 border-t border-white/20">
                <p className="text-white text-sm font-medium">24 orang pergi</p>
              </div>
            </div>
          </div>

          {/* Floating Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="absolute top-1/2 right-0 translate-x-1/4 -translate-y-1/4 bg-white dark:bg-gray-800 p-4 rounded-2xl shadow-xl w-64 shadow-black/10 dark:shadow-black/40"
          >
            <div className="flex items-start gap-4">
              <img src="https://images.unsplash.com/photo-1555505019-8c3f1c4aba5f?auto=format&fit=crop&q=80&w=100" alt="Rome icon" className="w-12 h-12 rounded-full object-cover" />
              <div className="flex-1">
                <p className="text-xs text-gray-500 font-medium mb-1">Berlangsung</p>
                <h4 className="text-sm font-bold text-gray-900 dark:text-white mb-2">Menuju Roma</h4>
                <p className="text-xs text-[#2A9DBD] font-bold mb-1">Terisi 40%</p>
                <div className="w-full bg-gray-200 dark:bg-gray-700 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-[#2A9DBD] w-[40%] h-full rounded-full"></div>
                </div>
              </div>
            </div>
          </motion.div>

        </motion.div>

      </div>
    </section>
  );
};
