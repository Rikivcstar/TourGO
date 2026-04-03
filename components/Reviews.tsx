"use client";

import { motion } from "framer-motion";

const reviews = [
  {
    id: 1,
    name: "Alex Jack",
    role: "Senior Retail Specialist",
    text: "This travel agency exceeded all my expectations! From start to finish, every detail was perfect!",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200",
    bg: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&q=80&w=800",
    style: "bg-gray-900 text-white row-span-2 col-span-1",
  },
  {
    id: 2,
    name: "Henry Jack",
    role: "Senior Brand Specialist",
    text: "Wow! What a great experience.",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=200",
    bg: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&q=80&w=400",
    style: "bg-white dark:bg-gray-800 text-gray-900 dark:text-white col-span-1",
  },
  {
    id: 3,
    name: "Henry Jack",
    role: "Senior Brand Specialist",
    text: "Unbelievable!",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=200",
    bg: "https://images.unsplash.com/photo-1500835556837-99ac94a94552?auto=format&fit=crop&q=80&w=400",
    style: "bg-white dark:bg-gray-800 text-gray-900 dark:text-white col-span-1",
  }
];

export const Reviews = () => {
  return (
    <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-gray-50/50 dark:bg-gray-900/10">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900 dark:text-white mb-4">
          Perjalanan yang Dirancang Ahli
        </h2>
        <p className="text-gray-600 dark:text-gray-400 text-sm max-w-xl mx-auto">
          Apapun tujuan Anda: petualangan ekstrem, relaksasi, maupun perkenalan budaya, tim spesialis kami siap menyusun rencana liburan sempurna Anda.
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-6 justify-center max-w-5xl mx-auto">
        {/* Person 1 image - Small Square */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative rounded-3xl overflow-hidden md:w-1/4 aspect-square md:aspect-auto md:h-64 mt-auto shadow-lg group"
        >
          <img src="https://images.unsplash.com/photo-1542044896530-05d85be9b11a?auto=format&fit=crop&q=80&w=400" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-4">
            <h4 className="text-white font-bold">Alex Jack</h4>
            <p className="text-gray-300 text-xs">Spesialis Ritel Senior</p>
          </div>
        </motion.div>

        {/* Person 2 image Large Square */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="relative rounded-3xl overflow-hidden md:w-1/3 aspect-[4/5] object-cover shadow-lg group"
        >
          <img src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=600" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-6">
            <h4 className="text-white font-bold text-lg">Henry Jack</h4>
            <p className="text-gray-300 text-xs">Spesialis Merek Senior</p>
          </div>
        </motion.div>

        {/* Review Quote Block */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-xl md:w-1/3 flex flex-col justify-center relative"
        >
          <div className="text-6xl text-gray-200 dark:text-gray-700 absolute top-4 left-6 leading-none">"</div>
          <p className="text-gray-900 dark:text-white font-medium text-lg leading-relaxed relative z-10 mt-6">
            "Agen perjalanan ini melebihi semua ekspektasi saya! Dari awal hingga akhir, setiap detailnya sempurna!"
          </p>
        </motion.div>

        {/* Person 3 image Small square top aligned */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="relative rounded-3xl overflow-hidden md:w-1/4 aspect-square md:aspect-auto md:h-48 mb-auto shadow-lg group hidden md:block"
        >
          <img src="https://images.unsplash.com/photo-1540206351-d6465b3ac5c1?auto=format&fit=crop&q=80&w=400" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-4">
            <h4 className="text-white font-bold">Henry Jack</h4>
            <p className="text-gray-300 text-xs">Spesialis Merek Senior</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
