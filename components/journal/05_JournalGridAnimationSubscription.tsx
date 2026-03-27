'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function JournalGridAnimationSubscription() {
  return (
    // 'pb-24' provides the final bottom spacing for the page.
    <section className="w-full px-4 md:px-12 pb-24  md:cursor-none bg-white text-[#1a1a1a]">
      <div className="grid grid-cols-1 md:grid-cols-2  md:cursor-none gap-6">
        
        {/* --- LEFT CARD: Design Animation --- */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="w-full  md:cursor-none"
        >
          <Link 
            href="/journal/design-animation"
            // HEIGHT: Reduced mobile h-[80vh] -> h-[65vh]
            className="block group relative w-full h-[65vh] md:h-[90vh] overflow-hidden  md:cursor-none"
            data-cursor="hover"
          >
            {/* Background Image */}
            <Image
              src="/journal/6.jpg" 
              alt="The New Wave of Design Animation"
              fill
              className="object-cover transition-transform duration-1000 ease-out  md:cursor-none group-hover:scale-105"
            />

            {/* Black Fader Overlay */}
            <div className="absolute inset-0 bg-black/20 z-10 pointer-events-none" />

            {/* Default Header (Desktop Only) */}
            <div className="absolute top-0 left-0 w-full p-8 md:p-12 z-20 text-white  md:cursor-none transition-opacity duration-500
                            opacity-0 md:opacity-100 md:group-hover:opacity-0">
              <h2 className="text-3xl md:text-5xl font-bold leading-tight mb-2  md:cursor-none">
                The New Wave of Design Animation
              </h2>
              <p className="text-lg md:text-xl opacity-90 font-light  md:cursor-none">
                How motion design is transforming user interfaces in 2025
              </p>
            </div>

            {/* Hover Overlay (Mobile: Visible / Desktop: Fade) */}
            <div className="absolute inset-0 bg-black/60 md:bg-black/70 p-8 md:p-12 flex flex-col justify-between transition-opacity duration-500  md:cursor-none z-30
                            opacity-100 md:opacity-0 md:group-hover:opacity-100">
              
              <div className="text-white  md:cursor-none">
                <div className="flex justify-between items-center text-xs md:text-base opacity-80 mb-4 font-mono  md:cursor-none">
                  <span className=" md:cursor-none">Thursday, December 19, 2024</span>
                  <span className=" md:cursor-none">Written by Valentina De Angelis</span>
                </div>
                <div className="w-full border-t border-white/40 mb-6  md:cursor-none"></div>
                <h2 className="text-3xl md:text-5xl font-bold leading-tight mb-2  md:cursor-none">
                  The New Wave of Design Animation
                </h2>
                <p className="text-lg md:text-xl opacity-90 font-light  md:cursor-none">
                  How motion design is transforming user interfaces in 2025
                </p>
              </div>

               

              {/* Description */}
              <div className="max-w-xl text-white relative z-10 mt-auto  md:cursor-none">
                <p className="text-base md:text-lg font-light leading-snug opacity-90  md:cursor-none line-clamp-4 md:line-clamp-none">
                  Motion in digital design has evolved far beyond simple transitions. Today's animation serves as a powerful tool for storytelling, user guidance, and brand expression.
                </p>
              </div>
            </div>
          </Link>
        </motion.div>


        {/* --- RIGHT CARD: Subscription-Based Design --- */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
          className="w-full  md:cursor-none"
        >
          <Link 
            href="/journal/subscription-design"
            className="block group relative w-full h-[65vh] md:h-[90vh] overflow-hidden  md:cursor-none"
            data-cursor="hover"
          >
            {/* Background Image */}
            <Image
              src="/journal/7.jpg" 
              alt="The Rise of Subscription-Based Design"
              fill
              className="object-cover transition-transform  md:cursor-none duration-1000 ease-out group-hover:scale-105"
            />

            {/* Black Fader Overlay */}
            <div className="absolute inset-0 bg-black/20 z-10 pointer-events-none" />

            {/* Default Header (Desktop Only) */}
            <div className="absolute top-0 left-0 w-full p-8 md:p-12 z-20  md:cursor-none text-white transition-opacity duration-500
                            opacity-0 md:opacity-100 md:group-hover:opacity-0">
              <h2 className="text-3xl md:text-5xl font-bold leading-tight mb-2  md:cursor-none">
                The Rise of Subscription-Based Design
              </h2>
              <p className="text-lg md:text-xl opacity-90 font-light  md:cursor-none">
                Why modern agencies are shifting to predictable partnerships
              </p>
            </div>

            {/* Hover Overlay (Mobile: Visible / Desktop: Fade) */}
            <div className="absolute inset-0 bg-black/60 md:bg-black/70 p-8 md:p-12 flex flex-col justify-between transition-opacity duration-500  md:cursor-none z-30
                            opacity-100 md:opacity-0 md:group-hover:opacity-100">
              
              <div className="text-white  md:cursor-none">
                <div className="flex justify-between items-center text-xs md:text-base opacity-80 mb-4 font-mono  md:cursor-none">
                  <span className=" md:cursor-none">Tuesday, September 17, 2024</span>
                  <span className=" md:cursor-none">Written by Felix Bergman</span>
                </div>
                <div className="w-full border-t border-white/40 mb-6  md:cursor-none"></div>
                <h2 className="text-3xl md:text-5xl font-bold leading-tight mb-2  md:cursor-none">
                  The Rise of Subscription-Based Design
                </h2>
                <p className="text-lg md:text-xl opacity-90 font-light  md:cursor-none">
                  Why modern agencies are shifting to predictable partnerships
                </p>
              </div>


              {/* Description */}
              <div className="max-w-xl text-white relative z-10 mt-auto  md:cursor-none">
                <p className="text-base md:text-lg font-light leading-snug opacity-90  md:cursor-none line-clamp-4 md:line-clamp-none">
                  The traditional agency model of project-based work is being replaced by something more sustainable. Subscription-based design services are changing how agencies and clients work together.
                </p>
              </div>
            </div>
          </Link>
        </motion.div>

      </div>
    </section>
  );
}