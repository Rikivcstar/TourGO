"use client";

import { useState, Suspense, useEffect } from "react";
import { Navbar } from "@/components/Navbar";
import { useSearchParams } from "next/navigation";
import { MapPin, Calendar, Users, Send } from "lucide-react";

function CheckoutForm() {
  const searchParams = useSearchParams();
  
  // Initialize form data with query params or defaults
  const [formData, setFormData] = useState({
    location: searchParams.get("location") || "-",
    tab: searchParams.get("tab") || "Destinasi",
    checkin: searchParams.get("checkin") || "",
    checkout: searchParams.get("checkout") || "",
    guests: searchParams.get("guests") || "1",
    name: "",
    phone: "",
    notes: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();

    const phoneNumber = "6281234567890"; // Ganti dengan nomor WhatsApp Admin

    const message = `Halo Admin TravelGo, saya tertarik untuk memesan:\n\n*Kategori*: ${formData.tab}\n*Destinasi*: ${formData.location}\n*Tgl Pergi*: ${formData.checkin || "-"}\n*Tgl Pulang*: ${formData.checkout || "-"}\n*Jumlah Tamu*: ${formData.guests}\n\n*Data Pemesan*:\n- Nama: ${formData.name}\n- Telepon: ${formData.phone}\n- Catatan: ${formData.notes || "-"}\n\nMohon info lebih lanjut terkait ketersediaan dan harga. Terima kasih!`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

    window.open(whatsappUrl, "_blank");
  };

  return (
    <div className="py-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900 dark:text-white mb-4">
          Selesaikan Pesanan Anda
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Silakan isi detail pemesan beserta tanggal liburan Anda. Hubungi kami melalui WhatsApp untuk menyelesaikan pembayaran.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Form Inputs */}
        <div className="lg:col-span-7">
          <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-xl shadow-gray-200/50 dark:shadow-none p-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 border-b border-gray-100 dark:border-gray-700 pb-4">
              Informasi Pemesanan & Kontak
            </h2>
            <form onSubmit={handleCheckout} className="space-y-6">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">
                    Tanggal Keberangkatan *
                  </label>
                  <input
                    type="date"
                    name="checkin"
                    required
                    value={formData.checkin}
                    onChange={handleChange}
                    className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 transition-all font-medium text-gray-900 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">
                    Tanggal Kepulangan
                  </label>
                  <input
                    type="date"
                    name="checkout"
                    value={formData.checkout}
                    onChange={handleChange}
                    className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 transition-all font-medium text-gray-900 dark:text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">
                  Jumlah Orang *
                </label>
                <select
                  name="guests"
                  required
                  value={formData.guests}
                  onChange={handleChange}
                  className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 transition-all font-medium text-gray-900 dark:text-white cursor-pointer"
                >
                  <option value="1">1 Orang</option>
                  <option value="2">2 Orang</option>
                  <option value="3">3 Orang</option>
                  <option value="4">4 Orang</option>
                  <option value="5">5+ Orang / Rombongan</option>
                </select>
              </div>

              <div className="border-t border-gray-100 dark:border-gray-700 pt-6 my-6"></div>

              <div>
                <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">
                  Nama Lengkap *
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Mis. Riki Reza"
                  className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 transition-all font-medium text-gray-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">
                  Nomor WhatsApp *
                </label>
                <input
                  type="tel"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Mis. 081234567890"
                  className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 transition-all font-medium text-gray-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">
                  Catatan Tambahan
                </label>
                <textarea
                  name="notes"
                  value={formData.notes}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Kebutuhan khusus, alergi, atau permintaan lainnya..."
                  className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 transition-all font-medium text-gray-900 dark:text-white resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-[#F6D000] hover:bg-[#E5C100] text-gray-900 rounded-xl font-bold py-4 px-8 mt-6 flex items-center justify-center gap-2 transition-all shadow-sm hover:scale-[1.02] active:scale-[0.98]"
              >
                Pesan Lewat WhatsApp
                <Send className="w-5 h-5 ml-2" />
              </button>
            </form>
          </div>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-5">
          <div className="relative bg-[#2A9DBD] text-white rounded-3xl shadow-xl p-8 sticky top-32 overflow-hidden overflow-hidden">
            <h2 className="text-2xl font-bold mb-6 border-b border-white/20 pb-4 relative z-10">
              Ringkasan Pesanan
            </h2>
            
            <div className="space-y-6 relative z-10">
              <div className="flex gap-4 items-start">
                <div className="mt-1 p-2 bg-white/20 rounded-lg shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-white/60 text-sm font-medium">Destinasi</p>
                  <p className="font-bold text-lg">{formData.location}</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="mt-1 p-2 bg-white/20 rounded-lg shrink-0">
                  <Calendar className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-white/60 text-sm font-medium">Tgl Pergi - Pulang</p>
                  <p className="font-bold text-lg">
                    {formData.checkin || "-"} 
                    <span className="font-normal text-sm mx-1">s/d</span> 
                    {formData.checkout || "-"}
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="mt-1 p-2 bg-white/20 rounded-lg shrink-0">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-white/60 text-sm font-medium">Jumlah Tamu</p>
                  <p className="font-bold text-lg">{formData.guests} Orang</p>
                </div>
              </div>
            </div>

            <div className="relative z-10 mt-8 pt-6 border-t border-white/20">
              <p className="text-sm text-white/80 font-medium mb-2">Total Harga Estimasi</p>
              <p className="text-3xl font-black text-[#F6D000]">
                Menyesuaikan
              </p>
              <p className="text-xs text-white/80 mt-2 leading-relaxed">
                *Harga akan dikonfirmasi secara transparan oleh agen kami berdasarkan form dan pilihan tanggal Anda.
              </p>
            </div>
            
            {/* Background design */}
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl pointer-events-none"></div>
            <div className="absolute -top-10 -left-10 w-32 h-32 bg-yellow-400/20 rounded-full blur-2xl pointer-events-none"></div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 selection:bg-[#2A9DBD]/30 relative">
      <Navbar />
      <Suspense fallback={<div className="py-32 text-center text-gray-500 font-bold text-2xl">Memuat form...</div>}>
         <CheckoutForm />
      </Suspense>
    </div>
  );
}
