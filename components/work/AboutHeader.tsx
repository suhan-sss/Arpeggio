'use client';
import Link from 'next/link';
import { useState } from 'react';
import { Inter } from 'next/font/google';
import MenuOverlay from '@/components/hamburger';

const sans = Inter({ subsets: ['latin'] });

export default function AboutHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: 'WA', href: 'https://wa.me/1234567890' },
    { name: 'X', href: 'https://twitter.com/yourhandle' },
    { name: 'IG', href: 'https://instagram.com/yourhandle' },
    { name: 'LI', href: 'https://linkedin.com/in/yourprofile' },
    { name: 'EMAIL', href: 'mailto:hello@arpeggio.com' },
  ];

  return (
    <>
      <MenuOverlay isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />

      <header className={`fixed top-0 left-0 w-full h-[50px] z-[100] ${sans.className}`}>
        
        {/* --- 1. GLASS BACKGROUND --- */}
        <div 
           className="absolute inset-0 w-full h-full z-40 pointer-events-none bg-white/5 backdrop-blur-[20px] border-none shadow-none"
           style={{ 
             maskImage: 'linear-gradient(to bottom, black 85%, transparent 100%)',
             WebkitMaskImage: 'linear-gradient(to bottom, black 85%, transparent 100%)' 
           }}
        />

        {/* --- 2. NAV CONTENT --- */}
        <div 
          data-cursor="hover" 
          // FIX 1: Use 'flex justify-between' for Mobile (Left/Right layout)
          //        Use 'md:grid md:grid-cols-3' for Desktop (Left/Center/Right layout)
          className="relative z-50 flex justify-between md:grid md:grid-cols-3 items-center px-6 md:px-12 h-full pointer-events-auto"
        >
          
          {/* LEFT: NAV LINKS (HIDDEN ON MOBILE) */}
          {/* FIX 2: 'hidden' on mobile removes it from the flex flow, so Logo becomes first item */}
          <div className="hidden md:flex justify-start text-[#FF3E1A] font-400 text-sm md:text-xl tracking-widest space-x-2 md:space-x-4 mix-blend-difference">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                target="_blank" 
                rel="noopener noreferrer"
                className="hover:text-white transition duration-300  md:cursor-none"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* MIDDLE: LOGO */}
          {/* FIX 3: 'justify-start' for Mobile (Left align), 'md:justify-center' for Desktop (Center align) */}
          <div className="flex justify-start md:justify-center mix-blend-difference">
            <Link href="/" className="cursor-pointer">
              <span className="text-[#FF3E1A] text-2xl md:text-3xl font-bold  md:cursor-none">
                Arpeggio®
              </span>
            </Link>
          </div>

          {/* RIGHT: MENU BUTTON */}
          <div className="flex justify-end mix-blend-difference">
            <button 
              onClick={() => setIsMenuOpen(true)}
              className="flex flex-col justify-center gap-[4px] md:gap-[4px] hover:gap-[8px] md:hover:gap-[16px] transition-all duration-300 w-12 md:w-20 h-auto min-h-[32px] p-1 md:p-2 group  md:cursor-none items-end"
            >
              <div className="w-full h-[3px] bg-[#FF3E1A]" />
              <div className="w-full h-[3px] bg-[#FF3E1A]" />
            </button>
          </div>

        </div>
      </header>
    </>
  );
}