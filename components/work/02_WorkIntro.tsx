'use client';

import { motion } from 'framer-motion';

export default function WorkIntro() {
  return (
    // PADDING: Increased top padding (pt-32) to clear potential fixed navbars
    // GAP: Reduced mobile gap (gap-16 -> gap-8)
    <section className="relative w-full px-6 md:px-12 pt-32 pb-12 md:py-28 bg-white text-[#1a1a1a]">
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-32 items-start">
        
        {/* LEFT COLUMN: Title & Subtitle */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {/* Headline */}
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-4 md:mb-6">
            Selected Projects
          </h1>
          
          {/* Subtitle */}
          <p className="text-lg md:text-xl text-gray-400 font-normal">
            We solve business challenges through strategic design
          </p>
        </motion.div>

        {/* RIGHT COLUMN: Description Paragraph */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
        >
          {/* Description */}
          <p className="text-xl md:text-3xl leading-snug font-normal text-gray-400">
            Each project here started with a challenge and ended with measurable success. See how we tackle complex problems with clear solutions.
          </p>
        </motion.div>

      </div>

    </section>
  );
}