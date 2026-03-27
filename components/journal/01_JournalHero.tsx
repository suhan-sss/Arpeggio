'use client';

import { motion } from 'framer-motion';

export default function JournalHero() {
  return (
    // HEIGHT: Reduced mobile height h-[60vh] -> md:h-[75vh]
    // PADDING: Reduced mobile pt-32 (from 40)
    <section className="w-full h-[60vh] md:h-[75vh] bg-white text-[#1a1a1a] pt-32 pb-12 md:pt-40 md:pb-20 px-6 md:px-12 flex flex-col items-center justify-end text-center">
      
      {/* Title Animation */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        {/* FONT SIZE: Reduced mobile text-7xl -> text-6xl */}
        <h1 className="text-6xl md:text-9xl font-bold tracking-tight mb-4 md:mb-6">
          Journal
        </h1>
      </motion.div>

      {/* Subtitle Animation */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
      >
        <p className="text-lg md:text-2xl text-gray-500 font-normal">
          Insights and perspectives from the team
        </p>
      </motion.div>

    </section>
  );
}