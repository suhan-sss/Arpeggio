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
    image: "/profile_picture/w1.jpg"
  },
  {
    quote: "The innovative approach and strategic thinking were exactly what we needed. The process was collaborative and brought our vision to life beautifully.",
    name: "Nicolás Sánchez",
    role: "Content Strategist",
    company: "Greenbay",
    image: "/profile_picture/m1.jpg" 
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
    <section className="w-full relative z-[70] bg-white py-24 overflow-hidden">
      
      {/* --- HEADER SECTION --- */}
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20 mb-16">
        <div className="flex items-center gap-6 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-4 h-4 rounded-full border-[3px] border-[#FF3E1A]" />
            <h2 className="text-3xl md:text-4xl font-sans font-medium text-gray-500 tracking-tight">
              Client Stories
            </h2>
          </div>
          <div className="h-8 w-[1px] bg-gray-300" />
          <span className="text-lg md:text-xl font-sans text-[#1a1a1a]">
            testimonials
          </span>
        </div>

        <motion.div 
          initial={{ scaleX: 0, originX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="w-full h-[1px] bg-gray-200 mb-12"
        />

        <div className="flex flex-col gap-2">
          <h1 className="text-4xl md:text-7xl lg:text-8xl font-sans font-bold text-[#1a1a1a] tracking-tighter">
            Inspiring client experiences
          </h1>
          <p className="text-xl md:text-3xl lg:text-4xl font-sans text-gray-400 tracking-tight font-light">
            Join us and become our next success story
          </p>
        </div>
      </div>


      {/* --- CONTENT SECTION --- */}
      {/* LAYOUT LOGIC:
          - Mobile: 'flex-col' (Vertical stack), 'h-auto' (Grow to fit content).
          - Desktop: 'md:flex-row' (Side-by-side), 'md:h-[500px]' (Fixed height strip).
      */}
      <div className="relative w-full md:w-[103vw] ml-0 md:ml-[-32px] h-auto md:h-[500px] flex flex-col md:flex-row px-0 md:px-12 lg:px-20">

        {/* 1. STATIC IMAGE CARD (Deborah Keith) */}
        {/* - Mobile: 'w-full', 'h-screen'. This forces it to cover the WHOLE mobile screen height.
            - Desktop: 'md:w-[400px]', 'md:h-full'. Reverts to the side panel.
        */}
        <div className="relative z-20 w-full md:w-[400px] h-screen md:h-full shrink-0 bg-white">
          <div className="relative w-full h-full overflow-hidden rounded-sm  md:cursor-none">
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


        {/* 2. GRADIENT FADE MASK (Hidden on mobile) */}
        <div className="hidden md:block absolute left-[calc(24px+350px)] md:left-[calc(48px+400px)] lg:left-[calc(80px+400px)] top-0 bottom-0 w-24 z-10 bg-gradient-to-r from-white via-white/80 to-transparent pointer-events-none" />


        {/* 3. SCROLLING MARQUEE */}
        {/* - Mobile: 'h-[500px]' (Fixed height area below the image).
            - Desktop: 'md:h-full', 'md:flex-1'.
        */}
        <div className="w-full md:flex-1 h-[500px] md:h-full overflow-hidden relative ml-0 md:ml-[-1px] flex items-center mt-0 md:mt-0 bg-gray-50/50">
            
            <div className="flex gap-6 md:gap-12 animate-marquee pl-6 md:pl-12 h-full items-center">
              
              {[...testimonials, ...testimonials].map((item, index) => (
                <div 
                  key={index}
                  className="group relative w-[300px] md:w-[400px] h-[400px] md:h-full flex-shrink-0 bg-gray-100 hover:shadow-2xl hover:z-10 transition-shadow duration-300"
                >
                  
                  {/* --- LAYER 1: DEFAULT CONTENT --- */}
                  <div className="absolute inset-0 p-6 md:p-10 flex flex-col justify-between transition-all duration-500 ease-out group-hover:opacity-0 group-hover:-translate-y-4">
                    
                    <span className="text-6xl text-gray-200 font-serif leading-none">“</span>
                    
                    <p className="text-lg md:text-xl text-gray-800 font-sans leading-relaxed -mt-4">
                      {item.quote}
                    </p>

                    <div className="flex items-center gap-4 mt-auto">
                      <div className="w-12 h-12 rounded-full bg-gray-300 overflow-hidden relative">
                         {/* Placeholder or real image */}
                         <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <h4 className="text-lg font-bold text-gray-900 leading-tight">{item.name}</h4>
                        <p className="text-sm text-gray-500">
                          {item.role} <br/> <span className="text-gray-400">{item.company}</span>
                        </p>
                      </div>
                    </div>
                  </div>


                  {/* --- LAYER 2: HOVER CONTENT --- */}
                  <div className="absolute inset-0 p-6 md:p-10 flex items-center justify-center opacity-0 translate-y-8 transition-all duration-500 ease-out group-hover:opacity-100 group-hover:translate-y-0">
                    <p className="text-2xl md:text-3xl font-medium leading-tight text-center text-black">
                      {item.quote}
                    </p>
                  </div>

                </div>
              ))}
            </div>

        </div>

      </div>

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