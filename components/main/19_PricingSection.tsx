"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

// ... (Data Structure remains the same) ...
const planData = {
  core: {
    id: "core",
    label: "Core Plan",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 3-9 15 18-3Z"/><path d="M12 3v18"/></svg>
    ),
    imageSrc: "/26.jpg", 
    price: "$5,499",
    features: [
      { title: "First Mockup in 72hrs", desc: "Initial design concepts delivered in 3 days with quality-focused execution" },
      { title: "Single Project Queue", desc: "Dedicated project queue ensuring focused attention on your requirements" },
      { title: "Basic Design Iterations", desc: "Three rounds of design refinements to achieve your desired outcomes" },
      { title: "Dedicated Senior Designer", desc: "Experienced designer assigned to bring your vision to life effectively" },
      { title: "Standard Development", desc: "Standard development using proven frameworks for reliable results" },
    ],
  },
  pro: {
    id: "pro",
    label: "Pro Plan",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
    ),
    imageSrc: "/25.jpg", 
    price: "$9,800",
    features: [
      { title: "First Mockup in 48hrs", desc: "Immediate project kickoff with accelerated premium delivery time" },
      { title: "Priority Project Handling", desc: "Priority queue with enhanced team focus and rapid delivery" },
      { title: "Unlimited Design Iterations", desc: "Unlimited design refinements until perfect alignment is achieved" },
      { title: "Full Creative Team", desc: "Complete creative team access with senior experts and art direction" },
      { title: "Framer Development", desc: "Advanced Framer development optimized for SEO and responsiveness" },
    ],
  },
};

// ... (Variants remain the same) ...
const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
  transition: { duration: 0.5, ease: "easeOut" }
};

const staggerContainer = {
  animate: { 
    transition: { 
      staggerChildren: 0.1,
      delayChildren: 0.1 
    } 
  }
};

