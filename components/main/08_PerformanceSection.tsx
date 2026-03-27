'use client';

import { Inter } from "next/font/google";
import { useCursor } from '@/context/CursorContext'; // Import Context

const sans = Inter({ subsets: ['latin'] });

export default function PerformanceSection() {
  // 1. Get Global Cursor Control
  const { setCursorType } = useCursor();

  return (
    <section 
      // LAYOUT:
      // relative: Scrolls naturally.
      // z-10: Standard content layer.
      className="relative w-full min-h-screen bg-black z-50 flex flex-col justify-center py-24"
      
      // CURSOR:
      // Force the Red Dot to show (in case user scrolled from a 'Visit' section)
      onMouseEnter={() => setCursorType('default')}
    >
      
      <div className="max-w-[1600px] w-full mx-auto px-6 md:px-12 flex flex-col h-full justify-between">
        
        {/* --- 1. HEADER TITLE --- */}
        <div className="w-full flex justify-center mb-20">
          <h3 className={`${sans.className} text-gray-400 text-sm tracking-widest uppercase`}>
            Performance Snapshot
          </h3>
        </div>

        {/* --- 2. STATS GRID --- */}
        <div className="grid grid-cols-1 md:grid-cols-5 divide-y md:divide-y-0 md:divide-x divide-white/20 mb-32 md:mb-48">
          
          <div className="flex flex-col items-center justify-start px-4 py-8 md:py-0 text-center">
            <span className={`${sans.className} text-gray-500 text-xs md:text-sm uppercase tracking-wider mb-4 h-[40px] flex items-end`}>
              Projects <br /> Completed
            </span>
            <span className={`${sans.className} text-7xl md:text-8xl text-white/70 font-medium`}>67</span>
          </div>

          <div className="flex flex-col items-center justify-start px-4 py-8 md:py-0 text-center">
            <span className={`${sans.className} text-gray-500 text-xs md:text-sm uppercase tracking-wider mb-4 h-[40px] flex items-end`}>
              Clients Served <br /> Worldwide
            </span>
            <span className={`${sans.className} text-7xl md:text-8xl text-white/70 font-medium`}>43+</span>
          </div>

          <div className="flex flex-col items-center justify-start px-4 py-8 md:py-0 text-center">
            <span className={`${sans.className} text-gray-500 text-xs md:text-sm uppercase tracking-wider mb-4 h-[40px] flex items-end`}>
              Design Awards <br /> & Recognitions
            </span>
            <span className={`${sans.className} text-7xl md:text-8xl text-white/70 font-medium`}>12+</span>
          </div>

          <div className="flex flex-col items-center justify-start px-4 py-8 md:py-0 text-center">
            <span className={`${sans.className} text-gray-500 text-xs md:text-sm uppercase tracking-wider mb-4 h-[40px] flex items-end`}>
              Campaigns <br /> Launched
            </span>
            <span className={`${sans.className} text-7xl md:text-8xl text-white/70 font-medium`}>16+</span>
          </div>

          <div className="flex flex-col items-center justify-start px-4 py-8 md:py-0 text-center">
            <span className={`${sans.className} text-gray-500 text-xs md:text-sm uppercase tracking-wider mb-4 h-[40px] flex items-end`}>
              Colours Not <br /> Used in 2025
            </span>
            <span className={`${sans.className} text-7xl md:text-8xl text-white/70 font-medium`}>3</span>
          </div>

        </div>
      </div>


      {/* --- 3. BOTTOM ROW: PAC-MAN + MARQUEE --- */}
      <div className="max-w-[1600px] w-full mx-auto px-6 md:px-12 flex items-center ">
        
        {/* --- A. ANIMATED PAC-MAN (BITING) --- */}
        <div className="relative w-[64px] h-[64px] shrink-0">
          {/* Upper Jaw (Rotates Up) */}
          <div className="absolute inset-0 animate-bite-up">
            <img src="/0101.svg" alt="Pac 1" className="w-full h-full object-cover" />
          </div>
          
          {/* Lower Jaw (Rotates Down) */}
          <div className="absolute inset-0 animate-bite-down">
            <img src="/0101.svg" alt="Pac 2" className="w-full h-full object-cover" />
          </div>
        </div>


        {/* --- B. INFINITE SCROLLING MARQUEE --- */}
        <div 
          className="relative w-full flex overflow-hidden py-4"
          style={{
            maskImage: 'linear-gradient(to right, transparent, black 0%, black 95%, transparent)',
            WebkitMaskImage: 'linear-gradient(to right, transparent, black 0%, black 95%, transparent)',
          }}
        >
          {/* TRACK */}
          <div className="flex gap-16 md:gap-32 animate-infinite-scroll whitespace-nowrap items-center">
            
            {/* --- LOGO SET 1 --- */}
            {['10','11','12','13','14','15','16'].map((num, i) => (
                <div key={i} className="relative w-[120px] md:w-[164px] h-[40px] opacity-60 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-500">
                    <img src={`/${num}.svg`} alt={`Logo ${num}`} className="w-full h-full object-contain" />
                </div>
            ))}

            {/* --- LOGO SET 2 (Duplicate for Loop) --- */}
            {['10','11','12','13','14','15','16'].map((num, i) => (
                <div key={`dup-${i}`} className="relative w-[120px] md:w-[164px] h-[40px] opacity-60 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-500">
                    <img src={`/${num}.svg`} alt={`Logo ${num}`} className="w-full h-full object-contain" />
                </div>
            ))}

          </div>
        </div>
      </div>

      {/* --- CUSTOM CSS FOR ANIMATIONS --- */}
      <style jsx global>{`
        /* Infinite Scroll */
        @keyframes infinite-scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        .animate-infinite-scroll {
          animation: infinite-scroll 40s linear infinite;
        }

        /* Bottom Jaw Animation */
        @keyframes bite-down {
          0%, 100% { transform: rotate(-15deg); }   
          50% { transform: rotate(105deg); }       
        }
        .animate-bite-down {
          animation: bite-down 2s ease-in-out infinite;
        }

        /* Top Jaw Animation */
        @keyframes bite-up {
          0%, 100% { transform: rotate(105deg); }  
          50% { transform: rotate(-15deg); }       
        }
        .animate-bite-up {
          animation: bite-up 2s ease-in-out infinite;
        }
      `}</style>

    </section>
  );
}