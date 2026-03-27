'use client';

import { motion } from 'framer-motion';

export default function ContactFAQHeader() {
  return (
    // HEIGHT: 
    // Mobile: min-h-[60vh] (Let users see content below)
    // Desktop: md:h-[100vh] (PRESERVED - Full screen impact)
    <section className="w-full min-h-[60vh] md:h-[100vh] bg-white px-6 md:px-12 flex flex-col items-center text-center justify-center text-[#1a1a1a]">
      
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="max-w-4xl"
      >
        {/* FONT SIZE: 
           Mobile: text-4xl (Fits the long sentence better)
           Desktop: md:text-7xl (PRESERVED)
        */}
        <h2 className="text-4xl md:text-7xl font-bold tracking-tight leading-tight">
          Popular questions <br className="hidden md:block" />
          answered before you reach
          out
        </h2>
      </motion.div>

    </section>
  );
}