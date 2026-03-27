'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useCursor } from '@/context/CursorContext';

export default function JournalGridCreativityAI() {
  const { setCursorType } = useCursor();
  return (
    <section className="w-full px-4 md:px-12 pb-6  md:cursor-none bg-white text-[#1a1a1a]">
      <div className="grid grid-cols-1 md:grid-cols-2  md:cursor-none gap-6">
        
        {/* --- LEFT CARD: Creativity and Consistency --- */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="w-full  md:cursor-none"
        >
          <Link 
            href="/journal/creativity-and-consistency"
            // HEIGHT: Reduced mobile h-[80vh] -> h-[65vh] for better scroll flow
            className="block group relative w-full h-[65vh] md:h-[90vh] overflow-hidden  md:cursor-none"
            data-cursor="hover"
          >
            {/* Background Image */}
            <Image
              src="/journal/2.jpg" 
              alt="Creativity and Consistency"
              fill
              className="object-cover transition-transform duration-1000 ease-out  md:cursor-none group-hover:scale-105"
            />

            {/* Default Header (Visible initially on Desktop, Hidden on Mobile) */}
            <div className="absolute top-0 left-0 w-full p-8 md:p-12 z-20 text-white  md:cursor-none transition-opacity duration-500
                            opacity-0 md:opacity-100 md:group-hover:opacity-0">
              <h2 className="text-3xl md:text-5xl font-bold leading-tight mb-2  md:cursor-none">
                Creativity and Consistency
              </h2>
              <p className="text-lg md:text-xl opacity-90 font-light  md:cursor-none">
                How modern design systems are reshaping brand experiences
              </p>
            </div>

            {/* Hover Overlay (Always Visible on Mobile, Fades in on Desktop) */}
            <div className="absolute inset-0 bg-black/60 md:bg-black/70 p-8 md:p-12 flex flex-col justify-between transition-opacity duration-500  md:cursor-none
                            opacity-100 md:opacity-0 md:group-hover:opacity-100">
              
              {/* Header */}
              <div className="text-white  md:cursor-none">
                <div className="flex justify-between items-center text-xs md:text-base opacity-80 mb-4 font-mono  md:cursor-none">
                  <span className=" md:cursor-none">Tuesday, February 25, 2025</span>
                  <span className=" md:cursor-none">Written by Bianca Marconi</span>
                </div>
                <div className="w-full border-t border-white/40 mb-6  md:cursor-none"></div>
                <h2 className="text-3xl md:text-5xl font-bold leading-tight mb-2  md:cursor-none">
                  Creativity and Consistency
                </h2>
                <p className="text-lg md:text-xl opacity-90 font-light  md:cursor-none">
                  How modern design systems are reshaping brand experiences
                </p>
              </div>

              {/* Description */}
              <div className="max-w-xl text-white relative z-10 mt-auto  md:cursor-none">
                <p className="text-base md:text-lg font-light leading-snug opacity-90  md:cursor-none line-clamp-4 md:line-clamp-none">
                  In today's fast-paced digital landscape, design systems have become the backbone of successful product development. They're not just a trend—they're a fundamental shift in how we approach digital design.
                </p>
              </div>
            </div>
          </Link>
        </motion.div>


        {/* --- RIGHT CARD: AI-Driven Design --- */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
          className="w-full  md:cursor-none"
        >
          <Link 
            href="/journal/ai-driven-design"
            className="block group relative w-full h-[65vh] md:h-[90vh] overflow-hidden  md:cursor-none"
            data-cursor="hover"
          >
            {/* Background Image */}
            <Image
              src="/journal/3.jpg" 
              alt="AI-Driven Design"
              fill
              className="object-cover transition-transform  md:cursor-none duration-1000 ease-out group-hover:scale-105"
            />

            {/* Default Header (Desktop Only) */}
            <div className="absolute top-0 left-0 w-full p-8 md:p-12 z-20  md:cursor-none text-white transition-opacity duration-500
                            opacity-0 md:opacity-100 md:group-hover:opacity-0">
              <h2 className="text-3xl md:text-5xl font-bold leading-tight mb-2  md:cursor-none">
                AI-Driven Design
              </h2>
              <p className="text-lg md:text-xl opacity-90 font-light  md:cursor-none">
                How artificial intelligence is transforming the creative process
              </p>
            </div>

            {/* Hover Overlay (Visible Mobile, Fade Desktop) */}
            <div className="absolute inset-0 bg-black/60 md:bg-black/70 p-8 md:p-12 flex flex-col justify-between transition-opacity duration-500  md:cursor-none
                            opacity-100 md:opacity-0 md:group-hover:opacity-100">
              
              {/* Header */}
              <div className="text-white  md:cursor-none">
                <div className="flex justify-between items-center text-xs md:text-base opacity-80 mb-4 font-mono  md:cursor-none">
                  <span className=" md:cursor-none">Tuesday, February 4, 2025</span>
                  <span className=" md:cursor-none">Written by Vito Lorenzo</span>
                </div>
                <div className="w-full border-t border-white/40 mb-6  md:cursor-none"></div>
                <h2 className="text-3xl md:text-5xl font-bold leading-tight mb-2  md:cursor-none">
                  AI-Driven Design
                </h2>
                <p className="text-lg md:text-xl opacity-90 font-light  md:cursor-none">
                  How artificial intelligence is transforming the creative process
                </p>
              </div>

              {/* Description */}
              <div className="max-w-xl text-white relative z-10 mt-auto  md:cursor-none">
                <p className="text-base md:text-lg font-light leading-snug opacity-90  md:cursor-none line-clamp-4 md:line-clamp-none">
                  The intersection of AI and design has moved far beyond basic automation. Today's AI tools aren't just assisting designers—they're becoming active collaborators in the creative process.
                </p>
              </div>
            </div>
          </Link>
        </motion.div>

      </div>
    </section>
  );
}