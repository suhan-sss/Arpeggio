'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

export default function AboutAwards() {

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
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const awards = [
    { name: "FWA", year: "2025", project: "Site of the Day - velocitymotors.com" },
    { name: "Red Dot Award", year: "2025", project: "Best of the Best - Brand Design" },
    { name: "Webby Awards", year: "2024", project: "Best User Interface - EcoStyle Platform" },
    { name: "European Design Awards", year: "2024", project: "Gold - Digital Brand Experience" },
    { name: "Site of the Year - Nordic", year: "2024", project: "Site of the Year - Nordic Platform" },
  ];

  const stats = [
    { label: "User Feedback", value: "84", desc: "Positive sentiment in user feedback" },
    { label: "Media Reach", value: "2.5M", desc: "Social media views reached" },
    { label: "Market Impact", value: "165%", desc: "Pre-orders exceeded targets" },
  ];

  return (
    // PADDING: Reduced mobile py-32 -> py-20
    <section className="relative z-50 w-full bg-white text-[#1a1a1a] py-20 md:py-40">
      
      {/* GRID GAP: Reduced mobile gap-20 -> gap-12 */}
      <div className="px-6 md:px-12 w-full grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-start">
        
        {/* === LEFT COLUMN: INTRO & AWARDS LIST === */}
        <div className="flex flex-col gap-12 md:gap-16">
          
          {/* Header */}
          <motion.div 
            initial="hidden" 
            whileInView="visible" 
            viewport={{ once: false, amount: 0.2 }} 
            variants={fadeIn}
            className="flex flex-col gap-6"
          >
            <span className="text-gray-400 text-xl tracking-wide">Awards</span>
            {/* HEADLINE: Reduced mobile text-5xl -> text-4xl */}
            <h2 data-cursor="hover" className="text-4xl md:text-6xl font-medium tracking-tight leading-none">
              Recognition & Impact
            </h2>
            <p className="text-gray-500 text-xl leading-relaxed max-w-md">
              Our work speaks through results, and we're honored when it resonates with the industry. Here's a glimpse of our creative impact and recognition.
            </p>
          </motion.div>

          {/* Awards List */}
          <motion.div 
            initial="hidden" 
            whileInView="visible" 
            viewport={{ once: false, amount: 0.2 }} 
            variants={staggerContainer}
            className="flex flex-col"
          >
            {/* Table Header */}
            <div className="flex justify-between text-gray-300 text-sm uppercase tracking-wider mb-6 pb-2 border-b border-gray-100">
              <span>Award</span>
              <span>Date</span>
            </div>

            {/* List Items */}
            {awards.map((item, index) => (
              <motion.div 
                key={index} 
                variants={fadeIn}
                className="flex flex-col py-6 border-b border-gray-100 last:border-0 group"
              >
                <div className="flex justify-between items-baseline mb-1 gap-4">
                  <h4 data-cursor="hover" className="text-xl md:text-2xl font-medium text-[#1a1a1a] group-hover:text-[#FF3E1A] transition-colors">
                    {item.name}
                  </h4>
                  <span className="text-[#1a1a1a] font-medium flex-shrink-0">{item.year}</span>
                </div>
                <p className="text-gray-400 text-sm md:text-base font-light">
                  {item.project}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* === RIGHT COLUMN: IMAGE & STATS CARD === */}
        <motion.div 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: false, amount: 0.2 }} 
          variants={fadeIn}
          className="flex flex-col w-full h-full"
        >
          {/* 1. Feature Image */}
          <div className="relative w-full aspect-[6/4] bg-gray-200 overflow-hidden">
            <Image 
              src="/about/18.jpeg" 
              alt="Boreal VR Headset" 
              fill 
              className="object-cover transition-transform duration-1000 hover:scale-105"
            />
            {/* Overlay Text */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <h3 className="text-white text-3xl md:text-4xl font-medium drop-shadow-md text-center px-4">
                Boreal VR Headset
              </h3>
            </div>
          </div>

          {/* 2. Stats / Details Box */}
          <div className="bg-gray-50 p-8 md:p-12 flex flex-col gap-10 md:gap-12">
            
            {/* Title */}
            <div className="flex flex-col gap-4">
              <h3 className="text-2xl md:text-3xl font-medium text-[#1a1a1a]">
                Best Digital Experience 2024
              </h3>
              <p className="text-gray-500 leading-relaxed text-lg">
                Our launch campaign for Boreal VR delivered exceptional results across all key performance indicators
              </p>
            </div>

            {/* Stats Grid */}
            <div className="flex flex-col gap-6 md:gap-8">
              {stats.map((stat, idx) => (
                <div key={idx} className="flex justify-between items-center border-b border-gray-200 pb-4 last:border-0">
                  <div className="flex flex-col max-w-[60%]">
                    <span className="text-[#1a1a1a] font-medium text-lg">{stat.label}</span>
                    <span className="text-gray-400 text-sm font-light">{stat.desc}</span>
                  </div>
                  <span data-cursor="hover" className="text-4xl md:text-5xl font-medium text-[#1a1a1a]">
                    {stat.value}
                  </span>
                </div>
              ))}
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
}