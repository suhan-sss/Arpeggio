'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

export default function AboutTeam() {

  const viewportSettings = { once: false, amount: 0.2 };

  const fadeIn = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.8, ease: "easeOut" } 
    }
  };

  const linkStyle = "text-lg font-bold text-[#FF3E1A] hover:text-black transition-colors uppercase  md:cursor-none";

  return (
    <section className="relative z-40 w-full bg-gray-100 text-[#1a1a1a] pb-16 md:pb-32">
      
      {/* 1. INTRO SECTION */}
      <div className="px-6 md:px-12 pt-24 md:pt-48 pb-16 md:pb-24 grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24">
        <motion.div 
          initial="hidden" 
          whileInView="visible" 
          viewport={viewportSettings}
          variants={fadeIn}
        >
          <span className="text-gray-400 text-xl tracking-wide mb-4 block">The Team</span>
          <h2 data-cursor="hover" className="text-5xl md:text-7xl font-medium tracking-tight leading-none">
            Creative Minds
          </h2>
        </motion.div>

        <motion.div 
          initial="hidden" 
          whileInView="visible" 
          viewport={viewportSettings}
          variants={fadeIn}
          className="flex flex-col gap-6 md:gap-8 justify-end"
        >
          <h3 className="text-2xl md:text-3xl font-medium leading-tight">
            Breaking things to make them better
          </h3>
          <p className="text-gray-500 text-lg md:text-xl leading-relaxed">
            Diverse talents united by a passion for exceptional design. From strategists to designers, developers to art directors, each team member contributes unique expertise to your success.
          </p>
        </motion.div>
      </div>

      {/* 2. LEADERSHIP GRID */}
      <div className="px-6 md:px-12 py-10 border-t border-gray-100">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
          
          <div className="md:col-span-3">
            <span className="text-gray-400 text-lg">Leadership</span>
          </div>

          {/* FIX 1: Reduced gap-y-16 to gap-y-10 on mobile */}
          <div className="md:col-span-9 grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-10 md:gap-y-16">
            
            {/* PERSON 1 */}
            <motion.div initial="hidden" whileInView="visible" viewport={viewportSettings} variants={fadeIn} className="flex flex-col gap-4 group">
              <div className="relative w-full aspect-[3/4] overflow-hidden">
                <Image src="/about/4.jpg" alt="Oliver Eklund" fill className="object-cover transform group-hover:scale-105 transition-transform duration-700" />
              </div>
              <div className="flex flex-col gap-1">
                <h4 className="text-xl font-medium text-[#1a1a1a]">Oliver Eklund</h4>
                <p className="text-gray-400 text-sm font-light">Founder & CEO</p>
              </div>
              <div className="flex gap-4 mt-2">
                <a href="#" className={linkStyle}>X</a><a href="#" className={linkStyle}>IG</a><a href="#" className={linkStyle}>LI</a><a href="#" className={linkStyle}>WA</a>
              </div>
            </motion.div>

            {/* PERSON 2 */}
            <motion.div initial="hidden" whileInView="visible" viewport={viewportSettings} variants={fadeIn} className="flex flex-col gap-4 group">
              <div className="relative w-full aspect-[3/4] overflow-hidden">
                <Image src="/about/5.jpg" alt="Livia Costantini" fill className="object-cover transform group-hover:scale-105 transition-transform duration-700" />
              </div>
              <div className="flex flex-col gap-1">
                <h4 className="text-xl font-medium text-[#1a1a1a]">Livia Costantini</h4>
                <p className="text-gray-400 text-sm font-light">Head of Design</p>
              </div>
              <div className="flex gap-4 mt-2">
                <a href="#" className={linkStyle}>X</a><a href="#" className={linkStyle}>IG</a><a href="#" className={linkStyle}>LI</a>
              </div>
            </motion.div>

            {/* PERSON 3 */}
            <motion.div initial="hidden" whileInView="visible" viewport={viewportSettings} variants={fadeIn} className="flex flex-col gap-4 group">
              <div className="relative w-full aspect-[3/4] overflow-hidden">
                <Image src="/about/6.jpg" alt="Massimo Genovesi" fill className="object-cover transform group-hover:scale-105 transition-transform duration-700" />
              </div>
              <div className="flex flex-col gap-1">
                <h4 className="text-xl font-medium text-[#1a1a1a]">Massimo Genovesi</h4>
                <p className="text-gray-400 text-sm font-light">Client Services Director</p>
              </div>
              <div className="flex gap-4 mt-2">
                <a href="#" className={linkStyle}>X</a><a href="#" className={linkStyle}>IG</a><a href="#" className={linkStyle}>LI</a>
              </div>
            </motion.div>

          </div>
        </div>
      </div>

      {/* 3. MAGIC MAKERS GRID */}
      <div className="px-6 md:px-12 py-16 md:py-24 border-t border-gray-100 mt-0 md:mt-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
          
          <div className="md:col-span-3">
            <span className="text-gray-400 text-lg">Magic Makers</span>
          </div>

          <div className="md:col-span-9 grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-10 md:gap-y-16">
            
            {/* PERSON 4 */}
            <motion.div initial="hidden" whileInView="visible" viewport={viewportSettings} variants={fadeIn} className="flex flex-col gap-4 group">
              <div className="relative w-full aspect-[3/4] overflow-hidden">
                <Image src="/about/7.jpg" alt="Valentina" fill className="object-cover transform group-hover:scale-105 transition-transform duration-700" />
              </div>
              <div className="flex flex-col gap-1">
                <h4 className="text-xl font-medium text-[#1a1a1a]">Valentina De Angelis</h4>
                <p className="text-gray-400 text-sm font-light">Senior UX Designer</p>
              </div>
              <div className="flex gap-4 mt-2">
                <a href="#" className={linkStyle}>X</a><a href="#" className={linkStyle}>IG</a><a href="#" className={linkStyle}>LI</a>
              </div>
            </motion.div>

            {/* PERSON 5 */}
            <motion.div initial="hidden" whileInView="visible" viewport={viewportSettings} variants={fadeIn} className="flex flex-col gap-4 group">
              <div className="relative w-full aspect-[3/4] overflow-hidden">
                <Image src="/about/8.jpg" alt="Luca" fill className="object-cover transform group-hover:scale-105 transition-transform duration-700" />
              </div>
              <div className="flex flex-col gap-1">
                <h4 className="text-xl font-medium text-[#1a1a1a]">Luca Mancini</h4>
                <p className="text-gray-400 text-sm font-light">3D Designer</p>
              </div>
              <div className="flex gap-4 mt-2">
                <a href="#" className={linkStyle}>X</a><a href="#" className={linkStyle}>LI</a>
              </div>
            </motion.div>

            {/* PERSON 6 */}
            <motion.div initial="hidden" whileInView="visible" viewport={viewportSettings} variants={fadeIn} className="flex flex-col gap-4 group">
              <div className="relative w-full aspect-[3/4] overflow-hidden">
                <Image src="/about/9.jpg" alt="Bianca" fill className="object-cover transform group-hover:scale-105 transition-transform duration-700" />
              </div>
              <div className="flex flex-col gap-1">
                <h4 className="text-xl font-medium text-[#1a1a1a]">Bianca Visconti</h4>
                <p className="text-gray-400 text-sm font-light">Art Director</p>
              </div>
              <div className="flex gap-4 mt-2">
                <a href="#" className={linkStyle}>IG</a>
              </div>
            </motion.div>

             {/* PERSON 7 */}
             <motion.div initial="hidden" whileInView="visible" viewport={viewportSettings} variants={fadeIn} className="flex flex-col gap-4 group">
              <div className="relative w-full aspect-[3/4] overflow-hidden">
                <Image src="/about/10.jpg" alt="Oscar" fill className="object-cover transform group-hover:scale-105 transition-transform duration-700" />
              </div>
              <div className="flex flex-col gap-1">
                <h4 className="text-xl font-medium text-[#1a1a1a]">Oscar Blomqvist</h4>
                <p className="text-gray-400 text-sm font-light">Lead Developer</p>
              </div>
              <div className="flex gap-4 mt-2">
                 <a href="#" className={linkStyle}>X</a><a href="#" className={linkStyle}>IG</a><a href="#" className={linkStyle}>LI</a>
              </div>
            </motion.div>

             {/* PERSON 8 */}
             <motion.div initial="hidden" whileInView="visible" viewport={viewportSettings} variants={fadeIn} className="flex flex-col gap-4 group">
              <div className="relative w-full aspect-[3/4] overflow-hidden">
                <Image src="/about/11.jpg" alt="Aurelio" fill className="object-cover transform group-hover:scale-105 transition-transform duration-700" />
              </div>
              <div className="flex flex-col gap-1">
                <h4 className="text-xl font-medium text-[#1a1a1a]">Aurelio De Luca</h4>
                <p className="text-gray-400 text-sm font-light">Full Stack Developer</p>
              </div>
              <div className="flex gap-4 mt-2">
                 <a href="#" className={linkStyle}>X</a><a href="#" className={linkStyle}>LI</a>
              </div>
            </motion.div>

             {/* PERSON 9 */}
             <motion.div initial="hidden" whileInView="visible" viewport={viewportSettings} variants={fadeIn} className="flex flex-col gap-4 group">
              <div className="relative w-full aspect-[3/4] overflow-hidden">
                <Image src="/about/12.jpg" alt="Hugo" fill className="object-cover transform group-hover:scale-105 transition-transform duration-700" />
              </div>
              <div className="flex flex-col gap-1">
                <h4 className="text-xl font-medium text-[#1a1a1a]">Hugo</h4>
                <p className="text-gray-400 text-sm font-light">Office Cheerleader</p>
              </div>
              <div className="flex gap-4 mt-2">
                 <a href="#" className={linkStyle}>IG</a>
              </div>
            </motion.div>

          </div>
        </div>
      </div>

      {/* 4. FOOTER / CTA */}
      <div className="px-6 md:px-12 py-20 md:py-32 mt-0 md:mt-[-100] flex flex-col md:flex-row items-center justify-center gap-8 md:gap-12 text-center">
        <h3 className="text-3xl md:text-5xl font-serif text-gray-400">Join the Team</h3>
        <div className="h-12 w-[1px] bg-gray-300 hidden md:block" />
        <div className="flex flex-col md:flex-row gap-6 md:gap-8 text-xl md:text-2xl font-medium">
          <a href="#" className="relative group hover:text-[#FF3E1A]  md:cursor-none transition-colors" data-cursor="hover">
            career page
            <span className="absolute left-0 bottom-[-5px] w-[20px] h-[3px] bg-[#FF3E1A] transition-all duration-300 group-hover:w-full " />
          </a>
          <a href="#" className="relative group hover:text-[#FF3E1A]  md:cursor-none transition-colors" data-cursor="hover">
            contact us
            <span className="absolute left-0 bottom-[-5px] w-[20px] h-[3px] bg-[#FF3E1A] transition-all duration-300 group-hover:w-full" />
          </a>
        </div>
      </div>

    </section>
  );
}