const PricingSection = () => {
  const [activePlan, setActivePlan] = useState('core');
  // Explicitly type the currentData if using TypeScript, or let it infer
  const currentData = planData[activePlan as keyof typeof planData];

  return (
    // FIX 1: Changed h-[105vh] to h-auto min-h-screen md:h-[105vh]
    // Use h-auto on mobile so it expands to fit stacked content.
    <section className="relative w-full h-auto min-h-screen md:h-[105vh] overflow-hidden z-50 bg-white flex items-center justify-center py-20 md:py-0">
      
      {/* FIX 2: Changed 'flex' to 'flex flex-col md:flex-row' (Vertical stack on mobile) */}
      <div className="flex flex-col md:flex-row w-full max-w-[95%] h-full pt-0 md:pt-16 items-center gap-10 md:gap-10">
        
        {/* === SECTION 1: IMAGE === */}
        {/* FIX 3: Changed w-1/3 to w-full md:w-1/3 */}
        {/* Added 'order-2 md:order-1' if you want image first on desktop but maybe second on mobile? 
            Let's keep natural order (Image top on mobile) for now. */}
        <div className="w-full md:w-1/3 h-[500px] md:h-full flex flex-col justify-center items-center relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={activePlan}
              initial={{ opacity: 0, x: -50, filter: "blur(10px)" }}
              animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, x: 50, filter: "blur(10px)" }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              
              // FIX 4: Changed fixed width w-[380px] to w-full md:w-[380px]
              // FIX 5: Changed fixed height h-[100vh] to h-[500px] md:h-[100vh]
              className="relative w-full md:w-[380px] h-[500px] md:h-[100vh] flex items-center justify-center"
            >
              <img 
                src={currentData.imageSrc} 
                alt={`${currentData.label} Box`}
                className="h-full w-full object-cover transition-transform duration-500"
              />

              {/* OVERLAYS */}
              <div className="absolute top-0 left-0 z-30 ml-6 mt-6 flex flex-col items-start text-left gap-1">
                 <h1 className="text-[#ff4400] font-sans text-2xl tracking-tight">
                   Arpeggio
                 </h1>
                 <h2 className="text-3xl font-sans text-gray-900 tracking-tight">
                    {currentData.label}
                 </h2>
              </div>

              <div className="absolute bottom-4 left-4 z-20">
                 <p className="text-gray-500 text-sm font-medium">
                   <span className="text-orange-500 mr-1">*</span> Pause or cancel whenever you wish.
                 </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>


        {/* === SECTION 2: CONTENT === */}
        {/* FIX 6: Changed w-1/3 to w-full md:w-1/3 */}
        <div className="w-full md:w-1/3 h-auto md:h-full flex flex-col items-center text-center justify-center">
          <div className="mb-8">
            <div className="flex items-center bg-gray-100 p-1 rounded-full shadow-md border border-gray-200">
                <ToggleButton 
                  isActive={activePlan === 'core'} 
                  onClick={() => setActivePlan('core')} 
                  data={planData.core}
                />
                <ToggleButton 
                  isActive={activePlan === 'pro'} 
                  onClick={() => setActivePlan('pro')} 
                  data={planData.pro}
                />
            </div>
          </div>

          <h2 className="font-sans text-4xl md:text-5xl font-medium text-gray-500 mb-8 leading-tight">
            Simple pricing, <br /> 
            powerful features, <br />
            no hidden fees
          </h2>

          <AnimatePresence mode="wait">
            <motion.div 
              key={activePlan + "price"}
              variants={fadeInUp}
              initial="initial" animate="animate" exit="exit"
              className="flex items-baseline gap-2 mb-3"
            >
              {/* FIX 7: Reduced mobile text size to 'text-6xl' */}
              <span className="font-sans text-6xl md:text-8xl font-bold text-[#1a1a1a] tracking-tighter">
                {currentData.price}
              </span>
              <span className="text-gray-400 text-xl font-sans">/month</span>
            </motion.div>
          </AnimatePresence>

          <p className="text-orange-500 font-medium mb-12 text-sm tracking-wide">
            * Minimal booking period — 2 months.
          </p>

          <div className="flex flex-col gap-8 w-full items-center">
             <p className="text-gray-400 text-lg font-light max-w-xs leading-relaxed">
               Schedule a brief call if you need further clarification.
             </p>

             <div className="flex items-center gap-10">
                <BottomLink text="select plan" href="#" />
                <BottomLink text="quick call" href="#" />
             </div>
          </div>
        </div>


        {/* === SECTION 3: FEATURES === */}
        {/* FIX 8: Changed w-1/3 to w-full md:w-1/3 */}
        {/* FIX 9: Changed pl-6 to pl-0 md:pl-6 (remove padding on mobile) */}
        <div className="w-full md:w-1/3 h-auto md:h-full flex flex-col justify-center pl-0 md:pl-6 pb-20 md:pb-0">
          <AnimatePresence mode="wait">
            <motion.ul 
              key={activePlan + "list"}
              variants={staggerContainer}
              initial="initial" 
              animate="animate" 
              exit="exit"
              className="space-y-6"
            >
              {currentData.features.map((feature, index) => (
                <FeatureItem key={index} title={feature.title} desc={feature.desc} />
              ))}
            </motion.ul>
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
};

// --- SUB-COMPONENTS ---

const ToggleButton = ({ isActive, onClick, data }: any) => (
  <button
    onClick={onClick}
    className={`flex items-center gap-2 px-6 py-2.5 rounded-full text-base font-medium transition-all duration-300 ${
      isActive 
        ? "bg-[#2b2f39] text-white shadow-lg" 
        : "text-gray-500 hover:text-gray-900 bg-transparent"
    }`}
  >
    <span>{data.label}</span>
    <span className={`${isActive ? "text-orange-500" : "text-gray-400"}`}>
      {data.icon}
    </span>
  </button>
);

const FeatureItem = ({ title, desc }: any) => (
  <motion.li variants={fadeInUp} className="flex flex-col w-full">
    <div className="flex items-start gap-4">
      <div className="mt-1 shrink-0 w-4 h-4 rounded border-[1.5px] border-orange-500 flex items-center justify-center text-orange-500 bg-orange-50/50">
        <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
      </div>
      <div className="pb-5">
        <h4 className="font-sans text-lg font-normal text-gray-800 mb-1">{title}</h4>
        <p className="font-sans text-sm text-gray-400 leading-relaxed font-light">{desc}</p>
      </div>
    </div>
    <hr className="w-full border-gray-200" />
  </motion.li>
);

const BottomLink = ({ text, href }: any) => (
  <a 
    href={href} 
    className="group relative text-gray-900 font-sans text-xl font-medium  md:cursor-none tracking-tight hover:text-[#ff4400] transition-colors pb-1"
  >
    {text}
    <span className="absolute bottom-0 left-0 w-8 h-[2px] bg-[#ff4400] transition-all duration-300 group-hover:w-full" />
  </a>
);

export default PricingSection;