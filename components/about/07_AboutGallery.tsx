'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

export default function AboutGallery() {

  const fadeIn = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.8, ease: "easeOut" } 
    }
  };

  return (
    <section className="relative z-50 w-full bg-white pb-20 md:pb-32">
      
      <div className="px-6 md:px-12 w-full">
        
        {/* Grid Setup 
           Mobile: grid-cols-1 (Stacked)
           Desktop: md:grid-cols-3 (Side by side)
        */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 w-full min-h-screen">
          
          {/* IMAGE 1 */}
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn}
            // FIX 1: Reduced mobile height to h-[60vh]
            // Mobile: h-[60vh] (Easier to scroll past)
            // Desktop: md:h-screen (PRESERVED)
            className="relative w-full h-[60vh] md:h-screen bg-gray-100 overflow-hidden group"
          >
            <Image 
              src="/about/13.jpg" 
              alt="Artistic Poster 1" 
              fill 
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </motion.div>

          {/* IMAGE 2 */}
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn}
            transition={{ delay: 0.1 }}
            className="relative w-full h-[60vh] md:h-screen bg-gray-100 overflow-hidden group"
          >
            <Image 
              src="/about/14.jpg" 
              alt="Artistic Poster 2" 
              fill 
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </motion.div>

          {/* IMAGE 3 */}
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn}
            transition={{ delay: 0.2 }}
            className="relative w-full h-[60vh] md:h-screen bg-gray-100 overflow-hidden group"
          >
            <Image 
              src="/about/15.jpg" 
              alt="Artistic Poster 3" 
              fill 
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </motion.div>

        </div>
      </div>
    </section>
  );
}