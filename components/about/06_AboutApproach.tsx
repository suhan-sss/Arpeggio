'use client';

import { motion } from 'framer-motion';

export default function AboutApproach() {

  const fadeIn = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.8, ease: "easeOut" } 
    }
  };

  return (
    // SECTION PADDING
    // Mobile: py-20 (Standard spacing)
    // Desktop: md:py-40 (PRESERVED)
    <section className="relative z-50 w-full bg-white text-[#1a1a1a] py-20 md:py-40">
      
      {/* GRID GAP
         Mobile: gap-12 (Tighter)
         Desktop: md:gap-24 (PRESERVED)
      */}
      <div className="px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24 items-start">
        
        {/* --- LEFT COLUMN --- */}
        <motion.div 
          initial="hidden" 
          whileInView="visible" 
          // FIX 1: Changed amount from 0.9 to 0.3
          // 0.9 is too high for mobile; content often stays hidden if the screen is short.
          viewport={{ once: false, amount: 0.3 }} 
          variants={fadeIn}
        >
          <span className="text-gray-400 text-xl tracking-wide mb-4 block">Our Approach</span>
          
          <h2 
            data-cursor="hover" 
            // FIX 2: Headline Size
            // Mobile: text-4xl (Was 2xl, too small)
            // Desktop: md:text-5xl (PRESERVED)
            className="text-4xl md:text-5xl font-medium tracking-tight leading-none"
          >
            The way we work
          </h2>
        </motion.div>

        {/* --- RIGHT COLUMN --- */}
        <motion.div 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true, amount: 0.3 }} 
          variants={fadeIn}
          className="flex flex-col gap-6 md:gap-8 justify-end"
        >
          {/* Subhead Size
             Mobile: text-2xl (Slightly larger for hierarchy)
             Desktop: md:text-2xl (PRESERVED)
          */}
          <h3 className="text-2xl md:text-2xl font-medium leading-tight">
            Simple steps, remarkable results
          </h3>
          
          <p 
            className="text-gray-500 text-xl md:text-2xl leading-tight font-normal"
            data-cursor="hover"
          >
            Our approach combines strategic thinking with creative excellence. We listen first, understand your goals, and transform ideas into impactful digital experiences.
          </p>
        </motion.div>

      </div>
    </section>
  );
}