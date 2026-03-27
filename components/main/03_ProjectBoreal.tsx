'use client';
import Image from "next/image";
import { Inter } from 'next/font/google';

const sans = Inter({ subsets: ['latin'] });

export default function ProjectBoreal() {
  
  return (
    <section 
      data-cursor="visit"
      className="sticky top-0 z-30 mt-[-220vh] w-full h-screen bg-black border-t border-white/10"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <Image src="/7.jpg" alt="Boreal VR" fill className="object-cover" />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Main Link */}
      <a href="./work/boreal-vr-headset#top" className="block w-full h-full relative z-10  md:cursor-none">
        <div className="flex flex-col w-full h-full px-6 md:px-[20px]">
          
          {/* FIX 1: Changed to 'flex-col' (vertical) for mobile, 'md:flex-row' (horizontal) for desktop.
              FIX 2: Adjusted margins for mobile (mt-24) vs desktop (mt-[120px]).
          */}
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between w-full mt-24 md:mt-[120px]">
            
            {/* FIX 3: Font size is now 'text-4xl' on mobile, 'md:text-[72px]' on desktop */}
            <h1 className={`${sans.className} text-4xl md:text-[72px] font-bold text-white leading-tight`}>
              Boreal VR Headset
            </h1>
            
            {/* FIX 4: Hidden the line on mobile (hidden), visible on desktop (md:block) */}
            <div className="hidden md:block flex-grow h-[1px] bg-white mx-[30px] opacity-50"></div>
            
            {/* FIX 5: Added margin-top on mobile so it doesn't overlap the H1 */}
            <h2 className={`${sans.className} text-xl md:text-[20px] font-bold text-white mt-2 md:mt-0`}>
              Nordvision
            </h2>
          </div>

          <div className="mt-2 md:mt-[10px]">
            {/* FIX 6: Made subtitle responsive too */}
            <h3 className={`${sans.className} text-xl md:text-[28px] font-medium text-white`}>
              VR Headset Product Design
            </h3>
          </div>

        </div>
      </a>
    </section>
  );
}