'use client';

import { Inter } from 'next/font/google';
import { useCursor } from '@/context/CursorContext'; 

const sans = Inter({ subsets: ['latin'] });

export default function AchievementsSection() {
  const { setCursorType } = useCursor();

  return (
    <section 
      className="relative w-full min-h-screen bg-black z-50 flex flex-col items-start"
      onMouseEnter={() => setCursorType('default')}
    >
      
      {/* FIX 1: Changed mt-[200px] to mt-32 for mobile (200px is too big for phones) */}
      <div className="flex flex-col mt-32 md:mt-[200px] px-7 md:px-[28px] w-full max-w-[1800px]">
        
        {/* --- TOP ROW --- */}
        {/* FIX 2: Changed to 'flex-col' (stack) for mobile, 'md:flex-row' (line) for desktop */}
        <div className="flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-0">
          
          <div className="flex items-center">
            {/* Red Circle Icon */}
            <div className="w-4 h-4 rounded-full border-[3px] border-[#FF3E1A] shrink-0" />
            
            {/* H1: Our Achievements */}
            <h1 className={`${sans.className} ml-[20px] text-[28px] md:text-[36px] text-[rgb(192,192,192)] font-medium whitespace-nowrap`}>
              Our achievements
            </h1>
          </div>

          {/* Vertical Line (Hidden on mobile, visible on desktop) */}
          <div className="hidden md:block h-[40px] w-[1px] bg-white mx-[20px]"></div>

          {/* P: Metrics & Milestones */}
          {/* FIX 3: Removed 'w-full' wrapper that was forcing full width on mobile */}
          <p className={`${sans.className} text-[16px] text-gray-500 mt-2 md:mt-0`}>
            metrics & milestones
          </p>

        </div>
        
        {/* --- THE HR --- */}
        <div className="w-full mt-5 mb-10">
           <hr className="border-t border-white opacity-20 w-full" />
        </div>

        {/* --- GAP --- */}
        <div className="mt-[30px]" />

        {/* --- HEADLINES --- */}
        {/* FIX 4: Reduced mobile text size to 'text-4xl' (approx 36px) so it doesn't overflow */}
        <div className="max-w-full">
          <h2 className={`${sans.className} text-4xl md:text-[66px] font-bold text-white leading-tight md:leading-none break-words`}>
            Behind every statistic pulses a
          </h2>
          <h3 className={`${sans.className} text-4xl md:text-[66px] font-bold text-white leading-tight md:leading-none mt-2 md:mt-0`}>
            human story
          </h3>
        </div>

        {/* --- GAP --- */}
        <div className="mt-[40px]" />

        {/* --- SUB-HEADLINE --- */}
        <p className={`${sans.className} text-[20px] md:text-[32px] text-[rgb(192,192,192)] max-w-full leading-snug`}>
          Transforming industries, pixel by perfect pixel
        </p>

      </div>

    </section>
  );
}