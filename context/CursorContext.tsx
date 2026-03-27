'use client';

import React, { createContext, useContext, useState, useEffect, useRef } from 'react';

type CursorType = 'default' | 'hidden' | 'visit' | 'black' | 'hover' | 'pointer';;

interface CursorContextType {
  cursorType: CursorType;
  mousePosition: { x: number; y: number };
  setCursorType: React.Dispatch<React.SetStateAction<CursorType>>;
}

const CursorContext = createContext<CursorContextType>({
  cursorType: 'default',
  mousePosition: { x: 0, y: 0 },
  setCursorType: () => {}, // 👈 prevents undefined crash
});

export const CursorProvider = ({ children }: { children: React.ReactNode }) => {
  const [cursorType, setCursorType] = useState<CursorType>('default');
  const mouseRef = useRef({ x: -100, y: -100 });
  const [mousePosition, setMousePosition] = useState({ x: -100, y: -100 });

  useEffect(() => {
    const checkHover = () => {
      const { x, y } = mouseRef.current;
      const element = document.elementFromPoint(x, y) as HTMLElement | null;
      if (!element) return;

      const visitSection = element.closest('[data-cursor="visit"]');
      const blackSection = element.closest('[data-cursor="black"]');
      const hiddenSection = element.closest('[data-cursor="hidden"]');
      const isLink = element.closest('a, button, input');

      if (hiddenSection) {
        setCursorType('hidden');
      } else if (visitSection) {
        setCursorType('visit');
      } else if (blackSection) {
        setCursorType('black');
      } else if (isLink) {
        setCursorType('hover');
      } else {
        setCursorType('default');
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
      setMousePosition({ x: e.clientX, y: e.clientY });
      checkHover();
    };

    const handleScroll = () => {
      checkHover();
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <CursorContext.Provider value={{ cursorType, mousePosition, setCursorType }}>
      {children}
    </CursorContext.Provider>
  );
};

export const useCursor = () => useContext(CursorContext);
