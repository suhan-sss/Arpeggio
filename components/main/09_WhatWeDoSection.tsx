'use client';

import { Inter } from "next/font/google";
import { useCursor } from '@/context/CursorContext'; 

const sans = Inter({ subsets: ['latin'] });

export default function WhatWeDoSection() {
  const { setCursorType } = useCursor();

  return (
    <section 
      className="relative w-full min-h-[100vh] bg-white z-50 flex flex-col justify-center px-6 md:px-20 py-20"
      onMouseEnter={() => setCursorType('default')}
    >
      
      {/* FIX: Changed 'ml-[-54px]' to 'md:ml-[-54px]' so it doesn't go off-screen on mobile. */}
      {/* Also reduced mt-[200px] to mt-32 for mobile. */}
      <div className="max-w-[1400px] w-full ml-0 md:ml-[-54px] mx-auto mt-32 md:mt-[200px]">
        
        {/* Big Headline */}
        <h1 className={`${sans.className} text-black text-[50px] md:text-[240px] font-extrabold leading-[1em] tracking-[-0.04em] text-left mb-10 break-words`}>
          what we do
        </h1>
        
        {/* Subtext */}
        <p className={`${sans.className} text-gray-500 text-3xl md:text-6xl font-medium max-w-7xl leading-tight`}>
          Perfectly aligned creative and production <br className="hidden md:block"/> expertise to increase digital impact.
        </p>
      </div>

    </section>
  );
}