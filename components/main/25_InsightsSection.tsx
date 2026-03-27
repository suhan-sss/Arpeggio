"use client";

import React from "react";
import { motion } from "framer-motion";

export default function InsightsSection() {
  return (
    <section className="w-full h-full bg-white py-24 px-6 md:px-12 lg:px-20 relative z-50 overflow-hidden">
      
      {/* --- TOP CTA ROW --- */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        viewport={{ once: true }}
        // FIX 1: Changed 'mb-72' to 'mb-20 md:mb-72' to reduce gap on mobile
        className="flex flex-col md:flex-row justify-center items-center gap-8 md:gap-12 mb-20 md:mb-72"
      >
        <h2 className="text-3xl md:text-4xl font-serif text-gray-400 tracking-tight text-center md:text-left">
          Be part of our journey
        </h2>

        {/* Vertical Divider (Hidden on mobile) */}
        <div className="hidden md:block w-[1px] h-8 bg-gray-300" />

        {/* Links */}
        <div className="flex flex-col md:flex-row items-center gap-6 md:gap-10">
          <LinkButton text="membership plans" href="#" />
          <LinkButton text="view projects" href="#" />
        </div>
      </motion.div>

      {/* --- MAIN CONTENT CONTAINER --- */}
      <div className="max-w-[1400px] mx-auto flex flex-col">
        
        {/* --- HEADER ROW --- */}
        {/* FIX 2: Added flex-wrap to prevent overflow on very small screens */}
        <div className="flex flex-wrap items-center gap-4 md:gap-6 mb-8">
          
          <div className="flex items-center gap-3">
            {/* Orange Ring Icon */}
            <div className="w-4 h-4 rounded-full border-[3px] border-[#FF3E1A] shrink-0" />
            
            {/* FIX 3: Responsive text size */}
            <h2 className="text-2xl md:text-4xl font-sans font-medium text-gray-500 tracking-tight whitespace-nowrap">
              Insights & Innovation
            </h2>
          </div>

          <div className="h-6 md:h-8 w-[1px] bg-gray-300" />

          <span className="text-base md:text-xl font-sans text-[#1a1a1a]">
            journal
          </span>
        </div>

        {/* --- DIVIDER LINE --- */}
        <div className="relative w-full mb-8 md:mb-12">
           <motion.div 
            initial={{ scaleX: 0, originX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            viewport={{ once: true }}
            className="w-full h-[1px] bg-gray-200"
          />
        </div>

        {/* --- BIG TITLE --- */}
        <motion.h1 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
          viewport={{ once: true }}
          // FIX 4: Responsive text size (text-5xl on mobile is good, but let's ensure it wraps)
          className="text-5xl md:text-7xl lg:text-8xl font-sans font-bold text-[#1a1a1a] tracking-tighter leading-tight"
        >
          Straight from the newsroom
        </motion.h1>

      </div>
    </section>
  );
}

// --- SUB-COMPONENT FOR LINKS ---
const LinkButton = ({ text, href }: { text: string; href: string }) => {
  return (
    <a 
      href={href} 
      className="group relative text-xl md:text-2xl font-sans  md:cursor-none font-medium text-[#1a1a1a] pb-1"
    >
      {text}
      {/* Orange Underline Animation */}
      <span className="absolute bottom-0 left-0 h-[2px] bg-[#FF3E1A] w-6 transition-all duration-300 ease-out group-hover:w-full" />
    </a>
  );
};