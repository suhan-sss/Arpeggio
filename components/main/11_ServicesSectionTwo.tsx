'use client';

import { Inter, Playfair_Display } from "next/font/google";
import { useCursor } from '@/context/CursorContext'; 

const sans = Inter({ subsets: ['latin'] });
const serif = Playfair_Display({ 
  subsets: ["latin"], 
  weight: ["400", "500"] 
});

export default function ServicesSectionTwo() {
  const { setCursorType } = useCursor();

  return (
    <section 
      className="relative w-full bg-white z-50 px-6 md:px-20 pb-20"
      onMouseEnter={() => setCursorType('default')}
    >
      
      <div className="max-w-[1400px] w-full mx-auto flex flex-col">

        {/* --- SERVICE 03: DEVELOPMENT --- */}
        <div className="border-t border-gray-200 py-16 md:py-16 mb-[-10px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            
            {/* Col 1: Title */}
            {/* FIX 1: Changed ml-[-54px] to ml-0 lg:ml-[-54px] */}
            <div className="lg:col-span-4 flex items-start gap-2 ml-0 lg:ml-[-54px]">
              <span className={`${sans.className} mt-[-16px] text-[#FF3E1A] font-medium text-lg`}>{`{03}`}</span>
              <h2 className={`${sans.className} text-black text-4xl md:text-5xl font-medium leading-none -mt-2`}>
                Development —
              </h2>
            </div>

            {/* Col 2: Description */}
            <div className="lg:col-span-5 flex items-start">
              {/* FIX 2: Added 'hidden lg:block' */}
              <div className="hidden lg:block w-[1px] h-[100px] bg-gray-300 mx-[40px] shrink-0"></div>
              
              {/* FIX 3: Adjusted margins for mobile */}
              <p className={`${sans.className} text-gray-500 text-xl md:text-2xl mt-0 lg:mt-[-10px] ml-0 lg:ml-[-10px] leading-relaxed`}>
                Using cutting-edge technology, we build robust and scalable solutions that bring your digital vision to reality.
              </p>
            </div>

            {/* Col 3: List */}
            {/* FIX 4: Changed mr-[-44px] to mr-0 lg:mr-[-44px] */}
            <div className="lg:col-span-3 flex flex-col items-start lg:items-end gap-2 mt-4 lg:mt-[-6] mr-0 lg:mr-[-44px]">
              {['Full Stack Development', 'Framer Development', 'Website Development', 'CMS Integration', 'SEO Optimization', 'UI/UX Check'].map((item, i) => (
                <span key={i} className={`${sans.className} text-black text-lg md:text-xl leading-snug`}>
                  {item}
                </span>
              ))}
            </div>

          </div>
        </div>


        {/* --- BOTTOM CTA FOOTER --- */}
        {/* FIX 5: Changed h-[50vh] to h-auto min-h-[50vh] so content doesn't get cut off on small screens if it stacks */}
        <div className="h-auto min-h-[50vh] border-t border-gray-200 pt-20 md:pt-32 pb-10 flex items-center justify-center">
          <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-10 text-center md:text-left">
            
            {/* Question (Serif) */}
            <h3 className={`${serif.className} text-3xl md:text-4xl text-gray-400 italic`}>
              Ready to create?
            </h3>

            {/* Vertical Line Divider (Hidden on mobile) */}
            <div className="hidden md:block w-[1px] h-[50px] bg-gray-300"></div>

            {/* Links (Stacked on mobile, row on desktop) */}
            <div className="flex flex-col sm:flex-row gap-8 items-center">
              {/* Link 1 */}
              <a 
                href="#" 
                className={`${sans.className} text-black text-xl md:text-2xl font-medium relative group hover:text-[#FF3E1A] transition-colors duration-300`}
              >
                view our work
                <span className="absolute left-0 bottom-0 w-[20px] h-[3px] bg-[#FF3E1A] group-hover:w-full transition-all duration-300"></span>
              </a>

              {/* Link 2 */}
              <a 
                href="#" 
                className={`${sans.className} text-black text-xl md:text-2xl font-medium relative group hover:text-[#FF3E1A] transition-colors duration-300`}
              >
                explore plans
                 <span className="absolute left-0 bottom-0 w-[20px] h-[3px] bg-[#FF3E1A] group-hover:w-full transition-all duration-300"></span>
              </a>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}