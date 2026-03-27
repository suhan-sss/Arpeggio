'use client';

import Image from "next/image";
import { Inter, Playfair_Display } from "next/font/google";
import { useCursor } from '@/context/CursorContext'; // Import Context

// Define fonts locally for this component
const sans = Inter({ subsets: ['latin'] });
const serif = Playfair_Display({ 
  subsets: ["latin"], 
  weight: ["400", "500"] 
});

export default function ProjectCampaign() {
  // 1. Get Global Cursor Control
  const { setCursorType } = useCursor();

  return (
    <section 
      // LAYOUT:
      // relative: Scrolls naturally.
      // z-10: Standard content layer (same as Page 7).
      className="relative w-full min-h-screen bg-black z-50 flex items-center justify-center py-20 px-6 md:px-20"
      
      // CURSOR:
      // Ensure the Global Red Dot is visible (resets if coming from a 'VISIT' section)
      onMouseEnter={() => setCursorType('default')}
    >
      
      {/* Max Width Container */}
      <div className="max-w-[1400px] w-full grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center">

        {/* --- LEFT COLUMN: IMAGE & BUTTON --- */}
        <div className="relative w-[650px] h-[500px] ml-[-51px] group hidden lg:block">
          <Image 
            src="/9.jpg" 
            alt="Woman in VR" 
            fill 
            className="object-cover"
          />
          
          {/* "Watch Reel" Button Overlay */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="px-10 py-4 md:px-14 md:py-6 bg-white/20 backdrop-blur-md rounded-full border border-white/30 transition-colors duration-300 text-white hover:text-[#FF3E1A]  md:cursor-none">
              <span className={`${sans.className} text-3xl md:text-5xl font-bold lowercase tracking-tight drop-shadow-md`}>
                watch reel
              </span>
            </div>
          </div>
        </div>
        
        {/* Mobile Image Fallback */}
        <div className="relative w-full aspect-[4/3] lg:hidden group">
           <Image src="/9.jpg" alt="Woman in VR" fill className="object-cover" />
           <div className="absolute inset-0 flex items-center justify-center">
              <div className="px-8 py-3 bg-white/20 backdrop-blur-md rounded-full border border-white/30 text-white hover:text-[#FF3E1A]  md:cursor-none">
                <span className={`${sans.className} text-2xl font-bold lowercase`}>watch reel</span>
              </div>
           </div>
        </div>


        {/* --- RIGHT COLUMN: TEXT & STATS --- */}
        <div className="flex flex-row w-full h-full py-[20px]">

          {/* 1. Main Text Content */}
          <div className="flex flex-col justify-center flex-1">
            
            {/* Tagline Row */}
            <div className="flex items-center gap-3 mb-6">
              <div className="w-4 h-4 rounded-full border-[3px] border-[#FF3E1A]" />
              <span className={`${sans.className} text-sm md:text-base text-gray-300 uppercase tracking-wide`}>
                Best Integrated Campaign 2024
              </span>
            </div>

            {/* Title */}
            <h2 className={`${serif.className} text-4xl md:text-5xl text-white font-bold leading-tight mb-6`}>
              Boreal VR <br /> Campaign
            </h2>

            {/* Description */}
            <p className={`${sans.className} text-gray-400 text-sm leading-relaxed mb-10 max-w-md`}>
              Arpeggio is thrilled to announce our triumph at the Canned Lynx, winning the award for our dynamic campaign with the renowned VR brand, Boreal.
            </p>

            {/* Link Button */}
            <div>
              <a 
                href="#" 
                //  md:cursor-none: Hides the white hand pointer so you only see the Red Dot
                className={`${sans.className} text-white text-2xl font-bold relative inline-block group transition-colors duration-300 hover:text-[#FF3E1A]  md:cursor-none`}
              >
                view project
                {/* Animated Red Underline */}
                <span className="absolute left-0 bottom-[-5px] w-[20px] h-[3px] bg-[#FF3E1A] transition-all duration-300 group-hover:w-full"></span>
              </a>
            </div>
          </div>


          {/* 2. Vertical Divider Line */}
          <div className="hidden md:block relative w-[1px] bg-white/20 h-[340px] mt-[64px] ml-[20px] mr-[40px]"></div>

          {/* 3. Stats Sidebar */}
          <div className="hidden md:flex flex-col justify-start gap-16 pt-12 min-w-[120px]">
            {/* Stat 1 */}
            <div>
              <p className={`${sans.className} text-xs text-gray-400 mt-[64px] uppercase tracking-widest mb-2 leading-relaxed`}>
                Customer <br /> Engagement
              </p>
              <p className={`${sans.className} text-5xl text-gray-400 font-bold`}>
                35%
              </p>
            </div>

            {/* Stat 2 */}
            <div>
              <p className={`${sans.className} text-xs text-gray-400 uppercase tracking-widest mb-2 leading-relaxed`}>
                Revenue <br /> Growth
              </p>
              <p className={`${sans.className} text-5xl font-bold text-gray-400`}>
                24%
              </p>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}