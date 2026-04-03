import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { AboutUs } from "@/components/AboutUs";
import { GatewayToAdventure } from "@/components/GatewayToAdventure";
import { EasilyBook } from "@/components/EasilyBook";
import { BentoGrid } from "@/components/BentoGrid";
import { Reviews } from "@/components/Reviews";

export default function Home() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 selection:bg-blue-main/30">
      <Navbar />
      <main>
        <Hero />
        <AboutUs />
        <div className="pt-16">
          <GatewayToAdventure />
        </div>
        <EasilyBook />
        <BentoGrid />
        <Reviews />
      </main>
      
      {/* Footer minimal placeholder */}
      <footer className="bg-[#0A142F] py-16 border-t border-gray-800 mt-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-gray-500">
          <h2 className="text-6xl font-bold text-[#1a2542] mb-4">TravelGO<span className="text-blue-500">🌍</span></h2>
          <p>© {new Date().getFullYear()} TravelGo. Dibangun berdasarkan prinsip desain modern.</p>
        </div>
      </footer>
    </div>
  );
}
