"use client";

import React, { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";

export default function TransformBrands() {
  const containerRef = useRef(null);
  const [isMobile, setIsMobile] = useState(false);

  // --- 1. DETECT MOBILE (To disable text scaling) ---
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // --- 2. SCROLL ANIMATIONS ---
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end end"]
  });

  const imageScale = useTransform(scrollYProgress, [0, 1], [1.25, 1]);
  
  // Text Scale (Desktop Only)
  const desktopTextScale = useTransform(scrollYProgress, [0.4, 1], [0.9, 1.1]);

  return (
    <section 
      ref={containerRef} 
      className="sticky top-0 z-50 w-full h-screen overflow-hidden bg-black flex flex-col justify-center items-center"
    >
      
      {/* --- BACKGROUND IMAGE --- */}
      <motion.div 
        style={{ scale: imageScale }}
        className="absolute inset-0 z-0"
      >
        <Image 
          src="/33.jpg" 
          alt="Office Meeting"
          fill
          className="object-cover opacity-90"
          priority
        />
        <div className="absolute inset-0 bg-black/40 z-10" />
      </motion.div>


      {/* --- MAIN TEXT CONTENT --- */}
      <motion.div 
        // Force scale to 1 on mobile to prevent collapsing
        style={{ scale: isMobile ? 1 : desktopTextScale }}
        // 👇 UPDATED HERE: Changed 'mt-0' to 'mt-[-60px]' to move it up on mobile
        className="relative z-20 text-center px-4 max-w-5xl mx-auto mt-[-60px] md:mt-[-100px]"
      >
        <h1 className="text-4xl md:text-7xl lg:text-8xl font-sans font-bold text-white tracking-tight leading-tight mb-6">
          <span className="relative inline-block">
             {/* Orange Dot */}
             <span className="absolute -left-4 md:-left-8 top-1 md:top-2 w-3 h-3 md:w-5 md:h-5 rounded-full border-[3px] border-[#FF3E1A]" />
             We transform brands.
          </span>
          <br />
          <span className="text-[#FF3E1A]">Your success is next.</span>
        </h1>

        <p className="text-lg md:text-2xl text-gray-200 font-light mb-8 max-w-xl mx-auto leading-relaxed">
          Start your project now by booking a one-on-one <br className="hidden md:block"/> 
          consultation with our expert.
        </p>

        <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12">
          <LinkButton text="book a call" href="#" />
          <LinkButton text="chat on whatsapp" href="#" />
        </div>
      </motion.div>


      {/* --- BOTTOM MARQUEE SECTION --- */}
      <div className="absolute bottom-10 md:bottom-20 left-0 w-full z-20">
        
        <p className="text-center text-white text-base md:text-xl mb-4 md:mb-8 font-bold opacity-80">
          Meet the partners who are part of <br className="md:hidden"/> our success story
        </p>

        {/* MASK CONTAINER */}
        <div 
          className="relative w-full max-w-4xl mx-auto overflow-hidden"
          style={{
            maskImage: 'linear-gradient(to right, transparent, black 20%, black 80%, transparent)',
            WebkitMaskImage: 'linear-gradient(to right, transparent, black 20%, black 80%, transparent)'
          }}
        >
          {/* TRACK */}
          <div className="flex w-max fast-marquee whitespace-nowrap items-center">
            
            {/* SET 1 */}
            <div className="flex gap-16 md:gap-32 pr-16 md:pr-32">
               <span className="text-xl md:text-2xl font-bold text-white"> SNAPPLE</span>
               <span className="text-xl md:text-2xl font-bold text-white">Netflix</span>
               <span className="text-xl md:text-2xl font-bold text-white">Spitfire</span>
               <span className="text-xl md:text-2xl font-bold text-white">GOOGLE</span>
               <span className="text-xl md:text-2xl font-bold text-white">AMAZON</span>
            </div>

            {/* SET 2 (Duplicate) */}
            <div className="flex gap-16 md:gap-32 pr-16 md:pr-32">
               <span className="text-xl md:text-2xl font-bold text-white"> SNAPPLE</span>
               <span className="text-xl md:text-2xl font-bold text-white">Netflix</span>
               <span className="text-xl md:text-2xl font-bold text-white">Spitfire</span>
               <span className="text-xl md:text-2xl font-bold text-white">GOOGLE</span>
               <span className="text-xl md:text-2xl font-bold text-white">AMAZON</span>
            </div>

          </div>
        </div>
      </div>

      {/* --- CSS --- */}
      <style jsx>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .fast-marquee {
          animation: scroll 20s linear infinite; 
          display: flex; 
        }
      `}</style>
    </section>
  );
}

// --- SUB-COMPONENT FOR THE LINKS ---
const LinkButton = ({ text, href }: { text: string; href: string }) => {
  return (
    <a 
      href={href} 
      className="
        group relative inline-block 
        text-xl md:text-2xl font-sans font-medium text-white 
        pb-2  md:cursor-none 
        transition-colors duration-300 
        hover:text-[#FF3E1A]
      "
    >
      {text}
      <span className="absolute bottom-0 left-0 h-[2px] bg-[#FF3E1A] w-6 transition-all duration-300 ease-out group-hover:w-full" />
    </a>
  );
};