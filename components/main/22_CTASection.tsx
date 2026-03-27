"use client";

import React from "react";
import { motion } from "framer-motion";

export default function CTASection() {
  return (
    <section className="w-full h-[60vh] relative z-70 bg-white py-24 px-6 flex justify-center items-center">
      
      {/* Container */}
      <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12 text-center md:text-left">
        
        {/* Left Text - Serif Font */}
        <h2 className="text-4xl md:text-5xl font-serif text-gray-400 tracking-tight">
          Anything left out?
        </h2>

        {/* Vertical Divider (Hidden on mobile, visible on desktop) */}
        <div className="hidden md:block w-[1px] h-12 bg-gray-300" />

        {/* Right Links */}
        <div className="flex items-center gap-8 md:gap-10">
          
          <LinkButton text="book a call" href="#" />
          <LinkButton text="contact us" href="#" />

        </div>

      </div>
    </section>
  );
}

// --- SUB-COMPONENT FOR THE LINKS ---
const LinkButton = ({ text, href }) => {
  return (
    <a 
      href={href} 
      className="group relative text-xl md:text-2xl font-sans font-medium text-[#1a1a1a] pb-1"
    >
      {text}
      
      {/* Orange Line Animation */}
      {/* Default: Small width (w-6). Hover: Full width (w-full). */}
      <span className="absolute bottom-0 left-0 h-[2px] bg-[#FF3E1A] w-6 transition-all duration-300 ease-out group-hover:w-full" />
    </a>
  );
};