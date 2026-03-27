'use client';

import { Inter } from "next/font/google";
import { useCursor } from '@/context/CursorContext'; 

const sans = Inter({ subsets: ['latin'] });

export default function ServicesSectionOne() {
  const { setCursorType } = useCursor();

  return (
    <section 
      className="relative w-full bg-white z-50 px-6 md:px-20 pb-20"
      onMouseEnter={() => setCursorType('default')}
    >
      
      <div className="max-w-[1400px] w-full mx-auto flex flex-col">

        {/* --- SERVICE 01: BRANDING --- */}
        <div className="py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            
            {/* Col 1: Title */}
            {/* FIX 1: Changed ml-[-54px] to ml-0 lg:ml-[-54px] */}
            <div className="lg:col-span-4 flex items-start gap-2 ml-0 lg:ml-[-54px]">
              <span className={`${sans.className} text-[#FF3E1A] mt-[-16px] font-medium text-lg`}>{`{01}`}</span>
              <h2 className={`${sans.className} text-black text-4xl md:text-5xl font-medium leading-none -mt-2`}>
                Branding —
              </h2>
            </div>

            {/* Col 2: Description */}
            <div className="lg:col-span-5 flex items-start">
              {/* FIX 2: Added 'hidden lg:block' to hide the vertical line on mobile (saves space) */}
              <div className="hidden lg:block w-[1px] h-[190px] bg-gray-300 mx-[40px] shrink-0"></div>
              
              {/* FIX 3: Adjusted margin for mobile text flow */}
              <p className={`${sans.className} text-gray-500 text-xl md:text-2xl lg:ml-[-10px] mt-0 lg:mt-[-10px] leading-relaxed`}>
                From strategy to execution, we create authentic brand experiences that connect with your audience and foster lasting relationships
              </p>
            </div>

            {/* Col 3: List */}
            {/* FIX 4: Changed mr-[-44px] to mr-0 lg:mr-[-44px] */}
            <div className="lg:col-span-3 flex flex-col items-start lg:items-end gap-2 mt-4 lg:mt-[-6] mr-0 lg:mr-[-44px]">
              {['Brand Strategy', 'Brand Identity', 'Visual Identity', 'Style Foundation', 'Art Direction', 'Brand Guidelines'].map((item, i) => (
                <span key={i} className={`${sans.className} text-black text-lg md:text-xl leading-snug`}>
                  {item}
                </span>
              ))}
            </div>

          </div>
        </div>
        
        <hr className="w-full"/>

        {/* --- SERVICE 02: DIGITAL --- */}
        <div className="py-16 md:mb-[-75px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            
            {/* Col 1: Title */}
            {/* FIX 5: Changed ml-[-54px] to ml-0 lg:ml-[-54px] */}
            <div className="lg:col-span-4 flex items-start gap-2 ml-0 lg:ml-[-54px]">
              <span className={`${sans.className} text-[#FF3E1A] mt-[-16px] font-medium text-lg`}>{`{02}`}</span>
              <h2 className={`${sans.className} text-black text-4xl md:text-5xl font-medium leading-none -mt-2`}>
                Digital —
              </h2>
            </div>

            {/* Col 2: Description */}
            <div className="lg:col-span-5 flex items-center">
              {/* FIX 6: Added 'hidden lg:block' */}
              <div className="hidden lg:block w-[1px] h-[140px] bg-gray-300 mx-[40px] mt-[-64px] shrink-0"></div>
              <p className={`${sans.className} text-gray-500 text-xl md:text-2xl lg:ml-[-10px] mt-0 lg:mt-[-70px] leading-relaxed`}>
                We combine strategic thinking with creative design to deliver digital solutions that enhance user experience and drive engagement.
              </p>
            </div>

            {/* Col 3: List */}
            {/* FIX 7: Changed mr-[-44px] to mr-0 lg:mr-[-44px] */}
            <div className="lg:col-span-3 flex flex-col items-start lg:items-end gap-2 mt-4 mr-0 lg:mr-[-44px] lg:mt-[-6]">
              {['Digital Strategy', 'UX Design', 'Concept Design', 'Website & Mobile Design', 'User Testing', 'Motion Design'].map((item, i) => (
                <span key={i} className={`${sans.className} text-black text-lg md:text-xl leading-snug`}>
                  {item}
                </span>
              ))}
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}