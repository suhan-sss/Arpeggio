'use client';

import AboutHeader from '@/components/work/AboutHeader';
import JournalHero from '@/components/journal/01_JournalHero';
import JournalList from '@/components/journal/02_JournalList';
import JournalGridCreativityAI from '@/components/journal/03_JournalGridCreativityAI';
import JournalGridTypographyEcology from '@/components/journal/04_JournalGridTypographyEcology';
import JournalGridAnimationSubscription from '@/components/journal/05_JournalGridAnimationSubscription'; // <--- Import here




import TransformBrands from '@/components/main/28_TransformBrands';
import Footer from '@/components/main/29_Footer';



export default function JournalPage() {
  return (
    <main className="w-full min-h-screen bg-white  md:cursor-none">
      
      <AboutHeader />
      
      <JournalHero />

      <JournalList />
      
      {/* Row 1 */}
      <JournalGridCreativityAI />
      
      {/* Row 2 (Remember to change pb-24 to pb-6 in this file for equal gaps) */}
      <JournalGridTypographyEcology />
      
      {/* Row 3 (New) */}
      <JournalGridAnimationSubscription />


      
      {/* =========================================
                      PAGE 28: benefit grid />
                    
                  ========================================= */} 
                <TransformBrands />
          
            {/* =========================================
                      PAGE 29: benefit grid />
                    
                  ========================================= */} 
                <Footer />
    













    {/* =========================================
          GLOBAL FIXED BUTTON
      ========================================= */}
      <div className="fixed bottom-5 right-10 hidden md:block cursor-pointer z-90 ">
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