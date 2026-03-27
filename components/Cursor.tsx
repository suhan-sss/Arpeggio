'use client';

import { useCursor } from '@/context/CursorContext'; 
import { motion } from 'framer-motion';

export default function Cursor() {
  const { cursorType, mousePosition } = useCursor();

  const variants = {
    // 1. DEFAULT: Small Red Dot
    default: {
      width: 24,
      height: 24,
      backgroundColor: "#FF3E1A",
      border: "1px solid rgba(255, 62, 26, 0)", // Invisible border for smooth transition
      opacity: 1,
      mixBlendMode: "normal",
    },
    
    // 2. POINTER: Transparent Ring with Red Border (Generic Links/Buttons)
    pointer: {
      width: 40,            // Larger area
      height: 40,
      backgroundColor: "rgba(255, 62, 26, 0)", // Transparent
      border: "1px solid #FF3E1A",             // Red Border
      opacity: 1,
      mixBlendMode: "normal",
    },

    // 3. HOVER: Big Red Dot (Header Links & Buttons - Optional, or use Pointer)
    hover: {
      width: 24,    
      height: 24,   
      backgroundColor: "#FF3E1A",
      border: "1px solid rgba(255, 62, 26, 0)",
      opacity: 1, 
      mixBlendMode: "normal",
    },

    // 4. BLACK: Big Black Dot (Footer Red Boxes)
    black: {
      width: 24,    
      height: 24,   
      backgroundColor: "#000000",
      border: "1px solid rgba(0, 0, 0, 0)",
      opacity: 1,
      mixBlendMode: "normal",
    },

    // 5. VISIT: Huge White Circle (Project Images)
    visit: {
      width: 120,
      height: 120,
      backgroundColor: "#FFFFFF",
      border: "1px solid rgba(255, 255, 255, 0)",
      opacity: 1,
      mixBlendMode: "normal",
    },

    // 6. HIDDEN
    hidden: {
      width: 0,
      height: 0,
      opacity: 0,
    }
  };

  return (
    <motion.div
      className="fixed top-0 left-0 rounded-full pointer-events-none z-[99999] flex items-center justify-center backdrop-blur-sm"
      // Use 'as any' if TS complains about dynamic keys, or strictly type variants
      animate={variants[cursorType as keyof typeof variants] || variants.default}
      transition={{
        type: "spring",
        stiffness: 400,
        damping: 25,
        mass: 0.5,
      }}
      style={{
        left: mousePosition.x,
        top: mousePosition.y,
        x: "-50%",
        y: "-50%",
      }}
    >
      {/* "VISIT" Text */}
      {cursorType === 'visit' && (
        <motion.span 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="text-black font-bold text-sm tracking-widest uppercase"
        >
          VISIT
        </motion.span>
      )}
    </motion.div>
  );
}