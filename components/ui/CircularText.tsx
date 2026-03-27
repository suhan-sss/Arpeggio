'use client';

import { motion } from 'framer-motion';

interface CircularTextProps {
  text?: string;
  spinDuration?: number; // How fast it spins (in seconds)
  className?: string;    // For adding custom colors or sizing
}

export default function CircularText({ 
  text = "WE ARE A SUBSCRIPTION-BASED DIGITAL CREATIVE AGENCY FROM MILANO • ", 
  spinDuration = 15,
  className = ""
}: CircularTextProps) {
  
  // Define a perfect circle path for the text to follow
  // cx, cy = 100, radius = 70
  const radius = 100;
  const pathD = `
    M 100, 100
    m -${radius}, 0
    a ${radius},${radius} 0 1,1 ${radius * 2},0
    a ${radius},${radius} 0 1,1 -${radius * 2},0
  `;

  return (
    <motion.div
      // Infinite Rotation Animation
      animate={{ rotate: 360 }}
      transition={{ 
        repeat: Infinity, 
        duration: spinDuration, 
        ease: "linear" 
      }}
      className={`relative w-[200px] h-[200px] flex items-center justify-center select-none ${className}`}
    >
      <svg 
        viewBox="0 0 200 200" 
        className="w-full h-full overflow-visible"
      >
        <defs>
          <path id="circlePath" d={pathD} />
        </defs>
        
        {/* Text binding to the path */}
        <text className="fill-current text-[14px] font-semibold uppercase tracking-[0.1em]">
          <textPath 
            href="#circlePath" 
            startOffset="0%"
            // This spreads the text out if it's too short, or just follows the path
            spacing="auto"
          >
            {text}
          </textPath>
        </text>
      </svg>
    </motion.div>
  );
}