'use client';
import { Inter } from 'next/font/google';
const sans = Inter({ subsets: ['latin'] });

export default function ProjectVideo() {
  return (
    <section 
      data-cursor="visit"
      className="sticky top-0 z-40 overflow-hidden w-full h-screen bg-white border-t border-white/10"
    >
      <div className="absolute inset-0 z-0 pointer-events-none">
        <video className="w-full h-full object-cover" autoPlay loop muted playsInline>
          <source src="/car-video.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-black/40" />
      </div>

      <a href="./work/project-video#top" className="block w-full h-full relative z-10  md:cursor-none">
        <div className="flex flex-col w-full h-full px-6 md:px-[20px]">
           
           {/* FIX: Stack vertically on mobile (flex-col), horizontal on desktop (md:flex-row) */}
           <div className="flex flex-col md:flex-row items-start md:items-center justify-between w-full mt-24 md:mt-[120px]">
            
            {/* FIX: Smaller font for mobile (text-4xl), large for desktop */}
            <h1 className={`${sans.className} text-4xl md:text-[72px] font-bold text-white leading-tight`}>
              Velocity Motors
            </h1>
            
            {/* FIX: Hide line on mobile */}
            <div className="hidden md:block flex-grow h-[1px] bg-white mx-[30px] opacity-50"></div>
            
            {/* FIX: Add margin top for spacing on mobile */}
            <h2 className={`${sans.className} text-xl md:text-[20px] font-bold text-white mt-2 md:mt-0`}>
              Velocity Group
            </h2>
          </div>
           
           <div className="mt-2 md:mt-[10px]">
            {/* FIX: Responsive subtitle size */}
            <h3 className={`${sans.className} text-xl md:text-[28px] font-medium text-white`}>
              Automotive Website Revamp
            </h3>
          </div>
        </div>
      </a>
    </section>
  );
}