'use client';

import { useRef, useState, useEffect } from 'react';
import Image from "next/image";
import { Inter, DM_Serif_Display } from 'next/font/google';
import { motion, useScroll, useTransform, MotionValue } from 'framer-motion';

const sans = Inter({ subsets: ['latin'] });
const serif = DM_Serif_Display({ weight: '400', subsets: ['latin'] });

/* =========================================================
   CARD COMPONENT
========================================================= */

const Card = ({ 
  src, 
  alt, 
  direction, 
  range, 
  progress,
  zIndex 
}: { 
  src: string; 
  alt: string; 
  direction: 'left' | 'right'; 
  range: [number, number]; 
  progress: MotionValue<number>; 
  zIndex: number; 
}) => {

  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkScreen = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkScreen();
    window.addEventListener("resize", checkScreen);
    return () => window.removeEventListener("resize", checkScreen);
  }, []);

  const desktopStart = range[0];
  const desktopEnd = range[1];

  /* --------------------------
     MOBILE SPACING LOGIC
     Expands timing window
  -------------------------- */

  const spacingBoost = -0.10; // 👈 controls space between cards
  const start = isMobile ? desktopStart + (zIndex * spacingBoost * 0.1) : desktopStart;
  const end = isMobile ? desktopEnd + (zIndex * spacingBoost * 0.1) : desktopEnd;

  const duration = end - start;
  const checkpoint = start + duration * 0.38;

  /* --------------------------
     DESKTOP ANIMATION (UNCHANGED)
  -------------------------- */

  const desktopY = useTransform(
    progress,
    [desktopStart, desktopStart + (desktopEnd - desktopStart) * 0.38, desktopEnd],
    ["135vh", "10vh", "-150vh"]
  );

  const desktopX = useTransform(
    progress,
    [desktopStart, desktopStart + (desktopEnd - desktopStart) * 0.38, desktopEnd],
    ["0vw", direction === 'left' ? "-36.2vw" : "36.2vw", direction === 'left' ? "-36.2vw" : "36.2vw"]
  );

  const desktopScale = useTransform(progress, [desktopStart, desktopEnd], [1, 0.8]);
  const desktopOpacity = useTransform(progress, [desktopStart, desktopStart + 0.1, desktopEnd], [1, 1, 1]);

  /* --------------------------
     MOBILE ANIMATION (MORE SPACE)
  -------------------------- */

  const mobileY = useTransform(
    progress,
    [start, checkpoint, end],
    ["140vh", "8vh", "-140vh"] // 👈 increased travel distance
  );

  const mobileX = useTransform(
    progress,
    [start, checkpoint, end],
    ["0vw", direction === 'left' ? "-18vw" : "18vw", direction === 'left' ? "-18vw" : "18vw"]
  );

  const mobileScale = useTransform(progress, [start, end], [0.95, 0.85]);
  const mobileOpacity = useTransform(
    progress,
    [start, start + 0.08, end - 0.08, end],
    [0, 1, 1, 0]
  );

  const y = isMobile ? mobileY : desktopY;
  const x = isMobile ? mobileX : desktopX;
  const scale = isMobile ? mobileScale : desktopScale;
  const opacity = isMobile ? mobileOpacity : desktopOpacity;

  return (
    <motion.div 
      style={{ y, x, scale, opacity, zIndex }} 
      className={`
        absolute left-0 right-0 mx-auto origin-center
        ${isMobile 
          ? "w-[240px] h-[360px]" 
          : "top-0 w-[300px] md:w-[400px] h-[500px] md:h-[600px]"
        }
      `}
    >
      <div className="relative w-full h-full rounded-xl border-4 border-white/10 shadow-2xl overflow-hidden">
        <Image src={src} alt={alt} fill className="object-cover" />
      </div>
    </motion.div>
  );
};



/* =========================================================
   MAIN COMPONENT
========================================================= */

export default function ScrollExperience() {

  const containerRef = useRef(null);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });

  /* ---------------------------
     Custom Cursor
  ---------------------------- */

  useEffect(() => {
    const updateMousePosition = (e: MouseEvent) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", updateMousePosition);
    return () => window.removeEventListener("mousemove", updateMousePosition);
  }, []);

  /* ---------------------------
     Scroll Progress
  ---------------------------- */

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const videoScale = useTransform(scrollYProgress, [0, 1], [1, 0.5]);
  const textScale = useTransform(scrollYProgress, [0, 1], [1, 1.3]);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[900vh] md:h-[600vh] bg-black  md:cursor-none"
    >
        
      {/* ---------------------------
          RED DOT CURSOR
      ---------------------------- */}

      <div 
        className="fixed top-0 left-0 w-6 h-6 bg-[#FF3E1A] rounded-full pointer-events-none z-[100] -translate-x-1/2 -translate-y-1/2 shadow-lg will-change-transform hidden md:block"
        style={{ 
          left: cursorPos.x, 
          top: cursorPos.y 
        }}
      />

      {/* ---------------------------
          STICKY SECTION
      ---------------------------- */}

      <div className="sticky top-0 h-[110vh] w-full flex items-center justify-center">
          
        {/* VIDEO BACKGROUND */}
        <motion.div 
          style={{ scale: videoScale }}
          className="relative w-full h-full mx-0 md:mx-[100px] top-[-40px] origin-center"
        >
          <video
            className="absolute inset-0 w-full h-full object-cover"
            autoPlay
            loop
            muted
            playsInline
          >
            <source src="/my-video.mp4" type="video/mp4" />
          </video>

          <div className="absolute inset-0 bg-black/60" />
        </motion.div>

        {/* CENTER TEXT */}
        <motion.div 
          style={{ scale: textScale }}
          className="absolute z-10 flex flex-col items-center justify-center text-center pointer-events-none px-6"
        >
          <div className={`${serif.className} text-white mb-14 text-3xl sm:text-4xl md:text-[5vw] leading-[1.1] tracking-tight drop-shadow-lg`}>
            <p>Design that</p>
            <p className="mt-2">captivates today</p>
            <p className="mt-2">& inspires</p>
            <p className="mt-2">tomorrow.</p>
          </div>
        </motion.div>

        {/* ---------------------------
            CARDS
            (Desktop unchanged)
            (Mobile smooth vertical flow)
        ---------------------------- */}

        <Card src="/1.jpg" alt="1" direction="left"  progress={scrollYProgress} range={[0, 0.40]} zIndex={6} />
        <Card src="/2.jpg" alt="2" direction="right" progress={scrollYProgress} range={[0.06, 0.48]} zIndex={5} />
        <Card src="/3.jpg" alt="3" direction="left"  progress={scrollYProgress} range={[0.14, 0.56]} zIndex={4} />
        <Card src="/4.jpg" alt="4" direction="right" progress={scrollYProgress} range={[0.22, 0.64]} zIndex={3} />
        <Card src="/5.jpg" alt="5" direction="left"  progress={scrollYProgress} range={[0.30, 0.72]} zIndex={2} />
        <Card src="/6.jpg" alt="6" direction="right" progress={scrollYProgress} range={[0.38, 0.80]} zIndex={1} />

      </div>
    </div>
  );
}
