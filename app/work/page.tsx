'use client';

import AboutHeader from '@/components/work/AboutHeader'; // Assuming you have a common Header component
import GlobalFixedButton from '@/components/01_GlobalFixedButton';
import WorkShowcase from '@/components/work/01_WorkShowcase';
import WorkIntro from '@/components/work/02_WorkIntro';
import WorkGridVelocityStride from '@/components/work/03_WorkGridVelocityStride'
import WorkGridHoekstraFrost from '@/components/work/04_WorkGridHoekstraFrost';
import WorkGridMercatoVespa from '@/components/work/05_WorkGridMercatoVespa';


import TransformBrands from '@/components/main/28_TransformBrands';
import Footer from '@/components/main/29_Footer';

    


export default function WorkPage() {
  return (
    <main className="w-full bg-white min-h-screen text-white">
      
      {/* Header Component */}
      <AboutHeader />

     {/* 1. Hero (workshowcase) */}
     <WorkShowcase />

     {/* 2. Intro Text Section (White background as per image) */}
      <WorkIntro />
    

     {/* 3. Velocity & Stride (Grid) */}
      <WorkGridVelocityStride />

    {/* 4. Hoekstra & Frost (No top/bottom padding) */}
      <WorkGridHoekstraFrost />

    {/* 5. Mercato & Vespa (No top padding) */}
      <WorkGridMercatoVespa />
      
      {/* =========================================
                    PAGE 28: benefit grid />
                  
                ========================================= */} 
              <TransformBrands />
        
          {/* =========================================
                    PAGE 29: benefit grid />
                  
                ========================================= */} 
              <Footer />

    




<GlobalFixedButton />


    

    </main>
  );
}