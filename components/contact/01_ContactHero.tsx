'use client';

import { motion } from 'framer-motion';

export default function ContactHero() {
  return (
    // PADDING: Reduced mobile top padding (pt-40 -> pt-32) for better balance
    // Desktop: md:pt-48 (PRESERVED)
    <section className="w-full bg-white text-[#1a1a1a] pt-32 pb-16 md:pt-72 md:pb-32 px-6 md:px-12 flex flex-col items-center justify-center text-center">
      
      {/* Title Animation */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        {/* FONT SIZE: text-5xl is safer than 6xl on small phones */}
        <h1 className="text-5xl md:text-8xl font-bold tracking-tight mb-6">
          Contact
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
          Questions, ideas, or just saying hi
        </p>
      </motion.div>

    </section>
  );
}