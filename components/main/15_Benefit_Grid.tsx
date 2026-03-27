'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { Inter } from 'next/font/google';
import { 
  Handshake, Rocket, Star, 
  Github, FileText, Box, Terminal, Cpu, Globe, Database, Cloud, Code2, Server, Wifi, 
  Slack, Figma, Layout
} from 'lucide-react';
import { motion, useMotionValue, useTransform, animate, useInView, AnimatePresence } from 'framer-motion';

const sans = Inter({ subsets: ['latin'] });

// List of icons to scroll
const tools = [
  FileText, Github, Box, Terminal, Cpu, Globe, Database, Cloud, Code2, Server, Wifi
];

const slides = [
  {
    id: 1,
    label: "Kickoff",
    title: "Review & Delivery",
    desc: "Perfecting details before launch",
    icons: (
      <div className="flex gap-1.5">
        <div className="w-7 h-7 bg-white border border-gray-100 rounded-md flex items-center justify-center text-gray-700 shadow-sm">
           <FileText size={14} />
        </div>
        <div className="w-7 h-7 bg-white border border-gray-100 rounded-md flex items-center justify-center text-gray-700 shadow-sm">
           <Slack size={14} />
        </div>
      </div>
    )
  },
  {
    id: 2,
    label: "Design System",
    title: "Design & Dev",
    desc: "Bringing vision to life precisely",
    icons: (
      <div className="flex gap-1.5">
        <div className="w-7 h-7 bg-white border border-gray-100 rounded-md flex items-center justify-center text-gray-700 shadow-sm">
           <Figma size={14} />
        </div>
        <div className="w-7 h-7 bg-white border border-gray-100 rounded-md flex items-center justify-center text-gray-700 shadow-sm">
           <Layout size={14} />
        </div>
      </div>
    )
  }
];

