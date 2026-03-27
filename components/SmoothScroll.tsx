'use client';

import { ReactLenis } from 'lenis/react';
import React from 'react';

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  return (
    <ReactLenis 
      root 
      options={{ 
        lerp: 0.08, 
        smoothTouch: true, 
        touchMultiplier: 2 // This makes the mobile swipe feel responsive instead of heavy!
      }}
    >
      {children}
    </ReactLenis>
  );
}