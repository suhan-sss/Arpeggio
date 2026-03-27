'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { useState } from 'react';

export default function WorkGridMercatoVespa() {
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
    // 'pb-24' provides final page spacing. 
    // Ensure the PREVIOUS component has 'pb-6' if you want a tight grid gap.
    <section className="w-full px-4 md:px-12 pb-24">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   
        {/* --- LEFT CARD: Mercato Diretto --- */}
        <div 
          className="relative w-full h-[65vh] md:h-[70vh] group overflow-hidden bg-gray-900"
          data-cursor="hover"
          onMouseEnter={() => setIsHoveredLeft(true)}
          onMouseLeave={() => setIsHoveredLeft(false)}
        >
          {/* Background Image */}
          <Image
            src="/work/6.jpg" 
            alt="Mercato Diretto"
            fill
            className="object-cover opacity-90 transition-transform duration-1000 ease-out group-hover:scale-105"
          />

          {/* Default Overlay (Visible Desktop / Hidden Mobile) */}
          <div className={`absolute inset-0 p-8 md:p-12 flex-col justify-end transition-opacity duration-500 
                           hidden md:flex 
                           ${isHoveredLeft ? 'opacity-0' : 'opacity-100'}`}>
            
            {/* Rubber Animation */}
            <motion.div 
              style={{ originX: 0.5, originY: 1 }} 
              initial={{ scaleX: 0.9 }} 
              animate={{ scaleX: isHoveredLeft ? 1.15 : 0.9 }} 
              transition={heavyRubber} 
              className="w-full border-t border-white/30 pt-6 flex justify-between items-end text-white"
            >
              <div>
                <p className="text-sm uppercase tracking-wider mb-2 opacity-80">Consorzio Produttori Locali</p>
                <h3 className="text-3xl md:text-5xl font-bold leading-none mb-1">Mercato Diretto</h3>
                <p className="text-lg opacity-80 font-light">Digital Marketplace Platform</p>
              </div>
              <span className="text-sm font-mono opacity-80 mb-1">July 19, 2024</span>
            </motion.div>
          </div>

          {/* Hover Overlay (Visible Mobile / Fade in Desktop) */}
          <div className="absolute inset-0 bg-black/60 p-8 md:p-12 flex flex-col justify-end transition-opacity duration-500 pointer-events-none
                          opacity-100 md:opacity-0 md:group-hover:opacity-100">
            
            <div className="max-w-xl mb-8 md:mb-12 relative z-10">
              <p className="text-xl md:text-3xl font-light leading-snug text-white">
                A digital marketplace that revolutionizes how local food producers and restaurants connect.
              </p>
            </div>
            
            <div className="w-full border-t border-white/60 pt-6 flex justify-between items-end text-white relative z-10">
              <div>
                <p className="text-sm uppercase tracking-wider mb-2 ">Consorzio Produttori Locali</p>
                <h3 className="text-3xl md:text-5xl font-bold leading-none mb-1">Mercato Diretto</h3>
                <p className="text-lg opacity-80 font-light">Digital Marketplace Platform</p>
              </div>
              <span className="text-sm font-mono opacity-80 mb-1">July 19, 2024</span>
            </div>
          </div>
        </div>


        {/* --- RIGHT CARD: Vespa Stories --- */}
        <div 
          className="relative w-full h-[65vh] md:h-[70vh] group overflow-hidden bg-gray-900"
          data-cursor="hover"
          onMouseEnter={() => setIsHoveredRight(true)}
          onMouseLeave={() => setIsHoveredRight(false)}
        >
          {/* Background Image */}
          <Image
            src="/work/7.jpg" 
            alt="Vespa Stories"
            fill
            className="object-cover opacity-90 transition-transform duration-1000 ease-out group-hover:scale-105"
          />

          {/* Default Overlay (Visible Desktop / Hidden Mobile) */}
          <div className={`absolute inset-0 p-8 md:p-12 flex-col justify-end transition-opacity duration-500 
                           hidden md:flex 
                           ${isHoveredRight ? 'opacity-0' : 'opacity-100'}`}>
            
            {/* Rubber Animation */}
            <motion.div 
              style={{ originX: 0.5, originY: 1 }} 
              initial={{ scaleX: 0.9 }} 
              animate={{ scaleX: isHoveredRight ? 1.15 : 0.9 }} 
              transition={heavyRubber} 
              className="w-full border-t border-white/30 pt-6 flex justify-between items-end text-white"
            >
              <div>
                <p className="text-sm uppercase tracking-wider mb-2 opacity-80">Vespa Tours Milano</p>
                <h3 className="text-3xl md:text-5xl font-bold leading-none mb-1">Vespa Stories</h3>
                <p className="text-lg opacity-80 font-light">Tourism Platform Design</p>
              </div>
              <span className="text-sm font-mono opacity-80 mb-1">June 11, 2024</span>
            </motion.div>
          </div>

          {/* Hover Overlay (Visible Mobile / Fade in Desktop) */}
          <div className="absolute inset-0 bg-black/60 p-8 md:p-12 flex flex-col justify-end transition-opacity duration-500 pointer-events-none
                          opacity-100 md:opacity-0 md:group-hover:opacity-100">
            
            <div className="max-w-xl mb-8 md:mb-12 relative z-10">
              <p className="text-xl md:text-3xl font-light leading-snug text-white">
                A digital platform that transforms traditional Vespa tours into curated urban adventures.
              </p>
            </div>
            
            <div className="w-full border-t border-white/60 pt-6 flex justify-between items-end text-white relative z-10">
              <div>
                <p className="text-sm uppercase tracking-wider mb-2">Vespa Tours Milano</p>
                <h3 className="text-3xl md:text-5xl font-bold leading-none mb-1">Vespa Stories</h3>
                <p className="text-lg opacity-80 font-light">Tourism Platform Design</p>
              </div>
              <span className="text-sm font-mono opacity-80 mb-1">June 11, 2024</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}