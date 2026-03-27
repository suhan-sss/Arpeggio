'use client';

import { useState } from 'react';
import { Inter } from 'next/font/google';
import { motion, useScroll, useTransform } from 'framer-motion'; 
import MenuOverlay from './hamburger'; 

const sans = Inter({ subsets: ['latin'] });

export default function GlobalHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const { scrollY } = useScroll();
  const bgOpacity = useTransform(scrollY, [50, 250], [0, 1]);

  const navLinks = [
    { name: 'WA', href: '#' },
    { name: 'X', href: '#' },
    { name: 'IG', href: '#' },
    { name: 'LI', href: '#' },
    { name: 'EMAIL', href: '#' },
  ];

  return (
    <>
      <MenuOverlay isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />

      {/* FIX: Added 'z-[3000]' to ensure Hamburger is ALWAYS on top of the logo */}
      <header className={`fixed top-0 left-0 w-screen h-[60px] md:h-[50px] z-[3000] pointer-events-none overflow-hidden ${sans.className}`}>
        
        {/* GLASS LAYER (Hidden on Mobile) */}
        <motion.div 
            style={{ 
              opacity: bgOpacity,
              maskImage: 'linear-gradient(to bottom, black 85%, transparent 100%)',
              WebkitMaskImage: 'linear-gradient(to bottom, black 85%, transparent 100%)' 
            }}
            className="hidden md:block absolute inset-0 w-full h-full z-40 pointer-events-none bg-white/5 backdrop-blur-[20px]"
        />

        {/* NAV CONTENT */}
        <div 
          data-cursor="hover" 
          className="relative z-50 flex justify-end md:justify-between items-center px-4 md:px-12 h-full w-full max-w-[100vw] pointer-events-auto"
        >
          {/* LINKS (Desktop Only) */}
          <div className="hidden md:flex text-[#FF3E1A] font-400 text-sm md:text-xl tracking-widest space-x-2 md:space-x-4 mix-blend-difference">
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} className="hover:text-white transition duration-300  md:cursor-none">
                {link.name}
              </a>
            ))}
          </div>

          {/* HAMBURGER BUTTON */}
          <button 
            onClick={() => setIsMenuOpen(true)}
            className="flex flex-col justify-center items-end gap-[5px] md:gap-[4px] hover:gap-[16px] transition-all duration-300 w-22 h-full p-2 group  md:cursor-none mix-blend-difference"
          >
            <div className="w-6 md:w-full h-[2px] md:h-[3px] bg-[#FF3E1A]" />
            <div className="w-6 md:w-full h-[2px] md:h-[3px] bg-[#FF3E1A]" />
          </button>
        </div>
      </header>
    </>
  );
}