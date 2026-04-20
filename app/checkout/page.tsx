"use client";

import { useState, Suspense } from "react";
import { Navbar } from "@/components/Navbar";
import { useSearchParams } from "next/navigation";
import { Calendar, Users, CreditCard, ShieldCheck, AlertTriangle, Clock, MapPin, ChevronRight, Lock } from "lucide-react";
import { getways } from "@/components/GatewayToAdventure";
import { MOCK_DESTINATIONS } from "@/hooks/useDestinations";
import { motion } from "framer-motion";
import Script from "next/script";

declare global {
  interface Window {
    snap: {
      pay: (token: string, options: {
        onSuccess?: (result: Record<string, unknown>) => void;
        onPending?: (result: Record<string, unknown>) => void;
        onError?: (result: Record<string, unknown>) => void;
        onClose?: () => void;
      }) => void;
    };
  }
}

function CheckoutForm() {
  const searchParams = useSearchParams();
  
  const packageId = searchParams.get("packageId");
  const destinasiId = searchParams.get("destinasiId");
  
  let packageData = { id: 1, title: "", price: 0, image: "", location: "", days: "" };

  if (destinasiId) {
    const dest = MOCK_DESTINATIONS.find(d => d.id === destinasiId) || MOCK_DESTINATIONS[0];
    packageData = {
      id: parseInt(dest.id) * 1000, // Make ID distinct
      title: `Eksplorasi ${dest.location}`,
      price: dest.price,
      image: dest.imageUrl,
      location: dest.location,
      days: dest.duration
    };
  } else {
    packageData = getways.find((p) => p.id === parseInt(packageId || "1")) || getways[0];
  }
  
  const [formData, setFormData] = useState({
    checkin: searchParams.get("checkin") || "",
    checkout: searchParams.get("checkout") || "",
    guests: searchParams.get("guests") || "1",
    name: "",
    phone: "",
    notes: "",
  });

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const clientKey = process.env.NEXT_PUBLIC_MIDTRANS_CLIENT_KEY || "";
  const isProduction = process.env.MIDTRANS_IS_PRODUCTION === "true";
  const snapScriptUrl = isProduction
    ? "https://app.midtrans.com/snap/snap.js"
    : "https://app.sandbox.midtrans.com/snap/snap.js";

  const pricePerGuest = packageData.price;
  const numGuests = parseInt(formData.guests) || 1;
  const totalPrice = pricePerGuest * numGuests;

  const fmt = (n: number) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(n);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errorMsg) setErrorMsg("");
  };

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");

    try {
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          packageId: packageData.id.toString(),
          packageName: packageData.title,
          customerName: formData.name,
          customerPhone: formData.phone,
          guests: numGuests,
          checkInDate: formData.checkin,
          checkOutDate: formData.checkout,
          totalPrice: totalPrice,
          notes: formData.notes,
        }),
      });

      const data = await response.json();
      
      if (!response.ok) {
        setErrorMsg(data.detail || "Gagal memproses pembayaran.");
        setLoading(false);
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      if (data.demo) {
        window.location.href = data.redirectUrl;
        return;
      }

      if (data.token && window.snap) {
        window.snap.pay(data.token, {
          onSuccess: () => { window.location.href = `/payment-success?bookingId=${data.bookingId}`; },
          onPending: () => { window.location.href = `/payment-success?bookingId=${data.bookingId}&status=pending`; },
          onError: () => { setErrorMsg("Pembayaran gagal. Silakan coba lagi."); setLoading(false); },
          onClose: () => { setLoading(false); }
        });
      } else if (data.redirectUrl) {
        window.location.href = data.redirectUrl;
      } else {
        setErrorMsg("Tidak ada respons pembayaran dari server.");
        setLoading(false);
      }
    } catch {
      setErrorMsg("Terjadi kesalahan jaringan.");
      setLoading(false);
    }
  };

  const inputClass = "w-full bg-white dark:bg-gray-900/50 border border-gray-200 dark:border-gray-700/50 rounded-2xl px-5 py-4 outline-none focus:ring-2 focus:ring-[#2A9DBD]/40 focus:border-[#2A9DBD] transition-all font-medium text-gray-900 dark:text-white placeholder:text-gray-400";
  const labelClass = "block text-sm font-semibold text-gray-600 dark:text-gray-400 mb-2 tracking-wide";

  return (
    <>
      <Script src={snapScriptUrl} data-client-key={clientKey} strategy="afterInteractive" />

      {/* Hero Header */}
      <div className="relative bg-gradient-to-br from-[#0A142F] via-[#112240] to-[#1a3a5c] pt-28 pb-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-[#2A9DBD] rounded-full blur-[120px]"></div>
          <div className="absolute bottom-0 right-20 w-96 h-96 bg-[#F6D000] rounded-full blur-[150px]"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <div className="flex items-center gap-2 text-[#2A9DBD] text-sm font-medium mb-4">
              <span>Paket Wisata</span>
              <ChevronRight className="w-4 h-4" />
              <span>Detail</span>
              <ChevronRight className="w-4 h-4" />
              <span className="text-[#F6D000]">Checkout</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-black text-white mb-3 tracking-tight">
              Checkout
            </h1>
            <p className="text-gray-400 text-lg max-w-lg">
              Lengkapi data pemesanan Anda dan lanjutkan ke pembayaran.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 pb-24 relative z-10">
        {errorMsg && (
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-8 bg-red-500/10 backdrop-blur-sm border border-red-500/20 rounded-2xl p-5 flex items-start gap-4">
            <AlertTriangle className="w-6 h-6 text-red-400 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-red-400 mb-1">Pembayaran Gagal</p>
              <p className="text-red-300 text-sm">{errorMsg}</p>
            </div>
          </motion.div>
        )}

        <form onSubmit={handleCheckout}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left Column */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="lg:col-span-7 space-y-6"
            >
              {/* Package Summary Card */}
              <div className="bg-white dark:bg-gray-800/80 backdrop-blur-sm rounded-3xl shadow-xl shadow-gray-200/30 dark:shadow-none border border-gray-100 dark:border-gray-700/30 p-6 flex gap-5 items-center">
                <img src={packageData.image} alt={packageData.title} className="w-24 h-24 rounded-2xl object-cover shrink-0 shadow-md" />
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-[#2A9DBD] font-bold uppercase tracking-widest mb-1">Paket Terpilih</p>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white truncate">{packageData.title}</h3>
                  <div className="flex items-center gap-4 mt-2 text-sm text-gray-500 dark:text-gray-400">
                    <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" />{packageData.location}</span>
                    <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{packageData.days}</span>
                  </div>
                </div>
              </div>

              {/* Form */}
              <div className="bg-white dark:bg-gray-800/80 backdrop-blur-sm rounded-3xl shadow-xl shadow-gray-200/30 dark:shadow-none border border-gray-100 dark:border-gray-700/30 p-8">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-8 flex items-center gap-3">
                  <div className="w-8 h-8 bg-[#2A9DBD]/10 rounded-lg flex items-center justify-center">
                    <Calendar className="w-4 h-4 text-[#2A9DBD]" />
                  </div>
                  Detail Perjalanan
                </h2>

                <div className="space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className={labelClass}>Tanggal Berangkat *</label>
                      <input type="date" name="checkin" required value={formData.checkin} onChange={handleChange} className={inputClass} />
                    </div>
                    <div>
                      <label className={labelClass}>Tanggal Pulang</label>
                      <input type="date" name="checkout" value={formData.checkout} onChange={handleChange} className={inputClass} />
                    </div>
                  </div>

                  <div>
                    <label className={labelClass}>Jumlah Peserta *</label>
                    <select name="guests" required value={formData.guests} onChange={handleChange} className={inputClass + " cursor-pointer"}>
                      {[1,2,3,4,5,6,7,8,9,10].map(n => (
                        <option key={n} value={n}>{n} Orang{n >= 5 ? " (Rombongan)" : ""}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              <div className="bg-white dark:bg-gray-800/80 backdrop-blur-sm rounded-3xl shadow-xl shadow-gray-200/30 dark:shadow-none border border-gray-100 dark:border-gray-700/30 p-8">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-8 flex items-center gap-3">
                  <div className="w-8 h-8 bg-[#F6D000]/10 rounded-lg flex items-center justify-center">
                    <Users className="w-4 h-4 text-[#F6D000]" />
                  </div>
                  Data Pemesan
                </h2>

                <div className="space-y-5">
                  <div>
                    <label className={labelClass}>Nama Lengkap *</label>
                    <input type="text" name="name" required value={formData.name} onChange={handleChange} placeholder="Masukkan nama lengkap" className={inputClass} />
                  </div>
                  <div>
                    <label className={labelClass}>Nomor WhatsApp *</label>
                    <input type="tel" name="phone" required value={formData.phone} onChange={handleChange} placeholder="Contoh: 081234567890" className={inputClass} />
                  </div>
                  <div>
                    <label className={labelClass}>Catatan Khusus</label>
                    <textarea name="notes" value={formData.notes} onChange={handleChange} rows={3} placeholder="Alergi makanan, kebutuhan khusus, dll..." className={inputClass + " resize-none"}></textarea>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Column - Sticky Sidebar */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="lg:col-span-5"
            >
              <div className="sticky top-28 space-y-6">
                {/* Price Card */}
                <div className="bg-gradient-to-br from-[#0A142F] to-[#1a3a5c] text-white rounded-3xl shadow-2xl p-8 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-40 h-40 bg-[#2A9DBD]/20 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl"></div>
                  <div className="absolute bottom-0 left-0 w-32 h-32 bg-[#F6D000]/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-2xl"></div>

                  <h2 className="text-lg font-bold mb-6 relative z-10">Rincian Harga</h2>

                  <div className="space-y-4 relative z-10">
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-gray-300">Harga per orang</span>
                      <span className="font-semibold">{fmt(pricePerGuest)}</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-gray-300">Jumlah peserta</span>
                      <span className="font-semibold">× {numGuests}</span>
                    </div>

                    <div className="h-px bg-white/10 my-4"></div>

                    <div className="flex justify-between items-center">
                      <span className="text-gray-300 font-medium">Total Pembayaran</span>
                      <span className="text-3xl font-black text-[#F6D000]">{fmt(totalPrice)}</span>
                    </div>
                  </div>
                </div>

                {/* Pay Button */}
                <button type="submit" disabled={loading} className="w-full bg-[#F6D000] hover:bg-[#E5C100] text-gray-900 rounded-2xl font-bold py-5 px-8 flex items-center justify-center gap-3 transition-all shadow-lg shadow-[#F6D000]/20 hover:shadow-xl hover:shadow-[#F6D000]/30 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed text-lg">
                  {loading ? (
                    <>
                      <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path></svg>
                      Memproses...
                    </>
                  ) : (
                    <>
                      Bayar Sekarang
                      <CreditCard className="w-5 h-5" />
                    </>
                  )}
                </button>

                {/* Trust Badges */}
                <div className="bg-white dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl border border-gray-100 dark:border-gray-700/30 p-5 space-y-3">
                  <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-400">
                    <Lock className="w-4 h-4 text-green-500 shrink-0" />
                    <span>Transaksi terenkripsi SSL 256-bit</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-400">
                    <ShieldCheck className="w-4 h-4 text-green-500 shrink-0" />
                    <span>Diproses aman oleh <strong>Midtrans</strong></span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-400">
                    <CreditCard className="w-4 h-4 text-[#2A9DBD] shrink-0" />
                    <span>VA, GoPay, QRIS, Kartu Kredit & Gerai</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </form>
      </div>
    </>
  );
}

export default function CheckoutPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="sticky top-0 z-50">
        <Navbar />
      </div>
      <Suspense fallback={<div className="py-32 text-center text-gray-500 font-bold text-2xl">Memuat form...</div>}>
         <CheckoutForm />
      </Suspense>
    </div>
  );
}
