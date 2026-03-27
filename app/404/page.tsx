'use client';

import Link from 'next/link';
import Image from 'next/image';

import AboutHeader from '@/components/work/AboutHeader';
import TransformBrands from '@/components/main/28_TransformBrands';
import Footer from '@/components/main/29_Footer';

export default function NotFound() {
  return (
    <main className="w-full">
      
      {/* 1. HEADER POSITIONING: 
          Wrapped in absolute z-50 so it sits ON TOP of the hero image 
          instead of pushing it down. 
      */}
      <div className="absolute top-0 left-0 w-full z-50">
        <AboutHeader />
      </div>

      {/* 2. HERO SECTION */}
      <section className="relative w-full h-screen overflow-hidden bg-orange-200">
        
        {/* Background Image */}
        <div className="absolute inset-0 w-full h-full z-0">
          <Image
            src="/404/2.jpeg" 
            alt="Desert Background"
            fill
            className="object-cover"
            priority
          />
          {/* Overlay: Increased slightly to 20% for better text contrast */}
          <div className="absolute inset-0 bg-black/20" />
        </div>

        {/* Content Container */}
        <div className="relative z-10 w-full h-full flex flex-col items-center justify-center text-center px-4 text-white">
          
          {/* FONT SIZE FIX: 
              text-[180px] is too big for mobile. 
              Changed to text-[100px] mobile / text-[250px] desktop. 
          */}
          <h1 className="text-[100px] md:text-[250px] font-bold leading-none tracking-tighter select-none">
            404
          </h1>

          <h2 className="text-2xl md:text-5xl font-medium tracking-tight mb-4">
            Seems like we lost each other...
          </h2>
          
          <p className="text-lg md:text-2xl font-light opacity-90 mb-12">
            Don't worry – this isn't goodbye forever.
          </p>

          <Link 
            href="/" 
            className="relative text-xl md:text-2xl group"
          >
            back to home
            {/* Animated Underlines */}
            <span className="absolute left-0 bottom-0 w-full h-[1px] bg-white transition-transform duration-300 origin-left scale-x-100 group-hover:scale-x-0" />
            <span className="absolute left-0 bottom-0 w-full h-[1px] bg-white transition-transform duration-300 origin-right scale-x-0 group-hover:scale-x-100" />
          </Link>

        </div>
      </section>

      {/* 3. SECTIONS BELOW THE FOLD */}
      <TransformBrands />
      <Footer />

      {/* =========================================
             GLOBAL FIXED BUTTON
         ========================================= */}
      {/* Z-INDEX FIX: Changed z-90 to z-[90] */}
      <div className="fixed bottom-5 right-10 hidden md:block z-[90]">
        <button className="group bg-[rgb(43,47,57)] text-white px-3 py-3 rounded-[8px] flex items-center gap-3 hover:bg-[#FF3E1A] cursor-pointer transition-colors duration-500">
          
          {/* 1st Div: Vertical Text Slide */}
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

          {/* 2nd Div: Horizontal Arrow Slide */}
          <div className="h-[20px] w-[20px] overflow-hidden relative">
            <div className="absolute top-0 flex transition-transform duration-500 ease-in-out -translate-x-[20px] group-hover:translate-x-0">
              {/* Arrow entering from left */}
              <span className="w-[20px] h-[20px] flex items-center justify-center text-xl leading-none">←</span>
              {/* Arrow leaving to right */}
              <span className="w-[20px] h-[20px] flex items-center justify-center text-xl leading-none">→</span>
            </div>
          </div>
        
        </button>
      </div>

    </main>
  );
}