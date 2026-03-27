"use client";

import React from "react";
import { motion } from "framer-motion";

export default function LibraryCTA() {
  return (
    <section className="w-full h-[50vh] bg-white py-24 px-6 md:px-12 lg:px-20 relative z-50 overflow-hidden">
      
      {/* Container */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        viewport={{ once: true }}
        className="flex flex-col md:flex-row justify-center items-center gap-8 md:gap-12 text-center md:text-left"
      >
        
        {/* Left Text - Serif Font */}
        <h2 className="text-3xl md:text-4xl font-serif text-gray-400 tracking-tight">
          Join the Arpeggio Library
        </h2>

        {/* Vertical Divider (Hidden on mobile, visible on desktop) */}
        <div className="hidden md:block w-[1px] h-8 bg-gray-300" />

        {/* Right Links */}
        <div className="flex items-center gap-8 md:gap-10">
          
          <LinkButton text="trending" href="#" />
          <LinkButton text="weekly top" href="#" />

        </div>

      </motion.div>
    </section>
  );
}

// --- SUB-COMPONENT FOR THE LINKS ---
const LinkButton = ({ text, href }) => {
  return (
    <a 
      href={href} 
      // Added ' md:cursor-none' here
      className="group relative text-xl md:text-2xl font-sans font-medium text-[#1a1a1a] pb-1  md:cursor-none"
    >
      {text}
      
      {/* Orange Line Animation */}
      <span className="absolute bottom-0 left-0 h-[2px] bg-[#FF3E1A] w-6 transition-all duration-300 ease-out group-hover:w-full" />
    </a>
  );
};