'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function JournalGridTypographyEcology() {
  return (
    <section className="w-full px-4 md:px-12 pb-6  md:cursor-none bg-white text-[#1a1a1a]">
      <div className="grid grid-cols-1 md:grid-cols-2  md:cursor-none gap-6">
        
        {/* --- LEFT CARD: Typography Trends --- */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="w-full  md:cursor-none"
        >
          <Link 
            href="/journal/typography-trends"
            // HEIGHT: Reduced mobile h-[80vh] -> h-[65vh]
            className="block group relative w-full h-[65vh] md:h-[90vh] overflow-hidden  md:cursor-none"
            data-cursor="hover"
          >
            {/* Background Image */}
            <Image
              src="/journal/4.jpg" 
              alt="Typography Trends"
              fill
              className="object-cover transition-transform duration-1000 ease-out  md:cursor-none group-hover:scale-105"
            />

            {/* Black Fader Overlay (Always present for readability) */}
            <div className="absolute inset-0 bg-black/20 z-10 pointer-events-none" />

            {/* Default Header (Desktop Only: Visible initially, fades out on hover) */}
            <div className="absolute top-0 left-0 w-full p-8 md:p-12 z-20 text-white  md:cursor-none transition-opacity duration-500
                            opacity-0 md:opacity-100 md:group-hover:opacity-0">
              <h2 className="text-3xl md:text-5xl font-bold leading-tight mb-2  md:cursor-none">
                Typography Trends
              </h2>
              <p className="text-lg md:text-xl opacity-90 font-light  md:cursor-none">
                How modern typography is changing the way we communicate online
              </p>
            </div>

            {/* Hover Overlay (Mobile: Always Visible / Desktop: Fades in) */}
            <div className="absolute inset-0 bg-black/60 md:bg-black/70 p-8 md:p-12 flex flex-col justify-between transition-opacity duration-500  md:cursor-none z-30
                            opacity-100 md:opacity-0 md:group-hover:opacity-100">
              
              <div className="text-white  md:cursor-none">
                <div className="flex justify-between items-center text-xs md:text-base opacity-80 mb-4 font-mono  md:cursor-none">
                  <span className=" md:cursor-none">Tuesday, January 14, 2025</span>
                  <span className=" md:cursor-none">Written by Tomasso Fiorelli</span>
                </div>
                <div className="w-full border-t border-white/40 mb-6  md:cursor-none"></div>
                <h2 className="text-3xl md:text-5xl font-bold leading-tight mb-2  md:cursor-none">
                  Typography Trends
                </h2>
                <p className="text-lg md:text-xl opacity-90 font-light  md:cursor-none">
                  How modern typography is changing the way we communicate online
                </p>
              </div>

              <div className="max-w-xl text-white relative z-10 mt-auto  md:cursor-none">
                <p className="text-base md:text-lg font-light leading-snug opacity-90  md:cursor-none line-clamp-4 md:line-clamp-none">
                  Typography has evolved from a mere vehicle for text to a powerful tool for brand expression and user experience. In 2025, the role of typography in digital design goes beyond readability.
                </p>
              </div>
            </div>
          </Link>
        </motion.div>


        {/* --- RIGHT CARD: Digital Ecology in Practice --- */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
          className="w-full  md:cursor-none"
        >
          <Link 
            href="/journal/digital-ecology"
            className="block group relative w-full h-[65vh] md:h-[90vh] overflow-hidden  md:cursor-none"
            data-cursor="hover"
          >
            {/* Background Image */}
            <Image
              src="/journal/5.jpg" 
              alt="Digital Ecology in Practice"
              fill
              className="object-cover transition-transform  md:cursor-none duration-1000 ease-out group-hover:scale-105"
            />

            {/* Black Fader Overlay */}
            <div className="absolute inset-0 bg-black/20 z-10 pointer-events-none" />

            {/* Default Header (Desktop Only) */}
            <div className="absolute top-0 left-0 w-full p-8 md:p-12 z-20  md:cursor-none text-white transition-opacity duration-500
                            opacity-0 md:opacity-100 md:group-hover:opacity-0">
              <h2 className="text-3xl md:text-5xl font-bold leading-tight mb-2  md:cursor-none">
                Digital Ecology in Practice
              </h2>
              <p className="text-lg md:text-xl opacity-90 font-light  md:cursor-none">
                How eco-conscious design choices impact our digital carbon footprint
              </p>
            </div>

            {/* Hover Overlay (Mobile: Visible / Desktop: Fade) */}
            <div className="absolute inset-0 bg-black/60 md:bg-black/70 p-8 md:p-12 flex flex-col justify-between transition-opacity duration-500  md:cursor-none z-30
                            opacity-100 md:opacity-0 md:group-hover:opacity-100">
              
              <div className="text-white  md:cursor-none">
                <div className="flex justify-between items-center text-xs md:text-base opacity-80 mb-4 font-mono  md:cursor-none">
                  <span className=" md:cursor-none">Wednesday, January 1, 2025</span>
                  <span className=" md:cursor-none">Written by Clara Söderberg</span>
                </div>
                <div className="w-full border-t border-white/40 mb-6  md:cursor-none"></div>
                <h2 className="text-3xl md:text-5xl font-bold leading-tight mb-2  md:cursor-none">
                  Digital Ecology in Practice
                </h2>
                <p className="text-lg md:text-xl opacity-90 font-light  md:cursor-none">
                  How eco-conscious design choices impact our digital carbon footprint
                </p>
              </div>

              <div className="max-w-xl text-white relative z-10 mt-auto  md:cursor-none">
                <p className="text-base md:text-lg font-light leading-snug opacity-90  md:cursor-none line-clamp-4 md:line-clamp-none">
                  As the digital landscape grows, so does its environmental impact. Sustainable design isn't just about green aesthetics—it's about making conscious decisions that reduce digital carbon footprints.
                </p>
              </div>
            </div>
          </Link>
        </motion.div>

      </div>
    </section>
  );
}