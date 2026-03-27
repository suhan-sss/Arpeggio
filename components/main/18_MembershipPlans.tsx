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

const MembershipPlans = () => {
  return (
    <section id="membership" className="relative w-full z-50 py-24 px-4 bg-white flex justify-center">
      <motion.div
        className="max-w-4xl w-full flex flex-col items-center text-center"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        
        {/* TOP SECTION */}
        <motion.div 
          variants={childVariants}
          className="flex flex-col items-center gap-6 mb-8 w-full"
        >
          {/* Top Row: Label & Pricing */}
          {/* FIX 1: Added 'flex-wrap' and 'justify-center' to handle small screens gracefully */}
          <div className="flex flex-wrap justify-center items-center gap-4">
            
            {/* Label with Orange Dot */}
            <div className="flex items-center gap-3">
               {/* FIX 2: Changed ml-[22px] to ml-0 md:ml-[22px] (keeps it centered on mobile) */}
               <div className="w-4 h-4 md:w-5 md:h-5 ml-0 md:ml-[22px] rounded-full border-[4px] border-[#FF3E1A] shrink-0" />
              
               {/* FIX 3: Reduced mobile text size to 'text-xl' to prevent overflow */}
               <span className="text-xl md:text-3xl text-gray-300 font-medium tracking-tight whitespace-nowrap">
                 Membership Plans
               </span>
            </div>

            {/* Vertical Divider */}
            <div className="h-10 w-[1px] bg-gray-300" />

            {/* Small Pricing Text */}
            <span className="text-sm md:text-base text-gray-800 font-sans lowercase">
              pricing
            </span>
          </div>

          {/* HR LINE */}
          {/* FIX 4: Changed max-w-[1320px] to max-w-full (since parent is max-w-4xl, 1320px was redundant) */}
          <div className="w-full h-[1px] bg-gray-300 mt-2 mb-6" />
        
        </motion.div>

        {/* MAIN TITLE */}
        <motion.h2 
          variants={childVariants}
          // FIX 5: Reduced mobile text to 'text-4xl' (5xl is very big for "Your passport..." on phone)
          className="font-sans text-4xl md:text-7xl font-semibold text-[#1a1a1a] tracking-tight leading-[1.1] mb-6 max-w-full break-words"
        >
          Your passport to flexible <br className="hidden md:block" />
          design revisions
        </motion.h2>

        {/* SUBTITLE */}
        <motion.p 
          variants={childVariants}
          className="font-sans text-xl md:text-2xl text-gray-400 max-w-3xl leading-relaxed"
        >
          Get unlimited creativity and all premium features <br className="hidden md:block" />
          with our monthly All-In-One plan.
        </motion.p>

      </motion.div>
    </section>
  );
};

export default MembershipPlans;