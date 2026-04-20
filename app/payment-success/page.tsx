"use client";

import { Suspense } from "react";
import { Navbar } from "@/components/Navbar";
import { CheckCircle, Home, Map } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

function PaymentSuccessContent() {
  const searchParams = useSearchParams();
  const bookingId = searchParams.get("bookingId");

  return (
    <div className="py-32 max-w-3xl mx-auto px-4 text-center mt-12">
      <div className="w-24 h-24 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-8">
        <CheckCircle className="w-12 h-12 text-green-500" />
      </div>
      <h1 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white mb-6">
        Pembayaran Berhasil! 🎉
      </h1>
      <p className="text-xl text-gray-600 dark:text-gray-400 mb-8 border-b border-gray-200 dark:border-gray-800 pb-8">
        Terima kasih telah mempercayakan liburan Anda pada TravelGo. Pesanan Anda (ID: <span className="font-mono bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded text-sm">{bookingId || "N/A"}</span>) sedang kami proses.
      </p>
      
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 mb-10 text-left relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-5">
           <Map className="w-40 h-40" />
        </div>
        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 relative z-10">Langkah Selanjutnya</h3>
        <ul className="space-y-4 relative z-10">
          <li className="flex items-start gap-3">
            <div className="w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-xs font-bold mt-0.5 shrink-0">1</div>
            <p className="text-gray-700 dark:text-gray-300">Tim kami akan mengirimkan e-ticket lengkap dan panduan travel ke email & WhatsApp Anda secara otomatis dalam 5-10 menit.</p>
          </li>
          <li className="flex items-start gap-3">
            <div className="w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-xs font-bold mt-0.5 shrink-0">2</div>
            <p className="text-gray-700 dark:text-gray-300">Harap baca Syarat dan Ketentuan pembatalan di dokumen terlampir.</p>
          </li>
        </ul>
      </div>

      <Link
        href="/"
        className="inline-flex items-center gap-2 bg-[#2A9DBD] hover:bg-[#217c96] text-white font-bold py-4 px-8 rounded-full transition-transform hover:scale-105 shadow-md"
      >
        <Home className="w-5 h-5" /> Kembali Ke Beranda
      </Link>
    </div>
  );
}

export default function PaymentSuccessPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 selection:bg-blue-main/30">
      <Navbar />
      <Suspense fallback={<div className="py-32 text-center">Memuat...</div>}>
         <PaymentSuccessContent />
      </Suspense>
    </div>
  );
}
