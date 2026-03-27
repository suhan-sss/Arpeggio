import React from 'react';
import { motion } from 'framer-motion';

// --- Animation Variants ---
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15, 
      delayChildren: 0.2,    
    },
  },
};

const childVariants = {
  hidden: { 
    y: 30, 
    opacity: 0,
    filter: "blur(10px)" 
  }, 
  visible: {
    y: 0,
    opacity: 1,
    filter: "blur(0px)",
    transition: {
      type: "spring",
      stiffness: 70,
      damping: 15,
      duration: 1.2
    },
  },
};

const Flexible = () => {
  return (
    // FIXED: Added 'relative' and changed 'z-70' to 'z-50'
    <section className="relative w-full h-[50vh] z-50 flex justify-center items-center bg-white">
      <motion.div
        className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12 py-24 px-4"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible" // CHANGED: Use whileInView so it animates when you scroll to it
        viewport={{ once: true }} // Ensures it only animates once
      >
        {/* Left: Serif Title */}
        <motion.h2 
          variants={childVariants}
          className="font-serif text-3xl md:text-5xl text-gray-400 tracking-tight"
        >
          Flexible & Dedicated
        </motion.h2>

        {/* Center: Vertical Divider (Hidden on mobile) */}
        <motion.div 
          variants={childVariants}
          className="hidden md:block h-10 w-[1px] bg-gray-300"
        />

        {/* Right: Navigation Links */}
        <motion.div 
          variants={childVariants} 
          className="flex items-center gap-8 md:gap-12"
        >
          <FlexibleLink text="view our work" href="#" />
          <FlexibleLink text="explore plans" href="#" />
        </motion.div>
      </motion.div>
    </section>
  );
};

// Sub-component for the links
const FlexibleLink = ({ text, href }: { text: string; href: string }) => (
  <a 
    href={href} 
    // Changed hover:text-orange-600 -> hover:text-[#ff4400]
    className="group relative text-gray-900 font-sans text-xl  md:cursor-none font-medium tracking-tight hover:text-[#ff4400] transition-colors pb-1"
  >
    {text}
    {/* Changed bg-orange-500 -> bg-[#ff4400] so the line matches the red */}
    <span className="absolute bottom-0 left-0 w-8 h-[2px] bg-[#ff4400] transition-all duration-300 group-hover:w-full" />
  </a>
);

export default Flexible;