'use client';

import { motion } from 'framer-motion';
import { Infinity } from 'lucide-react';

export default function AboutIntro() {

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
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
  };

  return (
    // FIX 1: Use min-h-screen for mobile, 120vh only for desktop
    <section 
      className="relative z-10 w-full bg-white text-[#1a1a1a] min-h-screen md:min-h-[120vh] flex flex-col justify-center"
      data-cursor="hover"
    >
      
      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
        // FIX 2: Reduced gap-20 to gap-12 on mobile
        className="px-6 md:px-12 py-20 md:py-40 w-full h-full grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-28"
      >
        
        {/* --- LEFT COLUMN --- */}
        {/* FIX 3: Removed h-full on mobile so it doesn't stretch weirdly */}
        <div className="flex flex-col md:justify-between md:h-full gap-12 md:gap-20">
          <motion.div variants={fadeIn}>
            <span className="text-gray-400 text-xl font-medium tracking-wide mb-6 block">Introduction</span>
            <h2 className="text-3xl md:text-5xl font-medium tracking-tight leading-none">
              We are Arpeggio
            </h2>
          </motion.div>

          <motion.div variants={fadeIn} className="pt-0 md:pt-10">
            <div className="h-[1px] bg-gray-200 w-[70%] mb-10" />
            <div className="flex items-start gap-6">
               <Infinity className="text-[#FF3E1A] w-12 h-12 flex-shrink-0" strokeWidth={1} />
               {/* FIX 4: Fixed 'max-w-m' typo to 'max-w-sm' */}
               <p className="text-gray-500 text-lg leading-relaxed max-w-sm">
                 By staying at the forefront of innovation, <br className="hidden md:block"/> we ensure our clients maintain their <br className="hidden md:block"/> competitive edge.
               </p>
            </div>
          </motion.div>
        </div>

        {/* --- RIGHT COLUMN --- */}
        {/* FIX 5: Reduced gap-24 to gap-12 on mobile */}
        <div className="flex flex-col gap-12 md:gap-24 justify-center">
          
          <motion.p variants={fadeIn} className="text-xl md:text-3xl font-medium leading-tight text-[#1a1a1a]">
            A design-driven agency built for today's digital landscape. <br className="hidden md:block"/>
            Our approach combines strategic thinking with creative execution, following industry best practices and emerging trends to deliver results that matter. 
          </motion.p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-8">
            <motion.p variants={fadeIn} className="text-gray-400 text-lg font-medium">
              We believe in the power of purposeful design. Every pixel serves a function, every interaction has meaning. By staying ahead of industry trends and best practices, we ensure our clients receive solutions that are both current and future-ready.
            </motion.p>
            
            <motion.p variants={fadeIn} className="text-gray-400 text-lg font-medium">
              Our collective brings together diverse talents united by a passion for exceptional design. From strategists to designers, developers to creative directors, each team member contributes unique expertise to your success.
            </motion.p>
          </div>

        </div>

      </motion.div>
    </section>
  );
}