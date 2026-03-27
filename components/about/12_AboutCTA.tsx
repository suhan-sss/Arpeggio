'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

export default function AboutCTA() {

  const fadeIn = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.8, ease: "easeOut" } 
    }
  };

  return (
    <section 
      className="relative z-50 w-full min-h-screen flex flex-col justify-between p-6 md:p-12 overflow-hidden"
      data-cursor="black"
    >
      
      {/* === BACKGROUND === */}
      <div className="absolute inset-0 z-0">
        <Image 
          src="/about/17.jpg" 
          alt="Background texture" 
          fill 
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[#FF3E1A] opacity-85" />
      </div>

      {/* === CONTENT === */}
      <div className="relative z-10 h-full flex flex-col justify-between flex-grow">
        
        {/* TOP: Placeholder (Keep empty if not used, or remove) */}
        <motion.div 
          initial="hidden" whileInView="visible" viewport={{ once: false }} variants={fadeIn}
          className="flex gap-8"
        />

        {/* MIDDLE: Main Headline & Subtext */}
        <motion.div 
          initial="hidden" whileInView="visible" viewport={{ once: false }} variants={fadeIn}
          // MARGINS: Reduced mobile margins (mt-12, mb-12) to fit on screen
          // Desktop: md:mt-auto, md:mb-24 (PRESERVED)
          className="mt-12 md:mt-auto mb-12 md:mb-24"
        >
          {/* Headline */}
          <h2 className="text-[12vw] md:text-[8rem] font-bold text-white tracking-tighter leading-[0.9] max-w-5xl">
            Let's create <br /> something remarkable
          </h2>
          
          {/* Subtext */}
          {/* MARGIN: Reduced mobile mt-8 -> md:mt-16 */}
          <p className="text-lg md:text-xl font-normal text-white leading-tight max-w-2xl mt-8 md:mt-16">
            — If you're interested in any form of collaboration,<br className="hidden md:block"/> please send us an email and we'll get back shortly.
          </p>
        </motion.div>

        {/* BOTTOM: Reach Out Link */}
        <motion.div 
          initial="hidden" whileInView="visible" viewport={{ once: false }} variants={fadeIn}
          className="pb-6 md:pb-0" // Added slight padding bottom for safety
        >
          <a href="#" className="group relative text-white  md:cursor-none inline-block text-2xl md:text-4xl font-bold tracking-tight mb-0 md:mb-6">
            reach out
            <span className="absolute left-0 bottom-[-5px] w-[20px] h-[3px] bg-white transition-all duration-300 group-hover:w-full" />
          </a>
        </motion.div>

      </div>
    </section>
  );
}