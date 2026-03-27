"use client";

import React from "react";
import { motion } from "framer-motion";

// --- DATA: TESTIMONIALS ---
const testimonials = [
  {
    quote: "The team transformed our brand with stunning visuals and innovative designs. Their responsiveness and creativity exceeded our expectations.",
    name: "Sophia Williams",
    role: "Marketing Manager",
    company: "Austrian Air",
    image: "/profile_picture/m1.jpg"
  },
  {
    quote: "The innovative approach and strategic thinking were exactly what we needed. The process was collaborative and brought our vision to life beautifully.",
    name: "Nicolás Sánchez",
    role: "Content Strategist",
    company: "Greenbay",
    image: "/profile_picture/w1.jpg" 
  },
  {
    quote: "Working with the team was a game-changer. Their attention to detail and unique perspective helped elevate our client's campaigns significantly.",
    name: "Marcus Jensen",
    role: "Creative Director",
    company: "Connects",
    image: "/profile_picture/m2.jpg" 
  },
  {
    quote: "Exceptional delivery speed and quality. They understood our requirements instantly and delivered a product that boosted our conversions.",
    name: "Emily Chen",
    role: "Product Owner",
    company: "TechFlow",
    image: "/profile_picture/w2.jpg" 
  },
];

export default function ClientStories() {
  return (
    <section className="w-full bg-white py-12 md:py-24 overflow-hidden">
      
      {/* --- CONTENT SECTION --- */}
      {/* MOBILE CHANGES:
         1. flex-col (Stack vertical) -> md:flex-row (Keep your desktop side-by-side)
         2. w-full (Fit mobile screen) -> md:w-[103vw] (Keep your desktop overflow)
         3. ml-0 (Reset margin) -> md:ml-[-32] (Keep your desktop offset)
         4. h-auto (Let it grow) -> md:h-[500px] (Keep your desktop fixed height)
      */}
      <div className="relative w-full md:w-[103vw] ml-0 md:ml-[-32] h-auto md:h-[500px] flex flex-col md:flex-row px-0 md:px-12 lg:px-20 gap-0 md:gap-0">

        {/* 1. LEFT STATIC IMAGE CARD */}
        {/* Mobile: w-full, h-[400px] (Visible at top) 
            Desktop: md:w-[400px], md:h-full (Preserved) */}
        <div className="relative z-20 w-full md:w-[400px] h-[400px] md:h-full shrink-0 bg-white">
          <div className="relative w-full h-full overflow-hidden   md:cursor-none">
            <img 
               src="/28.jpg" 
               alt="Deborah Keith"
               className="w-full h-full object-cover"
            />
            
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

            <div className="absolute bottom-10 left-8 text-white flex flex-col items-start">
               <h3 className="text-3xl font-sans font-bold mb-1">Deborah Keith</h3>
               <p className="text-lg font-light opacity-90 mb-4">Account Director</p>
               
               <a 
                 href="https://www.youtube.com" 
                 target="_blank" 
                 rel="noopener noreferrer"
                 className="group relative text-lg font-medium text-white pb-1 cursor-pointer"
               >
                 Watch Video
                 <span className="absolute bottom-0 left-0 h-[1px] bg-white w-0 transition-all duration-300 ease-out group-hover:w-full" />
               </a>

            </div>
          </div>
        </div>


        {/* 2. GRADIENT FADE MASK */}
        {/* Hidden on mobile (looks weird when stacked), Block on Desktop */}
        <div className="hidden md:block absolute left-[calc(24px+350px)] md:left-[calc(48px+400px)] lg:left-[calc(80px+400px)] top-0 bottom-0 w-24 z-10 bg-gradient-to-r from-white via-white/80 to-transparent pointer-events-none" />


        {/* 3. RIGHT SCROLLING MARQUEE */}
        {/* Mobile: h-[350px], w-full (Sits underneath image)
            Desktop: h-full, flex-1 (Sits to the right) */}
        <div className="w-full md:flex-1 h-[350px] md:h-full overflow-hidden relative ml-0 md:ml-[-1px] flex items-center bg-gray-50 md:bg-transparent">
            
            {/* Mobile: pl-0, Desktop: pl-12 */}
            <div className="flex gap-8 md:gap-12 animate-marquee pl-0 md:pl-12 h-full items-center">
              
              {[...testimonials, ...testimonials].map((item, index) => (
                <div 
                  key={index}
                  className="group relative w-[300px] md:w-[400px] h-[280px] md:h-full flex-shrink-0 bg-gray-100 hover:shadow-2xl hover:z-10 transition-shadow duration-300"
                >
                  
                  {/* --- LAYER 1: DEFAULT CONTENT --- */}
                  <div className="absolute inset-0 p-8 md:p-10 flex flex-col justify-between transition-all duration-500 ease-out group-hover:opacity-0 group-hover:-translate-y-4">
                    
                    <span className="text-5xl md:text-6xl text-gray-200 font-serif leading-none">“</span>
                    
                    <p className="text-lg md:text-xl text-gray-800 font-sans leading-relaxed -mt-4">
                      {item.quote}
                    </p>

                    <div className="flex items-center gap-4 mt-auto">
                      <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-gray-300 overflow-hidden relative">
                         {/* Avatar Image goes here */}
                         <div className="w-full h-full bg-gray-400" />
                      </div>
                      <div>
                        <h4 className="text-base md:text-lg font-bold text-gray-900 leading-tight">{item.name}</h4>
                        <p className="text-xs md:text-sm text-gray-500">
                          {item.role} <br/> <span className="text-gray-400">{item.company}</span>
                        </p>
                      </div>
                    </div>
                  </div>


                  {/* --- LAYER 2: HOVER CONTENT --- */}
                  <div className="absolute inset-0 p-8 md:p-10 flex items-center justify-center opacity-0 translate-y-8 transition-all duration-500 ease-out group-hover:opacity-100 group-hover:translate-y-0 bg-white md:bg-transparent">
                    
                    <p className="text-xl md:text-3xl font-medium leading-tight text-center text-black">
                      {item.quote}
                    </p>
                    
                  </div>

                </div>
              ))}
            </div>

        </div>

      </div>

      {/* --- CSS FOR INFINITE SCROLL --- */}
      <style jsx>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          display: flex;
          width: max-content;
          animation: marquee 40s linear infinite;
        }
      `}</style>
    </section>
  );
}