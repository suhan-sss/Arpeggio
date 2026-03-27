import React from 'react';
import { motion } from 'framer-motion';

// --- Animation Variants ---
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.2 },
  },
};

const childVariants = {
  hidden: { y: 30, opacity: 0, filter: "blur(10px)" }, 
  visible: {
    y: 0, opacity: 1, filter: "blur(0px)",
    transition: { type: "spring", stiffness: 70, damping: 15, duration: 1.2 },
  },
};

const FAQSection = () => {
  return (
    <section className="relative w-full z-50 py-24 md:py-32 px-6 bg-white flex justify-center">
      <motion.div
        className="max-w-5xl w-full flex flex-col items-center text-center"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        
        {/* TOP ROW: Label & Pricing Tag */}
        <motion.div 
          variants={childVariants}
          className="flex flex-col items-center w-full mb-12" 
        >
          {/* FIX 1: Added 'flex-wrap' and 'justify-center' to prevent overflow on small screens */}
          {/* FIX 2: Reduced gap on mobile (gap-3) vs desktop (gap-6) */}
          <div className="flex flex-wrap justify-center items-center gap-3 md:gap-6 mb-6">
            
            <div className="flex items-center gap-3 md:gap-4">
               {/* FIX 3: Reset ml-[22px] to ml-0 on mobile */}
               <div className="w-4 h-4 md:w-5 md:h-5 ml-0 md:ml-[22px] rounded-full border-[4px] border-[#FF3E1A] shrink-0" /> 
              
               {/* FIX 4: Reduced mobile text to 'text-xl' (2xl was too wide for this row) */}
               <span className="text-xl md:text-3xl text-gray-400 font-medium tracking-tight whitespace-nowrap">
                 Popular Queries
               </span>
            </div>

            {/* Vertical Divider Line */}
            <div className="h-6 md:h-8 w-[2px] bg-gray-300" />

            {/* Pricing Text */}
            <span className="text-base md:text-xl text-gray-800 font-sans lowercase">
                faq
            </span>
          </div>

          {/* HORIZONTAL LINE */}
          <div className="w-full max-w-[1320px] mx-auto h-[1px] bg-gray-300 mt-2 mb-6" />
        
        </motion.div>

        {/* MAIN TITLE */}
        {/* FIX 5: Reduced mobile text size to 'text-4xl' to fit screen */}
        <motion.h2 
          variants={childVariants}
          className="font-sans text-4xl md:text-7xl font-semibold text-[#1a1a1a] tracking-tight leading-[1.1] mb-6 md:mb-10 max-w-full break-words"
        >
          Quick and clear answers to  <br className="hidden md:block" />
          your key questions
        </motion.h2>

        {/* SUBTITLE */}
        {/* FIX 6: Adjusted mobile text size to 'text-xl' */}
        <motion.p 
          variants={childVariants}
          className="font-sans text-xl md:text-3xl text-gray-500 max-w-4xl leading-relaxed"
        >
          Get the clarity you need about our design  <br className="hidden md:block" />
          process and services
        </motion.p>

      </motion.div>
    </section>
  );
};

export default FAQSection;