export default function BenefitGrid() {
  const [currentIndex, setCurrentIndex] = useState(0);
  
  // Cursor placeholder
  const setCursorType = (type: string) => { /* console.log(type) */ };

  // --- COUNTER LOGIC ---
  const counterRef = useRef(null);
  const isInView = useInView(counterRef, { once: true, margin: "-50px" });
  const count = useMotionValue(90);
  const rounded = useTransform(count, (latest) => `${Math.round(latest)}%`);

  useEffect(() => {
    if (isInView) {
      const controls = animate(count, 98, { duration: 1.5, ease: "easeOut" });
      return controls.stop;
    }
  }, [isInView, count]);

  // --- SLIDER TIMER LOGIC ---
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length);
    }, 2500); 
    return () => clearInterval(timer);
  }, []);

  return (
    <section 
      className={`relative w-full top-0 bg-white z-50 pb-24 px-4 md:px-8 ${sans.className}`}
      onMouseEnter={() => setCursorType('default')}
    >
      
      <div className="max-w-[1400px] mx-auto flex flex-col gap-6">
        
        {/* ======================= ROW 1 ======================= */}
        {/* 3 Columns Layout */}
        <div className="w-full grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* COLUMN 1: SLIDER CARD (min-h-[350px]) */}
          <div className="col-span-1 relative bg-gray-900 rounded-sm overflow-hidden min-h-[350px] group hover:shadow-lg transition-shadow duration-300">
  {/* 1. Background Image */}
  <Image
    src="/23.jpg"
    alt="background"
    fill
    // Changed opacity-80 to opacity-100 so the image is clearer under the overlay, adjust as needed
    className="object-cover opacity-100 group-hover:scale-100 transition-transform duration-700 z-0"
  />

  {/* 2. NEW: Radial Gradient Overlay (z-10) */}
  {/* This sits on top of the image. Adjust the rgba alpha values (0.9 and 0) to control intensity. */}
  <div
    className="absolute inset-0 z-10 pointer-events-none"
    style={{
    // This applies the color evenly across the entire image
    backgroundColor: 'rgba(210, 159, 137, 0.4)'
  }}
  />

  {/* 3. Centered Small Card Wrapper (z-50) */}
  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50">
    {/* SMALL WHITE CARD */}
    <div className={`
        w-[220px] h-[140px]
        relative overflow-hidden rounded-xl
        bg-white shadow-2xl border border-white/40
        ${sans.className}
    `}>
      <AnimatePresence mode='popLayout'>
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          transition={{ duration: 0.4, ease: "easeInOut" }}
          className="absolute inset-0 p-5 flex flex-col justify-between z-10"
        >
          <div className="flex items-start justify-between">
            {slides[currentIndex].icons}
            <span className="text-gray-400 font-bold text-[10px] tracking-tight uppercase mt-1">
              {slides[currentIndex].label}
            </span>
          </div>
          <div className="mt-2">
            <h3 className="text-sm font-bold text-gray-900 mb-1 tracking-tight leading-tight">
              {slides[currentIndex].title}
            </h3>
            <p className="text-gray-500 text-[10px] font-medium leading-tight">
              {slides[currentIndex].desc}
            </p>
          </div>
        </motion.div>
      </AnimatePresence>
      <motion.div
        key={currentIndex}
        initial={{ width: "0%" }}
        animate={{ width: "50%" }}
        transition={{ duration: 3, ease: "linear" }}
        className="absolute  z-20"
      />
    </div>
  </div>
</div>

          {/* COLUMN 2: HORIZONTAL SPLIT (Partnership & Growth) */}
          {/* flex-row ensures they are side-by-side. h-full ensures they fill the column height. */}
          <div className="col-span-1 flex flex-row gap-6 h-full min-h-[350px]">
            
            {/* 2nd Item: Partnership */}
            <div className="bg-[#F9F9F9] rounded-sm p-6 flex flex-col items-center justify-center text-center gap-4 hover:shadow-lg transition-shadow duration-300 w-1/2 h-full">
              <h3 className="text-gray-900 font-semibold text-base">Partnership</h3>
              <div className="text-[#FF3E1A]">
                <Handshake size={32} strokeWidth={1.5} />
              </div>
              <div className="space-y-1">
                <span className="block text-3xl font-bold text-gray-900 tracking-tight">33+</span>
                <p className="text-gray-500 text-xs font-medium leading-tight">Joined our network</p>
              </div>
            </div>

            {/* 3rd Item: Growth */}
            <div className="bg-[#F9F9F9] rounded-sm p-6 flex flex-col items-center justify-center text-center gap-4 hover:shadow-lg transition-shadow duration-300 w-1/2 h-full">
              <h3 className="text-gray-900 font-semibold text-base">Growth</h3>
              <div className="text-[#FF3E1A]">
                <Rocket size={32} strokeWidth={1.5} />
              </div>
              <div className="space-y-1">
                <span className="block text-3xl font-bold text-gray-900 tracking-tight">128%</span>
                <p className="text-gray-500 text-xs font-medium leading-tight">Year over year</p>
              </div>
            </div>

          </div>

          {/* COLUMN 3: TOOLS (min-h-[350px]) */}
          <div className="col-span-1 bg-[#F9F9F9] rounded-sm p-10 relative flex flex-col items-center justify-center text-center gap-8 hover:shadow-lg transition-shadow duration-300 overflow-hidden min-h-[350px]">
            <div className="mt-4 space-y-4 max-w-md z-10 relative">
              <h3 className="text-3xl font-bold text-gray-900 tracking-tight">Tools & Integration</h3>
              <p className="text-gray-500 text-base">The latest and most advanced <br/> technologies and tools</p>
            </div>
            {/* Marquee */}
            <div className="w-full relative mt-4 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_20%,black_90%,transparent)]">
               <motion.div
                 className="flex gap-12 w-max"
                 animate={{ x: "-50%" }}
                 transition={{ 
                   duration: 20, 
                   ease: "linear", 
                   repeat: Infinity 
                 }}
               >
                 {[...tools, ...tools, ...tools, ...tools].map((Icon, index) => (
                    <div key={index} className="text-gray-300 flex items-center justify-center">
                       <Icon size={32} />
                    </div>
                 ))}
               </motion.div>
            </div>
          </div>

        </div>

        {/* ======================= ROW 2: BOTTOM SECTION (Unchanged) ======================= */}
        <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

           {/* 4. SATISFACTION RATE */}
           <div className="bg-[#F9F9F9] rounded-sm overflow-hidden group hover:shadow-lg transition-all duration-300 min-h-[350px] relative">
             <div className="absolute inset-0 z-0">
                <Image 
                  src="/22.jpg" 
                  alt="Cat in hoodie" 
                  fill 
                  className="object-cover transition-transform duration-500 scale-[1.15] translate-x-[30px] group-hover:translate-x-[-30px]"
                />
             </div>
             <div 
               ref={counterRef} 
               className="relative z-10 p-10 flex flex-col gap-4 items-start text-left h-full justify-center"
             >
               <h3 className="text-2xl font-semibold text-gray-900">Satisfaction Rate</h3>
               <motion.span className="text-[#FF3E1A] text-7xl font-bold tracking-tighter">
                 {rounded}
               </motion.span>
               <p className="text-gray-500 font-medium">From project feedback</p>
             </div>
           </div>

           {/* 5. FLEXIBLE & SCALABLE */}
           <div className="bg-[#F9F9F9] rounded-sm p-8 relative overflow-hidden flex flex-col justify-center gap-6 hover:shadow-lg transition-shadow duration-300 min-h-[350px]">
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
                 {[...Array(8)].map((_, i) => (
                    <div 
                      key={i}
                      className="absolute rounded-full border border-gray-300/40" 
                      style={{ width: `${(i + 1) * 80}px`, height: `${(i + 1) * 80}px` }}
                    />
                 ))}
              </div>
              <div className="flex gap-2 text-gray-400 absolute top-8 left-8 z-10">
                 <div className="w-5 h-5 border border-current rounded-full" />
                 <div className="w-5 h-5 border border-current" />
                 <div className="w-5 h-5 border border-current rotate-45" />
              </div>
              <div className="relative z-10 mt-auto">
                 <h3 className="text-[#FF3E1A] text-2xl font-bold mb-2">Flexible & Scalable</h3>
                 <p className="text-gray-600 text-sm leading-relaxed">
                   Easily adjust your service level as your business grows.
                 </p>
              </div>
              <div className="absolute inset-0 z-0 opacity-10 md:opacity-100 mix-blend-multiply pointer-events-none">
                 <Image src="/21.jpg" alt="Sketch" fill className="object-cover" />
              </div>
           </div>

           {/* 6. DEDICATED ASSISTANCE */}
           <div className="relative bg-gray-900 rounded-sm overflow-hidden min-h-[350px] group hover:shadow-lg transition-shadow duration-300">
              <Image 
                src="/24.jpg" 
                alt="Support Agent" 
                fill 
                className="object-cover opacity-80 group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 w-full p-8 flex flex-col gap-3">
                 <div className="flex gap-1 text-white mb-1">
                    {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="white" stroke="none" />)}
                 </div>
                 <h3 className="text-white text-2xl font-bold">Dedicated Assistance</h3>
                 <div className="bg-[#FF3E1A] text-white text-xs font-bold px-3 py-1 rounded-full w-fit">
                   99.9% Uptime Guarantee
                 </div>
                 <p className="text-gray-300 text-xs leading-relaxed mt-2">
                    Round-the-clock expert support for uninterrupted service and reliability.
                 </p>
              </div>
           </div>

        </div>

      </div>
    </section>
  );
}