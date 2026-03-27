'use client';

import { motion } from 'framer-motion';

export default function AboutServicesCTA() {

  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.8, ease: "easeOut" } 
    }
  };

  return (
    // PADDING: Reduced mobile py-32 -> py-20
    <section className="relative z-50 w-full bg-white text-[#1a1a1a] py-20 md:py-32">
      
      <div className="px-6 md:px-12 w-full flex flex-col md:flex-row items-center justify-center gap-10 md:gap-16">
        
        {/* --- LEFT: HEADING --- */}
        <motion.div 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: false }} 
          variants={fadeIn}
        >
          {/* Serif Font for 'Our Services at a Glance' */}
          <h3 className="text-3xl md:text-5xl font-serif text-gray-400 text-center md:text-right">
            Our Services at a Glance
          </h3>
        </motion.div>

        {/* --- DIVIDER (Hidden on mobile) --- */}
        <motion.div 
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: false }}
          transition={{ duration: 0.8 }}
          className="hidden md:block w-[1px] h-12 bg-gray-300 origin-top"
        />

        {/* --- RIGHT: LINKS --- */}
        <motion.div 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: false }} 
          variants={fadeIn}
          // GAP: Reduced mobile gap-10 -> gap-6 to prevent weird wrapping
          // LAYOUT: Added flex-wrap just in case text is too long
          className="flex flex-wrap justify-center gap-6 md:gap-16 text-xl md:text-3xl font-medium"
        >
          {/* LINK 1: Browse our work */}
          <a href="#" className="relative group flex flex-col gap-1 items-center md:items-start" data-cursor="hover">
            <span className="group-hover:text-[#FF3E1A]  md:cursor-none transition-colors duration-300">
              browse our work
            </span>
            {/* Orange Underline (Width Animation) */}
            <span className="w-8 h-[3px] bg-[#FF3E1A] group-hover:w-full transition-all duration-300 ease-out" />
          </a>

          {/* LINK 2: More stats */}
          <a href="#" className="relative group flex flex-col gap-1 items-center md:items-start" data-cursor="hover">
            <span className="group-hover:text-[#FF3E1A]  md:cursor-none transition-colors duration-300">
              more stats
            </span>
            {/* Orange Underline (Width Animation) */}
            <span className="w-8 h-[3px] bg-[#FF3E1A] group-hover:w-full transition-all duration-300 ease-out" />
          </a>
        </motion.div>

      </div>
    </section>
  );
}