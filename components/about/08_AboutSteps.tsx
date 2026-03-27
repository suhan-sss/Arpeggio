'use client';

import { motion } from 'framer-motion';

export default function AboutSteps() {

  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.8, ease: "easeOut" } 
    }
  };

  const steps = [
    {
      id: "01/",
      text: "Design is more than aesthetics—it's about solving real business challenges. Our process ensures every decision has purpose."
    },
    {
      id: "02/",
      text: "We believe in thoughtful solutions over quick fixes. Each project is an opportunity to create lasting value through strategic design."
    },
    {
      id: "03/",
      text: "Success comes from understanding, collaboration, and execution. We turn complex challenges into clear, effective solutions."
    }
  ];

  return (
    <section className="relative z-50 w-full bg-white text-[#1a1a1a] py-12 md:py-16">
      
      {/* LAYOUT
          Mobile: gap-12 (Tighter)
          Desktop: md:gap-16 (PRESERVED)
      */}
      <div className="px-6 md:px-12 w-full grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-start">
        
        {/* --- LEFT COLUMN: NUMBERED LIST --- */}
        <div className="flex flex-col gap-10">
          {steps.map((step, index) => (
            <motion.div 
              key={index}
              initial="hidden" 
              whileInView="visible" 
              viewport={{ once: false, amount: 0.2 }} 
              variants={fadeIn}
              className="flex gap-6 md:gap-8 items-start border-gray-100"
            >
              {/* Number */}
              <span className="text-xl md:text-2xl text-gray-300 font-light flex-shrink-0 mt-1">
                {step.id}
              </span>
              
              {/* Text */}
              {/* FIX 1: Fixed typo 'max-w-m' -> 'max-w-sm' */}
              <p className="text-lg md:text-xl font-normal text-black max-w-sm">
                {step.text}
              </p>
            </motion.div>
          ))}
        </div>

        {/* --- RIGHT COLUMN: SUMMARY --- */}
        <motion.div 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: false, amount: 0.2 }} 
          variants={fadeIn}
          className="flex flex-col gap-6"
        >
          {/* Headline 
             FIX 2: Bumped mobile size to text-2xl so it looks like a headline
             Desktop: md:text-2xl (PRESERVED)
          */}
          <h3 
            data-cursor="hover" 
            className="text-2xl md:text-2xl font-medium leading-tight tracking-tight text-[#1a1a1a]"
          >
            Every project begins with understanding your unique needs.
          </h3>
          
          {/* Paragraph */}
          <p className="text-gray-500 text-base font-medium md:text-lg leading-relaxed">
            Every project begins with understanding your unique needs. Our collaborative process ensures clear communication, focused attention, and consistent quality—delivered by a dedicated team that's invested in your success.
          </p>
        </motion.div>

      </div>
    </section>
  );
}