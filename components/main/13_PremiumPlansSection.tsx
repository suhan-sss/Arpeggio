'use client';

import Image from "next/image";
import { Inter } from "next/font/google";
import { useCursor } from '@/context/CursorContext';
import { motion } from 'framer-motion';

const sans = Inter({ subsets: ['latin'] });

// Motion-enabled Image component
const MotionImage = motion(Image);

export default function PremiumPlansSection() {
  const { setCursorType } = useCursor();

  return (
   <section
      // 👇 CHANGE 1: Reduced padding from 'md:px-20' to 'md:px-6'
      className="relative w-full min-h-[100vh] bg-white z-50 px-4 md:px-6 py-24 flex flex-col"
      onMouseEnter={() => setCursorType('default')}
    >
      
      {/* 👇 CHANGE 2: Changed max-w-[1500px] to max-w-[95%] */}
      <div className="max-w-[96%] w-full mx-auto flex flex-col">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          
          {/* --- COLUMN 1: Premium Plans --- */}
          <div className="relative w-full h-[700px] overflow-hidden bg-gray-100 group">
            
            {/* ANIMATED IMAGE 18 */}
            <MotionImage
              src="/18.jpg"
              alt="Hand holding Pro Plan card"
              fill
              className="object-cover"
              
              // --- UPDATED ANIMATION LOGIC ---
              initial={{ scale: 1.2 }}          // Default state (Zoomed In)
              whileInView={{ scale: 1 }}        // State when visible (Normal)
              whileHover={{ scale: 1.2 }}       // Hover state (Zoomed In)
              transition={{ duration: 1.5, ease: "easeOut" }} 
              
              // KEY CHANGE: once: false ensures it happens every time you scroll here
              viewport={{ once: false, amount: 0.2 }} 
            />

            <div className="absolute top-10 left-8 right-8 z-10 flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <div className="w-4 h-4 border-3 border-[#FF3E1A] bg-transparent shrink-0 rounded-full" />
                <h2 className={`${sans.className} text-black text-3xl md:text-4xl font-bold tracking-tight`}>
                  Premium Plans
                </h2>
              </div>
              <p className={`${sans.className} text-gray-500 text-lg md:text-xl leading-relaxed max-w-md`}>
                Monthly comprehensive package for unlimited creative opportunities
              </p>
            </div>
          </div>


          {/* --- COLUMN 2: Design Dashboard --- */}
          <div className="flex flex-col gap-10">
            <div className="flex flex-col items-center bg-gray-50 gap-6 text-center border pt-16 pb-16">
              <span className={`${sans.className} bg-white text-xs md:text-sm border rounded-full px-2 py-2 uppercase font-semibold`}>
                YOUR VISION — OUR CREATIVITY
              </span>
              <div className="flex items-center gap-4">
                <span className="text-[#FF3E1A] text-4xl">♡</span>
                <span className="text-black text-4xl font-bold">+</span>
                <span className="text-[#FF3E1A] text-3xl">🧱</span>
              </div>
              <h3 className={`${sans.className} text-xl text-gray-600 md:text-2xl font-bold leading-tight`}>
                Great ideas born <br /> on your terms
              </h3>
            </div>

            <div className="flex flex-col gap-10 h-full">
              {/* ADD 'group' TO THIS LINE BELOW */}
                  <div className="bg-[#FF3E1A] flex flex-col gap-2 h-[345px] justify-between overflow-hidden ">
                    
                    {/* Text Content */}
                    <div className="flex flex-col gap-3 text-center text-white mt-8">
                      <h3 className={`${sans.className} text-xl md:text-3xl font-bold leading-tight`}>
                        Design Dashboard
                      </h3>
                      <p className={`${sans.className} text-white/90 text-sm px-8 leading-relaxed`}>
                        Monitor progress and manage requests effortlessly
                      </p>
                    </div>
                    
                    {/* Dashboard Image */}
                    <div className="relative w-[90%] md:w-[85%] h-[300px] md:h-[350px] mx-auto rounded-lg translate-y-12 overflow-hidden group shadow-2xl">
                      <Image
                        src="/19.jpg"
                        alt="Design Dashboard Mockup"
                        fill
                        // Now 'group-hover' will work because the parent has 'group'
                        className="object-cover object-top transition-transform duration-700 ease-in-out group-hover:scale-[1.1]"
                      />
                    </div>
    
                  </div>
            </div>
          </div>


          {/* --- COLUMN 3: Affordable Pricing --- */}
          <div className="relative w-full h-[700px] overflow-hidden bg-gray-100 group">
            
            {/* ANIMATED IMAGE 20 */}
            <MotionImage
              src="/20.jpg"
              alt="Person sitting on a ledge"
              fill
              className="object-cover"
              
              // --- UPDATED ANIMATION LOGIC ---
              initial={{ scale: 1.2 }}          // Default state (Zoomed In)
              whileInView={{ scale: 1 }}        // State when visible (Normal)
              whileHover={{ scale: 1.2 }}       // Hover state (Zoomed In)
              transition={{ duration: 1.5, ease: "easeOut" }} 
              
              // KEY CHANGE: once: false ensures it happens every time you scroll here
              viewport={{ once: false, amount: 0.2 }} 
            />

            <div className="absolute bottom-10 left-8 right-8 z-10 flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full border-[5px] border-[#FF3E1A] mb-20 shrink-0" />
                <h2 className={`${sans.className} text-black text-3xl md:text-5xl font-bold tracking-tight`}>
                  Affordable Pricing
                </h2>
              </div>
              <p className={`${sans.className} text-gray-500 text-lg md:text-xl leading-relaxed max-w-md`}>
                Enjoy clear and predictable costs with consistent monthly rates
              </p>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}