"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { Compass, ShieldCheck, Headset, ChevronLeft, ChevronRight, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const slides = [
  { image: "https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&q=85&w=2200", title: "Temukan dunia,\ntemukan dirimu.", subtitle: "Perjalanan istimewa dimulai dari sini. Jelajahi destinasi pilihan bersama TravelGo.", location: "Maldives" },
  { image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&q=85&w=2200", title: "Bali memanggil.\nSaatnya berangkat.", subtitle: "Rasakan hangatnya budaya dan indahnya alam dalam satu perjalanan berkesan.", location: "Bali, Indonesia" },
  { image: "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&q=85&w=2200", title: "Cerita baru\nmenanti di Eropa.", subtitle: "Kota klasik, cita rasa lokal, dan momen yang akan selalu Anda kenang.", location: "Paris, France" },
  { image: "https://images.unsplash.com/photo-1512100356356-de1b84283e18?auto=format&fit=crop&q=85&w=2200", title: "Lepas sejenak.\nJelajahi lebih jauh.", subtitle: "Temukan lanskap luar biasa dan pengalaman yang terasa begitu dekat.", location: "New Zealand" },
];

const advantages = [
  { title: "Destinasi pilihan", desc: "Tempat istimewa untuk cerita perjalanan Anda berikutnya.", icon: <Compass className="w-5 h-5 text-[#218da4]" /> },
  { title: "Harga transparan", desc: "Rencana perjalanan jelas tanpa biaya tersembunyi.", icon: <ShieldCheck className="w-5 h-5 text-[#218da4]" /> },
  { title: "Selalu ditemani", desc: "Tim kami siap membantu sebelum dan selama perjalanan.", icon: <Headset className="w-5 h-5 text-[#218da4]" /> },
];

const categories = [
  { title: "Petualangan alam", image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=500" },
  { title: "Pantai tropis", image: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&q=80&w=500" },
  { title: "Liburan kota", image: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&q=80&w=500" },
];

export const Hero = () => {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);
  const change = useCallback((step: number) => { setDirection(step); setCurrent((n) => (n + step + slides.length) % slides.length); }, []);
  useEffect(() => { const timer = setInterval(() => change(1), 6500); return () => clearInterval(timer); }, [change]);
  const slide = slides[current];

  return <section className="relative w-full">
    <div className="absolute inset-0 z-0 overflow-hidden rounded-b-[2rem] sm:rounded-b-[2.5rem]">
      <AnimatePresence mode="popLayout" initial={false}><motion.div key={current} initial={{ opacity: 0, scale: 1.04 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1 }} className="absolute inset-0">
        <div className="h-full w-full bg-cover bg-center" style={{ backgroundImage: `url('${slide.image}')` }} />
      </motion.div></AnimatePresence>
      <div className="absolute inset-0 bg-gradient-to-r from-[#06283b]/70 via-[#06283b]/30 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#06283b]/65 via-transparent to-black/15" />
    </div>
    <div className="relative z-10 mx-auto flex min-h-[760px] max-w-7xl flex-col px-5 pb-9 pt-36 sm:px-8 md:min-h-[850px] md:pt-44 lg:px-12">
      <div className="mb-auto max-w-3xl">
        <AnimatePresence mode="wait"><motion.div key={current} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: .45 }}>
          <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[.16em] text-white backdrop-blur-md"><i className="h-2 w-2 rounded-full bg-[#b8f1ec]" />{slide.location}</span>
          <h1 className="mb-6 max-w-3xl whitespace-pre-line text-5xl leading-[1.04] text-white drop-shadow-lg sm:text-6xl md:text-7xl lg:text-[5.5rem]">{slide.title}</h1>
          <p className="mb-9 max-w-lg text-base leading-relaxed text-white/85 md:text-lg">{slide.subtitle}</p>
          <div className="flex flex-wrap items-center gap-3">
            <Link href="/paket-wisata" className="inline-flex items-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-semibold text-[#103d57] shadow-lg transition hover:scale-105 hover:bg-[#e9fbf8]">Jelajahi paket <ArrowUpRight className="h-4 w-4" /></Link>
            <Link href="/destinasi" className="rounded-full border border-white/25 bg-white/10 px-7 py-4 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20">Lihat destinasi</Link>
          </div>
        </motion.div></AnimatePresence>
      </div>
      <div className="mb-5 flex items-center justify-between">
        <div className="flex items-center gap-2">{slides.map((item, i) => <button key={item.location} aria-label={`Tampilkan ${item.location}`} onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i); }} className={`h-2.5 rounded-full transition-all ${i === current ? "w-9 bg-white" : "w-2.5 bg-white/50 hover:bg-white/80"}`} />)}</div>
        <div className="flex gap-2"><button aria-label="Slide sebelumnya" onClick={() => change(-1)} className="grid h-11 w-11 place-items-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur hover:bg-white/20"><ChevronLeft className="h-5 w-5" /></button><button aria-label="Slide berikutnya" onClick={() => change(1)} className="grid h-11 w-11 place-items-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur hover:bg-white/20"><ChevronRight className="h-5 w-5" /></button></div>
      </div>
      <div className="grid grid-cols-3 gap-3 self-end pb-2 md:gap-4 md:pb-3">
        {categories.map((item) => <Link href="/destinasi" key={item.title} className="group relative h-28 w-[min(27vw,170px)] overflow-hidden rounded-2xl border border-white/30 shadow-lg sm:h-36 sm:w-44 md:h-40"><img src={item.image} alt="" className="h-full w-full object-cover transition duration-500 group-hover:scale-110" /><div className="absolute inset-0 bg-gradient-to-t from-[#071e2b]/80 via-transparent to-transparent" /><span className="absolute bottom-3 left-3 right-2 text-xs font-semibold text-white sm:text-sm">{item.title}</span><ArrowUpRight className="absolute right-2 top-2 h-5 w-5 text-white" /></Link>)}
      </div>
    </div>
    <div className="relative z-20 mx-auto mt-6 w-full max-w-6xl px-4 sm:mt-8 sm:px-6">
      <div className="rounded-3xl bg-white/95 p-4 shadow-[0_24px_70px_rgba(8,50,72,.18)] backdrop-blur-xl sm:p-6"><div className="grid gap-4 md:grid-cols-3 md:divide-x md:divide-gray-100">
        {advantages.map((item, i) => <div key={item.title} className={`flex items-center gap-4 px-2 ${i ? "md:pl-7" : ""}`}><div className="shrink-0 rounded-2xl bg-[#e9f7f7] p-3.5">{item.icon}</div><div><h3 className="mb-1 text-lg text-gray-900">{item.title}</h3><p className="text-xs leading-relaxed text-gray-500">{item.desc}</p></div></div>)}
      </div></div>
    </div>
  </section>;
};
