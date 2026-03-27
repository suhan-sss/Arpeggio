'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { X } from 'lucide-react';

import AboutHeader from '@/components/work/AboutHeader';
import TransformBrands from '@/components/main/28_TransformBrands';
import Footer from '@/components/main/29_Footer';

export default function PrivacyPolicy() {
  
  // Animation variants for smooth entrance
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <main className="w-full min-h-screen bg-white text-[#1a1a1a] selection:bg-[#FF3E1A] selection:text-white">
       
      <AboutHeader />

      {/* Grid Layout 
         - PADDING: Adjusted to px-6 md:px-12 to match Disclaimer & Home
         - VERTICAL: py-20 md:py-32
      */}
      <div className="max-w-[95%] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 px-6 md:px-12 lg:gap-24 py-20 md:py-32">

        {/* --- LEFT COLUMN (Sticky Title & Nav) --- */}
        <div className="lg:col-span-4 relative">
          <div className="lg:sticky lg:top-32 flex flex-col items-start h-auto">
            
            <motion.div 
              initial="hidden" 
              animate="visible" 
              variants={fadeIn}
            >
              <span className="text-gray-400 text-sm uppercase border-b border-gray-200 pb-4 tracking-widest mb-6 block w-full">
                Last update <span className='font-bold ml-4 text-black text-base'>March 4, 2023</span>
              </span>
              
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6 md:mb-8 mt-4 leading-[0.9]">
                Privacy Policy
              </h1>
              
              <p className="text-lg md:text-2xl text-gray-500 font-light leading-snug max-w-xs mb-8 md:mb-12">
                How we handle and protect your information.
              </p>
            </motion.div>

            {/* Red Box Button (Close / Back) */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              <Link href="/" className="group block">
                <div className="w-16 h-16 md:w-20 md:h-20 bg-[#FF3E1A] text-white rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-105 shadow-lg">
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
            {/* Intro */}
            <p className="text-xl md:text-4xl font-light text-[#1a1a1a] leading-tight mb-12 md:mb-16">
              Our Privacy Policy outlines how we protect and handle your confidential information, from brand strategies to designs. We comply with data protection laws while ensuring your sensitive information remains secure.
            </p>

            {/* Section 1: Information We Collect */}
            <div className="mb-12 md:mb-16">
              <h3 className="text-xl md:text-2xl font-medium text-[#1a1a1a] mb-4 md:mb-6 border-b border-gray-200 pb-2">
                Information We Collect
              </h3>
              <ul className="space-y-3 md:space-y-4 text-gray-600 text-lg list-disc pl-5 marker:text-[#FF3E1A]">
                <li>Client contact details</li>
                <li>Project requirements and briefs</li>
                <li>Payment information</li>
                <li>Website usage data</li>
                <li>Communication records</li>
              </ul>
            </div>

            {/* Section 2: How We Use Information */}
            <div className="mb-12 md:mb-16">
              <h3 className="text-xl md:text-2xl font-medium text-[#1a1a1a] mb-4 md:mb-6 border-b border-gray-200 pb-2">
                How We Use Information
              </h3>
              <ul className="space-y-3 md:space-y-4 text-gray-600 text-lg list-disc pl-5 marker:text-[#FF3E1A]">
                <li>Project delivery and management</li>
                <li>Client communication</li>
                <li>Service improvement</li>
                <li>Legal compliance</li>
                <li>Marketing with consent</li>
              </ul>
            </div>

            {/* Section 3: Data Protection */}
            <div className="mb-12 md:mb-16">
              <h3 className="text-xl md:text-2xl font-medium text-[#1a1a1a] mb-4 md:mb-6 border-b border-gray-200 pb-2">
                Data Protection
              </h3>
              <ul className="space-y-3 md:space-y-4 text-gray-600 text-lg list-disc pl-5 marker:text-[#FF3E1A]">
                <li>Industry-standard security measures</li>
                <li>Encrypted data transmission</li>
                <li>Secure server storage</li>
                <li>Regular security audits</li>
                <li>Access limited to necessary personnel</li>
              </ul>
            </div>

            {/* Section 4: Information Sharing */}
            <div className="mb-12 md:mb-16">
              <h3 className="text-xl md:text-2xl font-medium text-[#1a1a1a] mb-4 md:mb-6 border-b border-gray-200 pb-2">
                Information Sharing
              </h3>
              <ul className="space-y-3 md:space-y-4 text-gray-600 text-lg list-disc pl-5 marker:text-[#FF3E1A]">
                <li>Never sold to third parties</li>
                <li>Shared only with authorized project partners</li>
                <li>Legal requirements when applicable</li>
                <li>Client approval required for case studies</li>
              </ul>
            </div>

            {/* Section 5: Your Rights */}
            <div className="mb-12 md:mb-16">
              <h3 className="text-xl md:text-2xl font-medium text-[#1a1a1a] mb-4 md:mb-6 border-b border-gray-200 pb-2">
                Your Rights
              </h3>
              <ul className="space-y-3 md:space-y-4 text-gray-600 text-lg list-disc pl-5 marker:text-[#FF3E1A]">
                <li>Access your data</li>
                <li>Request corrections</li>
                <li>Delete your information</li>
                <li>Opt out of marketing</li>
                <li>Export your data</li>
              </ul>
            </div>

            {/* Section 6: Cookies and Tracking */}
            <div className="mb-12 md:mb-16">
              <h3 className="text-xl md:text-2xl font-medium text-[#1a1a1a] mb-4 md:mb-6 border-b border-gray-200 pb-2">
                Cookies and Tracking
              </h3>
              <ul className="space-y-3 md:space-y-4 text-gray-600 text-lg list-disc pl-5 marker:text-[#FF3E1A]">
                <li>Essential functionality cookies</li>
                <li>Analytics for website improvement</li>
                <li>User preference storage</li>
                <li>Option to decline non-essential cookies</li>
              </ul>
            </div>

            {/* Section 7: Data Retention */}
            <div className="mb-12 md:mb-16">
              <h3 className="text-xl md:text-2xl font-medium text-[#1a1a1a] mb-4 md:mb-6 border-b border-gray-200 pb-2">
                Data Retention
              </h3>
              <ul className="space-y-3 md:space-y-4 text-gray-600 text-lg list-disc pl-5 marker:text-[#FF3E1A]">
                <li>Project files: 3 years after completion</li>
                <li>Financial records: 7 years</li>
                <li>Marketing data: Until opt-out</li>
                <li>Regular data review and cleanup</li>
              </ul>
            </div>

            {/* Section 8: Contact Us */}
            <div className="mb-16">
              <h3 className="text-xl md:text-2xl font-medium text-[#1a1a1a] mb-4 md:mb-6 border-b border-gray-200 ">
                Contact Us
              </h3>
              <p className="text-lg text-gray-600 mb-6">For privacy concerns:</p>
              
              <div className="text-lg md:text-2xl text-[#1a1a1a] font-light space-y-1">
                <a href="mailto:privacy@arpeggio.com" className="block hover:text-[#FF3E1A] transition-colors">
                  privacy@arpeggio.com
                </a>
                <p>Arpeggio SRL</p>
                <p>Via Monte Napoleone 3</p>
                <p>20121 Milano, Italy</p>
              </div>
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