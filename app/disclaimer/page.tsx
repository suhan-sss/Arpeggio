'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { X } from 'lucide-react';

import AboutHeader from '@/components/work/AboutHeader';
import TransformBrands from '@/components/main/28_TransformBrands';
import Footer from '@/components/main/29_Footer';

export default function Disclaimer() {
  
  // Animation for smooth entry
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <main className="w-full min-h-screen bg-white text-[#1a1a1a] selection:bg-[#FF3E1A] selection:text-white">
      
      <AboutHeader />

      {/* Grid Layout 
        - PADDING: Adjusted to px-6 md:px-12 to match other pages
        - VERTICAL: Reduced mobile py-32 -> py-20
      */}
      <div className="max-w-[95%] mx-auto grid grid-cols-1 lg:grid-cols-12 px-6 md:px-12 gap-12 lg:gap-24 py-20 md:py-32">

        {/* --- LEFT COLUMN (Sticky Title & Nav) --- */}
        <div className="lg:col-span-4 relative">
          <div className="lg:sticky lg:top-32 flex flex-col items-start h-auto">
            
            <motion.div 
              initial="hidden" 
              animate="visible" 
              variants={fadeIn}
            >
              {/* Date */}
              <div className="text-gray-400 text-sm uppercase border-b border-gray-200 pb-4 tracking-widest mb-6 w-full">
                Last update 
                <span className='font-bold ml-4 text-black text-base'>March 4, 2023</span>
              </div>
              
              {/* Title */}
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6 md:mb-8 leading-[0.9]">
                Disclaimer
              </h1>
              
              {/* Subtitle */}
              <p className="text-lg md:text-2xl text-gray-500 font-light leading-snug max-w-xs mb-8 md:mb-12">
                Important notice regarding Arpeggio's services and communications
              </p>
            </motion.div>

            {/* Red Box Button (Back to Home) */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <Link href="/" className="group block">
                <div className="w-16 h-16 md:w-20 md:h-20 bg-[#FF3E1A] text-white flex rounded-xl items-center justify-center transition-transform duration-300 group-hover:scale-105 shadow-lg">
                  <X size={32} strokeWidth={1.5} />
                </div>
              </Link>
            </motion.div>

          </div>
        </div>


        {/* --- RIGHT COLUMN (Scrollable Content) --- */}
        <div className="lg:col-span-8">
          <motion.div 
            initial="hidden" 
            animate="visible" 
            variants={fadeIn}
            className="space-y-12 md:space-y-16"
          >
            {/* Intro Paragraph */}
            <p className="text-xl md:text-4xl font-light text-[#1a1a1a] leading-tight">
              Our Disclaimer defines service boundaries and responsibilities. While we commit to excellence, creative work involves subjective elements and external factors that may affect outcomes.
            </p>

            {/* 1. Professional Judgment */}
            <div>
              <h3 className="text-xl md:text-2xl font-medium text-[#1a1a1a] mb-4 md:mb-6 pb-2 border-b border-gray-200">
                Professional Judgment
              </h3>
              <p className="text-lg md:text-xl text-gray-600 font-light leading-relaxed">
                The information and services provided by Arpeggio SRL are based on professional experience and judgment. While we strive for excellence, specific results cannot be guaranteed and may vary based on individual circumstances.
              </p>
            </div>

            {/* 2. Website Content */}
            <div>
              <h3 className="text-xl md:text-2xl font-medium text-[#1a1a1a] mb-4 md:mb-6 pb-2 border-b border-gray-200">
                Website Content
              </h3>
              <p className="text-lg md:text-xl text-gray-600 font-light leading-relaxed">
                Our website content, including portfolio pieces, case studies, and blog posts, is for informational purposes only. All imagery and content are protected by copyright unless explicitly stated otherwise.
              </p>
            </div>

            {/* 3. Third-Party Content */}
            <div>
              <h3 className="text-xl md:text-2xl font-medium text-[#1a1a1a] mb-4 md:mb-6 pb-2 border-b border-gray-200">
                Third-Party Content
              </h3>
              <p className="text-lg md:text-xl text-gray-600 font-light leading-relaxed">
                We may reference or link to third-party content, services, or websites. Arpeggio is not responsible for external content and cannot guarantee their accuracy or suitability.
              </p>
            </div>

            {/* 4. Project Outcomes */}
            <div>
              <h3 className="text-xl md:text-2xl font-medium text-[#1a1a1a] mb-4 md:mb-6 pb-2 border-b border-gray-200">
                Project Outcomes
              </h3>
              <p className="text-lg md:text-xl text-gray-600 font-light leading-relaxed">
                While we aim for optimal results in all projects, success depends on various factors including client cooperation, market conditions, and implementation. Past performance does not guarantee future results.
              </p>
            </div>

            {/* 5. Confidentiality */}
            <div>
              <h3 className="text-xl md:text-2xl font-medium text-[#1a1a1a] mb-4 md:mb-6 pb-2 border-b border-gray-200">
                Confidentiality
              </h3>
              <p className="text-lg md:text-xl text-gray-600 font-light leading-relaxed">
                Case studies and portfolio pieces are shared with client permission. Confidential information is protected according to our Privacy Policy and individual NDAs.
              </p>
            </div>

            {/* 6. Financial Decisions */}
            <div>
              <h3 className="text-xl md:text-2xl font-medium text-[#1a1a1a] mb-4 md:mb-6 pb-2 border-b border-gray-200">
                Financial Decisions
              </h3>
              <p className="text-lg md:text-xl text-gray-600 font-light leading-relaxed">
                Any financial information or projections provided are estimates only. Clients should conduct their own due diligence and seek professional financial advice for business decisions.
              </p>
            </div>

            {/* 7. Accuracy of Information */}
            <div>
              <h3 className="text-xl md:text-2xl font-medium text-[#1a1a1a] mb-4 md:mb-6 pb-2 border-b border-gray-200">
                Accuracy of Information
              </h3>
              <p className="text-lg md:text-xl text-gray-600 font-light leading-relaxed">
                While we strive to maintain accurate and updated information, we make no warranties about the completeness, reliability, or accuracy of website content and communications.
              </p>
            </div>

            {/* 8. Contact Information */}
            <div>
              <h3 className="text-xl md:text-2xl font-medium text-[#1a1a1a] mb-4 md:mb-6 pb-2 border-b border-gray-200">
                Contact Information
              </h3>
              <div className="text-lg md:text-2xl text-[#1a1a1a] font-light space-y-1">
                <p>Arpeggio SRL</p>
                <p>Via Monte Napoleone 3</p>
                <p>20121 Milano, Italy</p>
                <p className="mt-4">Phone: (08) 560 8890</p>
                <a href="mailto:legal@arpeggio.com" className="block hover:text-[#FF3E1A] transition-colors">
                  Email: legal@arpeggio.com
                </a>
              </div>
            </div>

            {/* Footer Note */}
            <div className="pt-8 border-t border-gray-100">
              <p className="text-gray-400 text-base md:text-lg font-light">
                This disclaimer is subject to change without notice.
              </p>
            </div>

          </motion.div>
        </div>

      </div>

      
      {/* SECTIONS BELOW */}
      <TransformBrands />
      <Footer />

      {/* =========================================
             GLOBAL FIXED BUTTON
         ========================================= */}
      {/* FIX: z-90 -> z-[90] */}
      <div className="fixed bottom-5 right-10 hidden md:block z-[90]">
        <button className={`group bg-[rgb(43,47,57)] text-white px-3 py-3 rounded-[8px]  md:cursor-none flex items-center gap-3 hover:bg-[#FF3E1A] cursor-pointer transition-colors duration-500 `}>
          {/* 1st Div: Text */}
          <div className="h-[20px] overflow-hidden">
            <div className="flex flex-col transition-transform duration-500 ease-in-out group-hover:-translate-y-[20px]">
              <span className="h-[20px] flex items-center leading-none whitespace-nowrap">
                Buy Template
              </span>
              <span className="h-[20px] flex items-center leading-none whitespace-nowrap">
                Buy for $129
              </span>
            </div>
          </div>

          {/* 2nd Div: Arrow Window */}
          <div className="h-[20px] w-[20px] overflow-hidden relative ">
            <div className="absolute top-0 flex transition-transform duration-500 ease-in-out -translate-x-[20px] group-hover:translate-x-0">
              <span className="w-[20px] h-[20px] flex items-center justify-center text-xl leading-none">←</span>
              <span className="w-[20px] h-[20px] flex items-center justify-center text-xl leading-none">→</span>
            </div>
          </div>
        
        </button>
      </div>
                      
    </main>
  );
}