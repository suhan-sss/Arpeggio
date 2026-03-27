'use client';

import { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Image from "next/image";
import { Inter, DM_Serif_Display } from 'next/font/google';

const sans = Inter({ subsets: ['latin'] });
const serif = DM_Serif_Display({ weight: '400', subsets: ['latin'] });

export default function HeroSection() {
  const { scrollY } = useScroll();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // =====================================================================
  //  📱 MOBILE ANIMATION CONTROLS (EDIT HERE FOR MOBILE ONLY)
  // =====================================================================
  const MOBILE = {
    // Background Image
    bgScale:      { start: 1, end: 1 },
    bgRadius:     { start: "0px", end: "0px" },

    // Grid Lines
    gridOpacity:  { start: 1, end: 0 },
    gridScale:    { start: 1, end: 0.5 },

    // Text (Left Column)
    textOpacity:  { start: 1, end: 0 },
    textY:        { start: 0, end: -30 },

    // LOGO MOVEMENT (The most important part)
    logoTop:      { start: "80%", end: "14px" },  // Start Bottom -> End Header Top
    logoLeft:     { start: "50%", end: "24px" },  // Start Center -> End Left
    logoX:        { start: "-15%", end: "0%" },   // Start Centered -> End Left Aligned
    logoY:        { start: "650%", end: "0%" },     // No Vertical offset needed on mobile
    logoScale:    { start: 1, end: 0.35 },        // Full Size -> Small Header Size
  };

  // =====================================================================
  //  💻 DESKTOP ANIMATION CONTROLS (EDIT HERE FOR DESKTOP ONLY)
  // =====================================================================
  const DESKTOP = {
    // Background Image
    bgScale:      { start: 1, end: 0.6 },
    bgRadius:     { start: "0px", end: "50px" },

    // Grid Lines
    gridOpacity:  { start: 1, end: 0 },
    gridScale:    { start: 1, end: 0.5 },

    // Text (Left Column)
    textOpacity:  { start: 1, end: 0 },
    textY:        { start: 0, end: -30 },

    // LOGO MOVEMENT
    logoTop:      { start: "82%", end: "-4px" },  // Start Bottom -> End Header Top
    logoLeft:     { start: "50%", end: "50%" },   // Start Center -> End Center
    logoX:        { start: "-50%", end: "-50%" }, // Always Centered
    logoY:        { start: "0%", end: "-50%" },   // Y Offset for visual centering
    logoScale:    { start: 1, end: 0.12 },        // Full Size -> Tiny Header Size
  };

  // =====================================================================
  //  ⚙️ TRANSFORM HOOKS (DO NOT TOUCH THIS SECTION)
  // =====================================================================
  
  // Background
  const bgScale = useTransform(scrollY, [45, 800], [1, isMobile ? MOBILE.bgScale.end : DESKTOP.bgScale.end]);
  const bgRadius = useTransform(scrollY, [45, 800], ["0px", isMobile ? MOBILE.bgRadius.end : DESKTOP.bgRadius.end]);

  // Grid
  const gridOpacity = useTransform(scrollY, [5, 100], [1, isMobile ? MOBILE.gridOpacity.end : DESKTOP.gridOpacity.end]);
  const gridScale = useTransform(scrollY, [5, 100], [1, isMobile ? MOBILE.gridScale.end : DESKTOP.gridScale.end]);

  // Text
  const textOpacity = useTransform(scrollY, [20, 60], [1, isMobile ? MOBILE.textOpacity.end : DESKTOP.textOpacity.end]);
  const textY = useTransform(scrollY, [20, 60], [0, isMobile ? MOBILE.textY.end : DESKTOP.textY.end]);

  // Logo (Complex)
  const logoTop = useTransform(scrollY, [45, 300], [isMobile ? MOBILE.logoTop.start : DESKTOP.logoTop.start, isMobile ? MOBILE.logoTop.end : DESKTOP.logoTop.end]);
  const logoLeft = useTransform(scrollY, [45, 300], [isMobile ? MOBILE.logoLeft.start : DESKTOP.logoLeft.start, isMobile ? MOBILE.logoLeft.end : DESKTOP.logoLeft.end]);
  const logoX = useTransform(scrollY, [45, 300], [isMobile ? MOBILE.logoX.start : DESKTOP.logoX.start, isMobile ? MOBILE.logoX.end : DESKTOP.logoX.end]);
  const logoY = useTransform(scrollY, [25, 300], [isMobile ? MOBILE.logoY.start : DESKTOP.logoY.start, isMobile ? MOBILE.logoY.end : DESKTOP.logoY.end]);
  const logoScale = useTransform(scrollY, [45, 300], [1, isMobile ? MOBILE.logoScale.end : DESKTOP.logoScale.end]);


  // =====================================================================
  //  🎨 STYLE CONFIG (FONT SIZES)
  // =====================================================================
  const logoSize = { mobile: "18vw", desktop: "22vw" };
  const symbolConfig = {
    mobile: { size: "12px", boxSize: "24px", border: "3px", top: "0%", right: "-15px" },
    desktop: { size: "36px", boxSize: "48px", border: "4px", top: "70px", right: "-20px" }
  };
  const currentSymbol = isMobile ? symbolConfig.mobile : symbolConfig.desktop;


  return (
    <section className={`relative h-screen w-full overflow-hidden bg-black ${sans.className}  md:cursor-none`}>
       
       {/* BACKGROUND */}
       <motion.div style={{ scale: bgScale, borderRadius: bgRadius }} className="absolute inset-0 z-0 overflow-hidden">
         <Image src="/hero-bg.jpg" alt="Background" fill className="object-cover object-center" priority quality={100} />
         <div className="absolute inset-0 bg-black/10" />
       </motion.div>
       
       {/* GRID */}
       <motion.div style={{ opacity: gridOpacity, scale: gridScale }} className="absolute inset-0 z-10 pointer-events-none px-4 md:px-8 pb-8 pt-16 flex flex-col justify-between origin-center">
         {[...Array(4)].map((_, i) => (
           <div key={i} className={`flex justify-between w-full ${i===0?'mt-[-10px]':'mb-10'}`}>
             {[...Array(4)].map((_, j) => <div key={j} className="text-white text-2xl md:text-4xl font-thin">+</div>)}
           </div>
         ))}
       </motion.div>

       {/* CONTENT */}
       <div className="relative z-20 w-full h-full px-6 md:px-12 -mt-12 flex flex-col justify-center md:justify-start">
         <div className="grid grid-cols-1 md:grid-cols-12  md:mt-36 items-start gap-8 md:gap-0">
           
           {/* LEFT COLUMN */}
           <motion.div style={{ y: textY, opacity: textOpacity }} className="md:col-span-7 md:col-start-2 flex flex-col gap-6 md:block md:-ml-16">
             <h2 className={`${serif.className} text-3xl md:text-5xl text-white font-bold leading-tight drop-shadow-md`}>
               One subscription, <br /> unlimited design iterations.
             </h2>
             <h2 className={`md:hidden ${serif.className} text-3xl text-white leading-tight drop-shadow-md`}>
                The Creative <br /> Agency—
             </h2>
             <div className="flex gap-4 mt-2 md:mt-6 items-start">
               <div className="w-5 h-5 md:w-5 md:h-5 rounded-full border-[3px] border-[#FF3E1A] mt-1 shrink-0" />
               <p className="text-lg md:text-[24px] font-bold text-white leading-tight drop-shadow-md">
                 Freedom beyond the traditional <br/> project scope
               </p>
             </div>
           </motion.div>

           {/* RIGHT COLUMN */}
           <motion.div className="hidden md:block md:col-span-4 md:col-start-9 text-right font-bold md:mr-16">
             <h2 className={`${serif.className} text-3xl md:text-5xl text-white leading-tight drop-shadow-md`}>
               The Creative <br /> Agency—
             </h2>
           </motion.div>
         </div>
       </div>
         
       {/* LOGO */}
       <motion.div 
         style={{ 
           position: 'fixed', 
           top: logoTop, 
           left: logoLeft, 
           x: logoX, 
           y: logoY, 
           scale: logoScale, 
           transformOrigin: isMobile ? 'top left' : 'center center', 
           zIndex: 3000
         }}
         className={`w-full flex justify-center items-end pointer-events-none`}
       >
         <div
           onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
           className="relative left-0 top-0 md:left-[-20px] md:top-[230px]  md:cursor-none pointer-events-auto"
           data-cursor="hidden"
         >
           <h1 
             className="font-bold text-[#FF3E1A] leading-none tracking-tighter text-center whitespace-nowrap"
             style={{ fontSize: isMobile ? logoSize.mobile : logoSize.desktop }}
           >
             Arpeggio
           </h1>
           
           <span 
             className="absolute font-bold text-[#FF3E1A] rounded-full flex items-center justify-center"
             style={{
               fontSize: currentSymbol.size,
               width: currentSymbol.boxSize,
               height: currentSymbol.boxSize,
               borderWidth: currentSymbol.border,
               borderColor: '#FF3E1A',
               top: currentSymbol.top,
               right: currentSymbol.right,
             }}
           >
               R
           </span>
         </div>
       </motion.div>
       
    </section>
  );
}