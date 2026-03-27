'use client';

import { motion } from 'framer-motion';
import { Great_Vibes } from 'next/font/google';

const signatureFont = Great_Vibes({ 
  subsets: ['latin'],
  weight: ['400']
});

export default function AboutVision() {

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
      className="sticky top-0 z-20 w-full min-h-screen bg-[#FF3E1A] text-white flex flex-col justify-center"
      data-cursor="black"
    >
      
      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        // FIX 1: Width & Gap
        // Mobile: max-w-full (Use full width), gap-12 (Tighter spacing)
        // Desktop: md:max-w-[80%] (PRESERVED), md:gap-24 (PRESERVED)
        className="px-6 md:px-12 w-full max-w-full md:max-w-[80%] flex flex-col gap-12 md:gap-24"
      >
        
        {/* Top Headline */}
        <motion.h2 
          variants={fadeIn} 
          // FIX 2: Headline Size
          // Mobile: text-3xl (Prevents word breaks on edges)
          // Desktop: md:text-6xl (PRESERVED)
          className="text-3xl md:text-6xl font-medium tracking-tight leading-[1.1] text-left"
        >
          Our vision is to continue pushing boundaries, setting new standards in digital design and development.
        </motion.h2>

        {/* Bottom Paragraph */}
        <motion.div variants={fadeIn} className="text-left">
          
          {/* FIX 3: Paragraph Hierarchy & Margin
             Mobile: text-2xl (Distinct from headline), mb-12 (Less empty space)
             Desktop: md:text-5xl (PRESERVED), md:mb-20 (PRESERVED)
          */}
          <p className="text-2xl md:text-5xl font-medium leading-[1.1] mb-12 md:mb-20">
            We're not just creating designs – we're shaping digital experiences that drive business growth and user engagement.
          </p>

          {/* Signature Block */}
          <div className="flex flex-col gap-2 items-start">
            <span className={`${signatureFont.className} text-5xl md:text-6xl`}>
              Oliver Eklund
            </span>
            <span className="text-sm font-bold uppercase tracking-widest mt-2">
              Founder & CEO
            </span>
          </div>
        </motion.div>

      </motion.div>
    </section>
  );
}