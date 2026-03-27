'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import CircularText from '@/components/ui/CircularText'; 

export default function AboutService() {
  
  const fadeIn = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.8, ease: "easeOut" } 
    }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
  };

  const serviceFeatures = [
    { title: "Purpose-Driven Design", desc: "Creating solutions that solve real challenges" },
    { title: "Forward Thinking", desc: "Staying ahead of digital trends and innovations" },
    { title: "Client Partnership", desc: "Building lasting relationships through collaboration" }
  ];

  return (
    <section className="relative z-30 w-full min-h-screen bg-white text-[#1a1a1a] py-16 md:py-32">
      
      {/* 1. LAYOUT 
          Mobile: gap-12 (Tighter)
          Desktop: md:gap-24 (PRESERVED)
      */}
      <div className="px-6 md:px-12 w-full h-full grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24 items-start">
        
        {/* --- LEFT COLUMN: TEXT --- */}
        <div className="flex flex-col gap-8 md:gap-10">
          <motion.div 
            initial="hidden" 
            whileInView="visible" 
            viewport={{ once: true }}
            variants={fadeIn}
          >
            <h2 
              data-cursor="hover"
              className="text-3xl md:text-4xl font-medium text-gray-400 tracking-tight leading-tight mb-8 md:mb-12"
            >
              Say goodbye to old school, <br /> dinosaur agencies.
            </h2>
            
            {/* 2. PARAGRAPH HIERARCHY
                Mobile: text-xl (Readable, distinct from headline)
                Desktop: md:text-3xl (PRESERVED)
            */}
            <p 
              data-cursor="hover"
              className="text-xl md:text-3xl font-medium text-[#1a1a1a] leading-tight"
            >
              We've rebuilt the agency model from the ground up, replacing unpredictable costs and complex retainers with a straightforward subscription service.
            </p>
          </motion.div>
        </div>

        {/* --- RIGHT COLUMN: IMAGE + FEATURE LIST --- */}
        <div className="flex flex-col gap-12 md:gap-16 w-full">
          
          {/* 3. IMAGE ASPECT RATIO
              Mobile: aspect-[4/3] (Taller, easier to see on phone)
              Desktop: md:aspect-[7/4] (PRESERVED wide cinematic look)
          */}
          <motion.div 
             initial={{ opacity: 0, scale: 0.95 }}
             whileInView={{ opacity: 1, scale: 1 }}
             viewport={{ once: true }}
             transition={{ duration: 0.8 }}
             className="relative w-full aspect-[4/3] md:aspect-[7/4] bg-gray-100 overflow-hidden"
          >
            <Image 
              src="/about/3.jpg" 
              alt="Service Image" 
              fill 
              className="object-cover"
            />

            {/* 4. MARQUEE SIZE
                Mobile: w-32 h-32 (Small, unobtrusive)
                Desktop: md:w-64 (PRESERVED)
            */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10">
              <CircularText 
                text="WE ARE A SUBSCRIPTION-BASED DIGITAL CREATIVE AGENCY FROM MILANO • " 
                className="w-32 h-32 md:w-64 md:h-64 text-white" 
                spinDuration={15}
              />
            </div>
          </motion.div>

          {/* FEATURE LIST */}
          <motion.div 
            initial="hidden" 
            whileInView="visible" 
            viewport={{ once: true }}
            variants={staggerContainer}
            className="flex flex-col gap-8 md:gap-10"
          >
            {serviceFeatures.map((item, index) => (
              <motion.div key={index} variants={fadeIn} className="flex flex-col gap-2">
                <h3 className="text-xl md:text-2xl font-semibold text-[#1a1a1a] tracking-tight">
                  {item.title}
                </h3>
                <p className="text-gray-500 text-lg md:text-xl font-light">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>

        </div>

      </div>
    </section>
  );
}