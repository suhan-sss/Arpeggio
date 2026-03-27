'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function AboutJoinHero() {
  const containerRef = useRef(null); // Removed <HTMLElement> to avoid TS errors if you aren't using strict TS
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end center'],
  });

  // ANIMATION
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.2, 1]);
  const logoScale = useTransform(scrollYProgress, [0, 1], [1.5, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [0, 1]);

  return (
    <section
      ref={containerRef}
      // FIX 1: Added min-h-[400px] so it doesn't look crushed on landscape mobile
      // Mobile: h-[60vh] (Better for scroll flow)
      // Desktop: md:h-[70vh] (PRESERVED)
      className="relative z-50 w-full h-[60vh] md:h-[70vh] min-h-[400px] overflow-hidden bg-white"
    >
      
      {/* --- BACKGROUND IMAGE --- */}
      <motion.div 
        className="absolute inset-0 w-full h-full"
        style={{ scale: imageScale }}
      >
        <Image
          src="/about/16.jpg" 
          alt="Team Celebration"
          fill
          className="object-cover"
        />
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/20" />
      </motion.div>

      {/* --- CENTERED LOGO --- */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center z-10 p-6"
        style={{ 
          scale: logoScale,
          opacity: opacity 
        }}
      >
        {/* FIX 2: Replaced broken <svg><path> with <Image /> 
            You cannot put a file path in a <path d=""> tag. 
        */}
        <div className="relative w-full max-w-sm md:max-w-4xl h-24 md:h-40">
           <Image 
             src="/about/arpeggio.svg" 
             alt="Arpeggio Logo"
             fill
             className="object-contain opacity-80" // object-contain keeps the logo shape correct
           />
        </div>

      </motion.div>
    </section>
  );
}