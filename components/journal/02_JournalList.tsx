'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';

const article = {
  id: 1,
  date: "Wednesday, February 26, 2025",
  author: "Flavio Montanari",
  title: "The Evolution of Micro-Interactions",
  subtitle: "Small animations, big impact: how subtle movements shape user experience",
  description: "Digital experiences are becoming increasingly nuanced, with micro-interactions playing a crucial role in how users engage with interfaces. These tiny, purposeful animations do more than just delight—they provide essential feedback, guide user behavior, and create memorable experiences that keep users coming back.",
  imageSrc: "/29.jpg", 
  link: "/journal/the-evolution-of-micro-interactions"
};

export default function JournalList() {
  function setCursorType(_arg0: string): void {
    throw new Error('Function not implemented.');
  }

  return (
    // PADDING: Standardized mobile padding
    <section className="w-full px-4 md:px-12 pb-12 md:pb-24 bg-white text-[#1a1a1a]">
      
      {/* FIX 1: Changed max-w-[103%] to w-full to prevent horizontal scroll */}
      <div className="w-full mx-auto md:cursor-none">
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <Link 
            href={article.link}
            // CARD HEIGHT: h-[85vh] mobile / h-[95vh] desktop
            className="block group relative w-full h-[85vh] md:h-[95vh] overflow-hidden md:cursor-none shadow-xl bg-black rounded-sm"
            // 3. REPEAT FOR THE SECOND CARD
            onMouseEnter={() => setCursorType('visit')}
            onMouseLeave={() => setCursorType('default')} 
          >
            
            {/* 1. BACKGROUND IMAGE */}
            <div className="absolute inset-0 w-full h-full z-0 bg-black">
              <Image
                src='/29.jpg'
                alt={article.title}
                fill
                className="object-cover transition-all duration-700 ease-out 
                           opacity-70 md:opacity-100
                           group-hover:scale-105 md:group-hover:blur-xl md:group-hover:opacity-60"
                priority
              />
            </div>

            {/* 2. CONTENT LAYER */}
            <div className="absolute inset-0 p-6 md:p-16 flex flex-col justify-between z-10">
              
              {/* --- TOP BAR: Date & Author --- 
                  MOBILE: Visible by default (opacity-100)
                  DESKTOP: Hidden initially (md:opacity-0), reveals on hover
              */}
              <div className="w-full transform transition-all duration-500 ease-out 
                              opacity-100 translate-y-0
                              md:opacity-0 md:-translate-y-4 md:group-hover:translate-y-0 md:group-hover:opacity-100">
                <div className="flex flex-col md:flex-row md:justify-between md:items-center text-white/90 font-mono text-xs md:text-base mb-2 gap-1 md:gap-0">
                   <span>{article.date}</span>
                   <span>Written by {article.author}</span>
                </div>
                {/* Horizontal Line */}
                <div className="w-full border-b border-white/40"></div>
              </div>

              {/* --- MIDDLE: Title & Subtitle --- */}
              <div className="w-full max-w-5xl mt-auto md:mt-0 md:mb-auto pt-6 md:pt-12 transition-transform duration-700 md:group-hover:-translate-y-4">
                <h2 className="text-3xl md:text-5xl font-bold leading-tight mb-3 md:mb-4 text-white drop-shadow-lg">
                  {article.title}
                </h2>
                <p className="text-lg md:text-2xl font-light text-white/90 drop-shadow-md leading-snug">
                  {article.subtitle}
                </p>
              </div>

              {/* --- BOTTOM SECTION --- 
                  MOBILE: Visible by default
                  DESKTOP: Hidden initially, reveals on hover
              */}
              <div className="w-full flex items-end justify-between mt-4 md:mt-auto">
                <div className="max-w-4xl transform transition-all duration-500 ease-out delay-100 
                                opacity-100 translate-y-0
                                md:opacity-0 md:translate-y-8 md:group-hover:translate-y-0 md:group-hover:opacity-100">
                  {/* FIX 2: Removed 'hidden md:block' so mobile users can read the intro */}
                  <p className="text-base md:text-xl text-white/80 md:text-white/90 font-light leading-relaxed line-clamp-3 md:line-clamp-none">
                    {article.description}
                  </p>
                </div>
              </div>

            </div>

          </Link>
        </motion.div>
      
      </div>
    </section>
  );
}