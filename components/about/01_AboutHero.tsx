'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Inter, DM_Serif_Display } from 'next/font/google';

// 1. Define Fonts
const sans = Inter({ subsets: ['latin'] });
const serif = DM_Serif_Display({ weight: '400', subsets: ['latin'] });

export default function AboutHero() {
  
  const fadeIn = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.8, ease: "easeOut" } 
    }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  return (
    // CHANGED: 
    // 1. Used 'h-[70dvh]' (Dynamic Viewport Height) to fix mobile browser bar jumps.
    // 2. Changed 'z-10' to 'z-0'. If you want the next section to slide OVER this, this needs to be lower.
    <section 
      className="sticky top-0 z-0 w-full h-[70dvh] overflow-hidden"
      data-cursor="hover"
    >
        
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image 
          src="/about/01.jpg" 
          alt="About Hero" 
          fill 
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Centered Content */}
      <div className="relative z-10 w-full h-full flex flex-col items-center justify-center px-6 text-center">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="flex flex-col items-center gap-6"
        >
          {/* APPLIED SERIF FONT */}
          <motion.h1 
            variants={fadeIn} 
            className={`${serif.className} text-white text-[15vw] md:text-[8rem] font-bold tracking-tighter leading-none`}
          >
            About us
          </motion.h1>
          
          {/* APPLIED SANS FONT */}
          <motion.p 
            variants={fadeIn} 
            className={`${sans.className} text-white text-lg md:text-2xl font-light leading-relaxed max-w-2xl`}
          >
            We ship design that not only capture the present but also prepare for the future.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}