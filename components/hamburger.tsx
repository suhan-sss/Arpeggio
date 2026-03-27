'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Inter } from 'next/font/google';
import { X } from 'lucide-react';

const sans = Inter({ subsets: ['latin'] });

// --- DATA ---
const navLinks = [
  { title: "Home", href: "/" },
  { title: "About", href: "/about" },
  { title: "Work", href: "/work" },
  { title: "Membership", href: "/membership" },
  { title: "Journal", href: "/journal" },
  { title: "Contact", href: "/contact" },
];

const socialLinks = [
  { label: "WA", href: "https://wa.me/1234567890" },
  { label: "X", href: "https://x.com/yourhandle" },
  { label: "IG", href: "https://instagram.com/yourhandle" },
  { label: "LI", href: "https://linkedin.com/in/yourprofile" },
  { label: "EMAIL", href: "mailto:hello@arpeggio.com" },
];

export default function MenuOverlay({ 
  isOpen, 
  onClose 
}: { 
  isOpen: boolean; 
  onClose: () => void; 
}) {
  const [time, setTime] = useState("");
  
  // --- LOCK SCROLL ---
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  // --- CLOCK ---
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString('en-GB', { hour12: false }));
    };
    updateTime(); 
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: "-100%" }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: "-100%" }}
          transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 0.6] }}
          className={`fixed inset-0 z-[9999] bg-black/95 text-white ${sans.className} overflow-hidden cursor-none`}
        >
          
          {/* ================= HEADER ROW ================= */}
          
          {/* 1. SOCIAL LINKS (Top Left) */}
          <div className="absolute top-6 left-6 md:top-8 md:left-8 z-50 flex flex-wrap gap-4 md:gap-6 text-sm md:text-lg font-bold tracking-widest text-[#FF3E1A] max-w-[70%]">
            {socialLinks.map((item) => (
              <a 
                key={item.label} 
                href={item.href} 
                target="_blank" 
                rel="noopener noreferrer"
                className="hover:text-white transition-colors cursor-none"
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* 2. CLOSE BUTTON (Top Right) */}
          <button 
            onClick={onClose}
            className="absolute top-6 right-6 md:top-8 md:right-8 z-50 p-2 hover:rotate-360 transition-transform duration-500 cursor-none group"
          >
            <X size={32} strokeWidth={1.5} className="text-[#FF3E1A] group-hover:text-white transition-colors md:w-10 md:h-10" />
          </button>


          {/* ================= MAIN CONTENT ================= */}
          <div className="flex flex-col md:flex-row w-full h-full p-6 md:p-20 pt-24 md:pt-20">
            
            {/* LEFT COLUMN: INFO (Bottom Aligned) */}
            <div className="flex flex-col justify-end w-full md:w-1/2 h-auto md:h-full mb-8 md:mb-0 order-2 md:order-1">
              
              {/* LOCATION TEXT */}
              <div className="flex flex-col justify-center space-y-2 mb-8">
                <h2 className="text-2xl sm:text-3xl md:text-5xl font-medium leading-tight tracking-tight text-gray-300">
                  Based in <span className="text-[#FF3E1A] font-bold">Milano</span>,<br />
                  working remotely.
                </h2>
              </div>

              {/* CLOCK */}
              <div>
                <p className="text-5xl sm:text-6xl md:text-7xl font-mono tracking-tighter">
                  {time}
                </p>
                <p className="text-xs text-gray-500 mt-2 tracking-wide uppercase">
                  Current Time Zone (GMT+1)
                </p>
              </div>
            </div>

            {/* RIGHT COLUMN: NAV LINKS (Right Aligned) */}
            <div className="flex flex-col justify-center items-end w-full md:w-1/2 h-full gap-1 md:gap-4 order-1 md:order-2 mb-4 md:mb-0">
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.title}
                  initial={{ x: 50, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: 50, opacity: 0 }}
                  transition={{ delay: 0.1 + index * 0.05, duration: 0.5 }}
                >
                  <Link 
                    href={link.href}
                    onClick={onClose}
                    className="text-5xl sm:text-6xl md:text-[5.5rem] font-medium leading-none hover:text-[#FF3E1A] transition-colors tracking-tight text-right block cursor-none"
                  >
                    {link.title}
                  </Link>
                </motion.div>
              ))}

              {/* Footer Links (Under Nav) */}
              <div className="flex gap-4 text-xs md:text-sm text-gray-500 mt-4">
                 <Link href="/privacy" className="hover:text-white cursor-none">Privacy</Link>
                 <Link href="/terms" className="hover:text-white cursor-none">Terms</Link>
              </div>
            </div>

          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}