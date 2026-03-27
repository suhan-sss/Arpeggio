'use client';

import { Inter } from "next/font/google";
import { useCursor } from '@/context/CursorContext'; 

const sans = Inter({ subsets: ['latin'] });

export default function WhyChooseUsSection() {
  const { setCursorType } = useCursor();

  return (
    <section 
      className="relative w-full min-h-[50vh] bg-white z-50 px-6 md:px-0 py-24 flex flex-col"
      onMouseEnter={() => setCursorType('default')}
    >
      
      {/* FIX 1: Changed ml-[22px] to ml-0 md:ml-[22px] to prevent horizontal scroll on mobile */}
      <div className="max-w-[1400px] w-full mx-auto ml-0 md:ml-[22px] flex flex-col">
        
        {/* --- HEADER ROW --- */}
        <div className="w-full flex flex-col">
          
          {/* FIX 2: Changed mt-[-180px] to mt-0 md:mt-[-180px] so it doesn't hide under the previous section on mobile */}
          {/* Added flex-wrap just in case screen is very narrow */}
          <div className="flex flex-wrap items-center gap-4 md:gap-6 pb-8 mt-0 md:mt-[-180px]">
            
            {/* 1. Orange Ring Icon */}
            {/* FIX 3: Reset ml-[22px] to ml-0 on mobile */}
            <div className="w-4 h-4 md:w-5 md:h-5 ml-0 md:ml-[22px] rounded-full border-[4px] border-[#FF3E1A] shrink-0" />
            
            {/* 2. Title: Why Choose Us */}
            <h2 className={`${sans.className} text-gray-400 text-3xl md:text-4xl mr-0 md:mr-[-20px] font-medium tracking-tight whitespace-nowrap`}>
              Why Choose Us
            </h2>

            {/* 3. Vertical Divider */}
            <div className="w-[1px] h-[24px] md:h-[48px] bg-gray-300 mx-2 md:mx-4"></div>

            {/* 4. Small Tag: benefits */}
            <span className={`${sans.className} text-black text-sm md:text-base ml-0 md:ml-[-20px] font-medium lowercase`}>
              benefits
            </span>
          </div>

          {/* 5. Horizontal Divider Line */}
          <div className="w-[100%] md:w-[92%] mx-auto h-[1px] bg-gray-200 mb-10 md:mb-0"></div>
        </div>


        {/* --- MAIN HEADLINE CONTENT --- */}
        {/* FIX 4: Reset ml-[22px] to ml-0 for mobile alignment */}
        <div className="flex flex-col gap-6 ml-0 md:ml-[22px] md:gap-8">
          
          {/* Big Bold Headline */}
          {/* FIX 5: Adjusted mobile text size to 'text-4xl' to fit "Partnership" without breaking */}
          <h1 className={`${sans.className} text-black text-4xl sm:text-5xl md:text-[5vw] mt-0 md:mt-[-20px] font-bold leading-[1.1] md:leading-[0.95] tracking-tighter`}>
            Partnership, Not Just Projects
          </h1>
          
          {/* Sub-headline */}
          {/* FIX 6: Reset ml-[6px] to ml-0 */}
          <p className={`${sans.className} text-gray-400 ml-0 md:ml-[6px] text-xl md:text-[2vw] font-medium leading-[1.3] md:leading-[1.1] max-w-5xl tracking-tight`}>
            Skip the hiring maze - get an entire creative powerhouse ,<br className="hidden md:block" /> at your fingertips
          </p>
        </div>

      </div>
    </section>
  );
}