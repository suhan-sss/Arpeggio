// app/about/page.tsx
import AboutHeader from '@/components/about/AboutHeader'; // Update path if needed
import AboutHero from '@/components/about/01_AboutHero';
import AboutIntro from '@/components/about/02_AboutIntro';
import AboutVision from '@/components/about/03_AboutVision';
import AboutService from '@/components/about/04_AboutService';
import AboutTeam from '@/components/about/05_AboutTeam';
import AboutApproach from '@/components/about/06_AboutApproach';
import AboutGallery from '@/components/about/07_AboutGallery';
import AboutSteps from '@/components/about/08_AboutSteps';
import AboutJoinHero from '@/components/about/09_AboutJoinHero';
import AboutAwards from '@/components/about/10_AboutAwards';
import AboutServicesCTA from '@/components/about/11_AboutServicesCTA';
import AboutCTA from '@/components/about/12_AboutCTA';


import TransformBrands from '@/components/main/28_TransformBrands';
import Footer from '@/components/main/29_Footer';

export default function AboutPage() {
  return (
    <main className="w-full bg-white">

    <AboutHeader /> {/* <-- Added Header */}
    
    {/* 1. Hero (Sticky z-0) */}
      <AboutHero />

    {/* 2. Intro (Sticky z-10) - Slides over Hero */}
      <AboutIntro />

    {/* 3. Vision (Relative z-20) - Slides over Intro */}
      <AboutVision />

    {/* 4. Service (Relative z-30) - Slides over Vision */}
    <AboutService />

    {/* 5. Team (Relative z-40) - Slides over Service */}
    <AboutTeam />

    {/*  6.About Approach (Relative z-50) */}
    <AboutApproach />

    {/*  7.About Gallery (Relative z-50) */}
    <AboutGallery />

    {/*  8.About Steps */}
    <AboutSteps />

    {/* New Zoom Effect Section */}
      <AboutJoinHero />

    {/* New Awards & Stats Section */}
      <AboutAwards />

    {/* New Services CTA Section */}
      <AboutServicesCTA />

    {/* Final Call to Action Section */}
      <AboutCTA />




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