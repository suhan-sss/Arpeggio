'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { X } from 'lucide-react';

import AboutHeader from '@/components/work/AboutHeader';
import TransformBrands from '@/components/main/28_TransformBrands';
import Footer from '@/components/main/29_Footer';

export default function TermsOfService() {
  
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
         - VERTICAL: py-20 md:py-32
      */}
      <div className="max-w-[95%] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 px-6 md:px-12 lg:gap-24 py-20 md:py-32">

        {/* --- LEFT COLUMN (Fixed/Sticky) --- */}
        <div className="lg:col-span-4 relative">
          <div className="lg:sticky lg:top-32 flex flex-col items-start h-auto">
            
            <motion.div 
              initial="hidden" 
              animate="visible" 
              variants={fadeIn}
            >
              {/* Date */}
              <span className="text-gray-400 text-sm uppercase border-b border-gray-200 pb-4 tracking-widest mb-6 block w-full">
                Last update 
                <span className='font-bold ml-4 text-black text-base'>March 4, 2023</span>
              </span>
              
              {/* Title */}
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6 md:mb-8 mt-4 leading-[0.9]">
                Terms of Service
              </h1>
              
              {/* Subtitle */}
              <p className="text-lg md:text-2xl text-gray-500 font-light leading-snug max-w-xs mb-8 md:mb-12">
                Essential guidelines for working with Arpeggio Creative Agency
              </p>
            </motion.div>

            {/* Red Box Button (Back to Home) */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <Link href="/" className="group block">
                <div className="w-16 h-16 md:w-20 md:h-20 bg-[#FF3E1A] text-white flex items-center rounded-xl justify-center transition-transform duration-300 group-hover:scale-105 shadow-lg">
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
            className="prose prose-lg prose-gray max-w-none"
          >
            {/* Intro Paragraph */}
            <p className="text-xl md:text-4xl font-light text-[#1a1a1a] leading-tight mb-12 md:mb-16">
              Our Terms of Service outlines our client agreement, setting clear guidelines for deliverables, payments, and intellectual property rights. This protects both parties and prevents misunderstandings in creative projects.
            </p>

            {/* 1. Service Scope */}
            <div className="mb-12 md:mb-16">
              <h3 className="text-xl md:text-2xl font-medium text-[#1a1a1a] mb-4 md:mb-6 pb-2 border-b border-gray-200">
                Service Scope
              </h3>
              <p className="text-lg md:text-xl text-gray-600 font-light leading-relaxed">
                We provide digital product design, branding, web development, and creative consulting services. Project specifics are defined in individual agreements.
              </p>
            </div>

            {/* 2. Project Terms */}
            <div className="mb-12 md:mb-16">
              <h3 className="text-xl md:text-2xl font-medium text-[#1a1a1a] mb-4 md:mb-6 pb-2 border-b border-gray-200">
                Project Terms
              </h3>
              <p className="text-lg md:text-xl text-gray-600 font-light leading-relaxed">
                All projects require a signed agreement, 50% upfront deposit, and clearly defined deliverables. Changes to scope require written approval and may affect pricing.
              </p>
            </div>

            {/* 3. Intellectual Property */}
            <div className="mb-12 md:mb-16">
              <h3 className="text-xl md:text-2xl font-medium text-[#1a1a1a] mb-4 md:mb-6 pb-2 border-b border-gray-200">
                Intellectual Property
              </h3>
              <p className="text-lg md:text-xl text-gray-600 font-light leading-relaxed">
                Clients retain ownership of their original materials and final deliverables upon full payment. Arpeggio retains rights to unused concepts and portfolio usage unless otherwise agreed.
              </p>
            </div>

            {/* 4. Payment Structure */}
            <div className="mb-12 md:mb-16">
              <h3 className="text-xl md:text-2xl font-medium text-[#1a1a1a] mb-4 md:mb-6 pb-2 border-b border-gray-200">
                Payment Structure
              </h3>
              <p className="text-lg md:text-xl text-gray-600 font-light leading-relaxed">
                Project fees are outlined in individual agreements. Final payment is due before file delivery. Additional costs for third-party services, rush fees, or scope changes will be billed separately.
              </p>
            </div>

            {/* 5. Timeline & Communication */}
            <div className="mb-12 md:mb-16">
              <h3 className="text-xl md:text-2xl font-medium text-[#1a1a1a] mb-4 md:mb-6 pb-2 border-b border-gray-200">
                Timeline & Communication
              </h3>
              <p className="text-lg md:text-xl text-gray-600 font-light leading-relaxed">
                Project timelines are established in agreements. Response time during business hours is within 24 hours. Delays due to client feedback may affect project completion.
              </p>
            </div>

            {/* 6. Confidentiality */}
            <div className="mb-12 md:mb-16">
              <h3 className="text-xl md:text-2xl font-medium text-[#1a1a1a] mb-4 md:mb-6 pb-2 border-b border-gray-200">
                Confidentiality
              </h3>
              <p className="text-lg md:text-xl text-gray-600 font-light leading-relaxed">
                We maintain strict confidentiality of client information and implement appropriate data security measures. NDAs are available upon request.
              </p>
            </div>

            {/* 7. Termination Rights */}
            <div className="mb-12 md:mb-16">
              <h3 className="text-xl md:text-2xl font-medium text-[#1a1a1a] mb-4 md:mb-6 pb-2 border-b border-gray-200">
                Termination Rights
              </h3>
              <p className="text-lg md:text-xl text-gray-600 font-light leading-relaxed">
                Either party may terminate with written notice. Payment is required for completed work. Kill fees may apply as per agreement terms.
              </p>
            </div>

            {/* 8. Liability */}
            <div className="mb-12 md:mb-16">
              <h3 className="text-xl md:text-2xl font-medium text-[#1a1a1a] mb-4 md:mb-6 pb-2 border-b border-gray-200">
                Liability
              </h3>
              <p className="text-lg md:text-xl text-gray-600 font-light leading-relaxed">
                Services are provided "as is" with no guarantee of specific results. Liability is limited to project fees paid. We operate under Italian law.
              </p>
            </div>

          </motion.div>
        </div>

      </div>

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