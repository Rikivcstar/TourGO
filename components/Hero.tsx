"use client";

import Link from "next/link";
import { Compass, ShieldCheck, Headset } from "lucide-react";

export const Hero = () => {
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

  return (
    <section className="relative pt-32 pb-0 overflow-visible bg-gradient-to-b from-[#2A9DBD] to-[#CBE9F4] min-h-[85vh] flex flex-col justify-start">
      {/* Background Image of woman sitting / globe */}
      <div className="absolute inset-x-0 bottom-0 top-0 w-full h-full z-0 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="w-full h-full bg-center bg-no-repeat bg-cover" style={{ backgroundImage: "url('/image/banner.jpg')" }}></div>
        </div>
        {/* Optional overlay to ensure text readability if image is too bright */}
        <div className="absolute inset-0 bg-black/10 z-10 pointer-events-none"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 w-full flex-1 flex flex-col pt-12 md:pt-20">
        <div className="text-center max-w-4xl mx-auto mb-auto drop-shadow-[0_4px_8px_rgba(0,0,0,0.5)]">
          <h1 className="text-[3.5rem] md:text-[5.5rem] font-bold tracking-tight text-white leading-[1.1] z-20 relative">
            <span className="relative inline-block">
              Temukan
              {/* Hand-drawn ellipse SVG */}
              <svg className="absolute -inset-x-6 -inset-y-3 w-[calc(100%+3rem)] h-[calc(100%+1.5rem)] text-gray-900 pointer-events-none" viewBox="0 0 300 100" preserveAspectRatio="none">
                <path d="M150,5 C250,5 295,30 290,60 C280,95 200,95 100,95 C10,95 5,60 15,30 C30,5 120,5 150,5 Z" fill="none" stroke="currentColor" strokeWidth="2.5" />
              </svg>
            </span>
            {" "}Ragam <br /> Petualangan Barumu
          </h1>
        </div>

        {/* Floating Advantages Section */}
        <div className="relative z-30 mt-auto translate-y-1/2">
          <div className="bg-white rounded-3xl shadow-xl p-6 lg:p-8 relative z-20">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:divide-x md:divide-gray-100">
              {advantages.map((item, idx) => (
                <div key={idx} className={`flex flex-col items-start ${idx !== 0 ? 'md:pl-8' : ''}`}>
                  <div className="p-3 bg-blue-50 rounded-2xl mb-4">
                    {item.icon}
                  </div>
                  <h3 className="text-xl font-extrabold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-500 font-medium text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
            
            <div className="mt-8 flex justify-center pb-2">
              <Link href="/destinasi" className="bg-[#F6D000] hover:bg-[#E5C100] text-gray-900 px-8 py-3.5 rounded-full font-bold shadow-sm transition-transform hover:scale-105 active:scale-95 inline-block">
                Jelajahi Sekarang
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
