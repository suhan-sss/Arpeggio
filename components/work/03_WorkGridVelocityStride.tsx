'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { useState } from 'react';

export default function WorkGridVelocityStride() {
  const [isHoveredLeft, setIsHoveredLeft] = useState(false);
  const [isHoveredRight, setIsHoveredRight] = useState(false);

  // PHYSICS: HEAVY & SMOOTH RUBBER
  const heavyRubber = {
    type: "spring",
    stiffness: 50,  
    damping: 20,    
    mass: 2.5       
  };

  return (
    <section className="w-full px-4 md:px-12 pb-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* --- LEFT CARD: Velocity Motors (Video) --- */}
        <div 
          className="relative w-full h-[65vh] md:h-[70vh] group overflow-hidden bg-gray-900"
          data-cursor="hover"
          onMouseEnter={() => setIsHoveredLeft(true)}
          onMouseLeave={() => setIsHoveredLeft(false)}
        >
          <video
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover opacity-90 transition-transform duration-1000 ease-out group-hover:scale-105"
          >
            <source src="/work/my-video.mp4" type="video/mp4" />
          </video>

          {/* Default Overlay (Visible Desktop / Hidden Mobile) */}
          <div className={`absolute inset-0 p-8 md:p-12 flex-col justify-end transition-opacity duration-500 
                           hidden md:flex 
                           ${isHoveredLeft ? 'opacity-0' : 'opacity-100'}`}>
            
            {/* Left Card Animation (Rubber Line) */}
            <motion.div 
              style={{ originX: 0.5, originY: 1 }} 
              initial={{ scaleX: 0.9 }} 
              animate={{ scaleX: isHoveredLeft ? 1.15 : 0.9 }} 
              transition={heavyRubber} 
              className="w-full border-t border-white/30 pt-6 flex justify-between items-end text-white"
            >
              <div>
                <p className="text-sm uppercase tracking-wider mb-2 opacity-80">Velocity Motors Group</p>
                <h3 className="text-3xl md:text-5xl font-bold leading-none mb-1">Velocity Motors</h3>
                <p className="text-lg opacity-80 font-light">Automotive Website Revamp</p>
              </div>
              <span className="text-sm font-mono opacity-80 mb-1">October 14, 2024</span>
            </motion.div>
          </div>

          {/* Hover Overlay (Visible Mobile / Fade in Desktop) */}
          <div className="absolute inset-0 bg-black/60 p-8 md:p-12 flex flex-col justify-end transition-opacity duration-500 pointer-events-none
                          opacity-100 md:opacity-0 md:group-hover:opacity-100">
            
            <div className="max-w-xl mb-8 md:mb-12 relative z-10">
              <p className="text-xl md:text-3xl font-light leading-snug text-white">
                A digital transformation that elevates the luxury car buying experience, bringing the showroom's sophistication to the screen.
              </p>
            </div>

            <div className="w-full border-t border-white/60 pt-6 flex justify-between items-end text-white relative z-10">
              <div>
                <p className="text-sm uppercase tracking-wider mb-2 text-[#FF3E1A]">Velocity Motors Group</p>
                <h3 className="text-3xl md:text-5xl font-bold leading-none mb-1">Velocity Motors</h3>
                <p className="text-lg opacity-80 font-light">Automotive Website Revamp</p>
              </div>
              <span className="text-sm font-mono opacity-80 mb-1">October 14, 2024</span>
            </div>
          </div>
        </div>


        {/* --- RIGHT CARD: Stride Apex (Image) --- */}
        <div 
          className="relative w-full h-[65vh] md:h-[70vh] group overflow-hidden bg-gray-900"
          data-cursor="hover"
          onMouseEnter={() => setIsHoveredRight(true)}
          onMouseLeave={() => setIsHoveredRight(false)}
        >
          <Image
            src="/work/3.jpg"
            alt="Stride Apex"
            fill
            className="object-cover opacity-90 transition-transform duration-1000 ease-out group-hover:scale-105"
          />

          {/* Default Overlay (Visible Desktop / Hidden Mobile) */}
          <div className={`absolute inset-0 p-8 md:p-12 flex-col justify-end transition-opacity duration-500 
                           hidden md:flex 
                           ${isHoveredRight ? 'opacity-0' : 'opacity-100'}`}>
             
            {/* Right Card Animation (Rubber Line) */}
            <motion.div 
              style={{ originX: 0.5, originY: 1 }} 
              initial={{ scaleX: 0.9 }} 
              animate={{ scaleX: isHoveredRight ? 1.15 : 0.9 }} 
              transition={heavyRubber} 
              className="w-full border-t border-white/30 pt-6 flex justify-between items-end text-white"
            >
              <div>
                <p className="text-sm uppercase tracking-wider mb-2 opacity-80">Stride Athletics</p>
                <h3 className="text-3xl md:text-5xl font-bold leading-none mb-1">Stride Apex</h3>
                <p className="text-lg opacity-80 font-light">Digital Product Design</p>
              </div>
              <span className="text-sm font-mono opacity-80 mb-1">October 11, 2024</span>
            </motion.div>
          </div>

          {/* Hover Overlay (Visible Mobile / Fade in Desktop) */}
          <div className="absolute inset-0 bg-black/60 p-8 md:p-12 flex flex-col justify-end transition-opacity duration-500 pointer-events-none
                          opacity-100 md:opacity-0 md:group-hover:opacity-100">
            
            <div className="max-w-xl mb-8 md:mb-12 relative z-10">
              <p className="text-xl md:text-3xl font-light leading-snug text-white">
                A digital ecosystem that transforms how athletes interact with their performance wear, creating a seamless connection.
              </p>
            </div>

            <div className="w-full border-t border-white/60 pt-6 flex justify-between items-end text-white relative z-10">
              <div>
                <p className="text-sm uppercase tracking-wider mb-2 text-[#FF3E1A]">Stride Athletics</p>
                <h3 className="text-3xl md:text-5xl font-bold leading-none mb-1">Stride Apex</h3>
                <p className="text-lg opacity-80 font-light">Digital Product Design</p>
              </div>
              <span className="text-sm font-mono opacity-80 mb-1">October 11, 2024</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}