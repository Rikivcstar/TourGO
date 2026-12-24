import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { AboutUs } from "@/components/AboutUs";
import { GatewayToAdventure } from "@/components/GatewayToAdventure";
import { EasilyBook } from "@/components/EasilyBook";
import { BentoGrid } from "@/components/BentoGrid";
import { Reviews } from "@/components/Reviews";
import Link from "next/link";
import { ArrowUpRight, Compass, MapPin, Send } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 selection:bg-blue-main/30">
      <Navbar />
      <main>
        <Hero />
        <AboutUs />
        <div className="pt-16"><GatewayToAdventure /></div>
        <EasilyBook />
        <BentoGrid />
        <Reviews />
      </main>

      <footer className="relative mt-24 overflow-hidden bg-[#08283b] text-white">
        <div className="pointer-events-none absolute -right-24 -top-36 h-96 w-96 rounded-full bg-[#21a6b8]/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-48 left-[20%] h-80 w-80 rounded-full bg-[#12718a]/20 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-5 pb-7 pt-14 sm:px-8 sm:pt-20 lg:px-12">
          <div className="mb-14 flex flex-col justify-between gap-8 rounded-[2rem] border border-white/10 bg-white/[.06] p-7 sm:p-10 md:flex-row md:items-center">
            <div className="max-w-xl">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[.2em] text-[#91e5dc]">Perjalanan berikutnya dimulai di sini</p>
              <h2 className="mb-3 text-3xl leading-tight text-white sm:text-4xl">Dunia luas. Banyak cerita menunggu.</h2>
              <p className="text-sm leading-relaxed text-white/65">Temukan paket yang pas dan mulai rencanakan momen tak terlupakan bersama TravelGo.</p>
            </div>
            <Link href="/paket-wisata" className="inline-flex shrink-0 items-center justify-center gap-3 rounded-full bg-[#b8f1ec] px-6 py-4 text-sm font-semibold text-[#103d57] transition hover:scale-[1.03] hover:bg-white">Cari perjalanan <ArrowUpRight className="h-4 w-4" /></Link>
          </div>

          <div className="grid gap-10 border-b border-white/10 pb-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_.8fr_.8fr]">
            <div className="max-w-sm">
              <Link href="/" className="mb-5 inline-flex items-center gap-3"><span className="grid h-11 w-11 place-items-center rounded-full bg-[#b8f1ec] text-[#103d57]"><Compass className="h-5 w-5" /></span><span className="text-2xl font-bold text-white">TravelGo</span></Link>
              <p className="text-sm leading-7 text-white/60">Teman perjalanan untuk menjelajahi tempat baru, mengenal budaya, dan mengumpulkan cerita berharga.</p>
            </div>
            <div>
              <h3 className="mb-5 text-lg text-white">Jelajahi</h3>
              <ul className="space-y-3 text-sm text-white/65">
                <li><Link className="transition hover:text-[#91e5dc]" href="/paket-wisata">Paket wisata</Link></li>
                <li><Link className="transition hover:text-[#91e5dc]" href="/destinasi">Semua destinasi</Link></li>
                <li><Link className="transition hover:text-[#91e5dc]" href="/#about">Tentang TravelGo</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="mb-5 text-lg text-white">Mulai merencanakan</h3>
              <p className="mb-5 text-sm leading-6 text-white/60">Pilih destinasi yang memanggil Anda dan lihat perjalanan yang tersedia.</p>
              <Link href="/destinasi" className="inline-flex items-center gap-2 text-sm font-semibold text-[#91e5dc] hover:text-white">Temukan inspirasi <Send className="h-4 w-4" /></Link>
              <p className="mt-5 flex items-center gap-2 text-xs text-white/45"><MapPin className="h-3.5 w-3.5" /> Indonesia · Siap menemani ke mana saja</p>
            </div>
          </div>

          <div className="flex flex-col gap-3 pt-6 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
            <p>© {new Date().getFullYear()} TravelGo. Semua perjalanan punya cerita.</p>
            <Link href="/" className="inline-flex items-center gap-1 transition hover:text-white">Kembali ke atas <ArrowUpRight className="h-3.5 w-3.5" /></Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
