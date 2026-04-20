"use client";

import { use } from "react";
import { Navbar } from "@/components/Navbar";
import { motion } from "framer-motion";
import { Star, MapPin, Clock, ShieldCheck, CreditCard } from "lucide-react";
import { getways } from "@/components/GatewayToAdventure";
import Link from "next/link";
import { notFound } from "next/navigation";

export default function PackageDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const packageId = resolvedParams.id;
  const packageData = getways.find((p) => p.id === parseInt(packageId));

  if (!packageData) {
    return notFound();
  }

  const formattedPrice = new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0
  }).format(packageData.price);

  // Mock Itinerary Data based on selected package
  const itinerary = Array.from({ length: parseInt(packageData.days || "3") }).map((_, i) => ({
    day: i + 1,
    title: i === 0 ? "Kedatangan & Check-in" : i === parseInt(packageData.days) - 1 ? "Check-out & Kepulangan" : `Eksplorasi Hari ${i + 1}`,
    description: "Kegiatan berjalan sesuai jadwal. Wisatawan akan didampingi oleh pemandu profesional kami untuk mengunjungi berbagai situs atau menjalani waktu bebas."
  }));

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 selection:bg-blue-main/30 pb-24">
      <div className="bg-[#2A9DBD] sticky top-0 z-50 shadow-md">
        <Navbar />
      </div>

      <div className="relative w-full h-[50vh] min-h-[400px]">
        <div 
          className="absolute inset-0 bg-cover bg-center" 
          style={{ backgroundImage: `url('${packageData.image}')` }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-black/80"></div>
        <div className="absolute bottom-0 left-0 right-0 p-8 max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="inline-block px-3 py-1 bg-[#F6D000] text-gray-900 rounded-full text-xs font-bold uppercase tracking-widest mb-4">
              Premium Package
            </div>
            <h1 className="text-4xl md:text-6xl font-black text-white mb-2">
              {packageData.title}
            </h1>
            <p className="text-lg text-gray-200 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-[#2A9DBD]" /> {packageData.location}
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          <div className="lg:col-span-2 space-y-12">
            <section>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">Tentang Perjalanan Ini</h2>
              <div className="flex gap-6 mb-6">
                <div className="flex items-center gap-2 bg-white dark:bg-gray-800 px-4 py-3 rounded-xl shadow-sm">
                  <Star className="text-yellow-400 w-6 h-6 fill-current" />
                  <div>
                    <p className="text-xs text-gray-500">Rating</p>
                    <p className="font-bold text-gray-900 dark:text-white">{packageData.rating} ({packageData.reviews})</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 bg-white dark:bg-gray-800 px-4 py-3 rounded-xl shadow-sm">
                  <Clock className="text-blue-500 w-6 h-6" />
                  <div>
                    <p className="text-xs text-gray-500">Durasi</p>
                    <p className="font-bold text-gray-900 dark:text-white">{packageData.days}</p>
                  </div>
                </div>
              </div>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-lg">
                Nikmati pengalaman tak terlupakan di {packageData.location} selama {packageData.days}. Paket ini dirancang khusus untuk memberikan keseimbangan antara petualangan, relaksasi, dan wawasan budaya. Anda akan menginap di akomodasi kualitas atas dan dilayani oleh pemandu berlisensi kami.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">Fasilitas Termasuk</h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {["Akomodasi Hotel Bintang 4/5", "Transportasi Selama Tur", "Tiket Masuk Wisata", "Sarapan & Makan Malam", "Pemandu Tersertifikasi", "Asuransi Perjalanan"].map((f, i) => (
                  <li key={i} className="flex items-center gap-3 text-gray-700 dark:text-gray-300">
                    <ShieldCheck className="w-5 h-5 text-green-500" />
                    {f}
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">Rencana Perjalanan (Itinerary)</h2>
              <div className="space-y-6">
                {itinerary.map((item) => (
                  <div key={item.day} className="flex gap-6">
                    <div className="flex flex-col items-center">
                      <div className="w-12 h-12 rounded-full bg-[#2A9DBD]/10 flex items-center justify-center font-bold text-[#2A9DBD]">
                        D{item.day}
                      </div>
                      {item.day !== itinerary.length && <div className="w-0.5 h-full bg-gray-200 dark:bg-gray-700 my-2"></div>}
                    </div>
                    <div className="pb-8">
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{item.title}</h3>
                      <p className="text-gray-600 dark:text-gray-400">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-xl p-8 sticky top-32">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Ringkasan Harga</h3>
              <p className="text-[#2A9DBD] text-4xl font-black mb-6">{formattedPrice} <span className="text-sm text-gray-500 font-medium whitespace-nowrap">/ orang</span></p>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-400">
                  <CreditCard className="w-5 h-5 text-[#F6D000]" />
                  Mendukung Pembayaran Xendit (VA, E-Wallet, CC)
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-400">
                  <ShieldCheck className="w-5 h-5 text-green-500" />
                  Transaksi Aman & Terenkripsi
                </div>
              </div>

              <Link 
                href={`/checkout?packageId=${packageData.id}`}
                className="w-full block text-center bg-[#F6D000] hover:bg-[#E5C100] text-gray-900 font-bold py-4 rounded-xl shadow-md transition-transform hover:scale-[1.02]"
              >
                Pesan Sekarang
              </Link>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
