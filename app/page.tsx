"use client";

import React from "react";
import { Playfair_Display, Inter } from "next/font/google";

// --- 1. IMPORT YOUR COMPONENTS ---

import GlobalHeader from '@/components/00_GlobalHeader';
import HeroSection from '@/components/main/01_HeroSection';
import ScrollExperience from '@/components/main/02_ScrollExperience';
import ProjectBoreal from '@/components/main/03_ProjectBoreal';     // Page 4
import ProjectVideo from '@/components/main/04_ProjectVideo';       // Page 5 (New)
import ProjectStride from '@/components/main/05_ProjectStride';     // Page 6 (New)
import AchievementsSection from "@/components/main/06_AchievementsSection";
import ProjectCampaign from "@/components/main/07_ProjectCampaign";
import PerformanceSection from "@/components/main/08_PerformanceSection";
import WhatWeDoSection from "@/components/main/09_WhatWeDoSection";
import ServicesSectionOne from "@/components/main/10_ServicesSectionOne";
import ServicesSectionTwo from "@/components/main/11_ServicesSectionTwo";
import WhyChooseUsSection from "@/components/main/12_WhyChooseUsSection";
import PremiumPlansSection from "@/components/main/13_PremiumPlansSection";

import BenefitGrid from "@/components/main/15_Benefit_Grid";

import Flexible from "@/components/main/17_Flexible";
import MembershipPlans from "@/components/main/18_MembershipPlans";
import PricingSection from "@/components/main/19_PricingSection";
import PopularQueries from "@/components/main/20_PopularQueries";
import FAQSection from "@/components/main/21_FAQSection";
import CTASection from '@/components/main/22_CTASection';

import ClientStories from '@/components/main/24_ClientStories';
import InsightsSection from '@/components/main/25_InsightsSection';
import NewsroomGrid from '@/components/main/26_NewsroomGrid';
import LibraryCTA from '@/components/main/27_LibraryCTA';



import TransformBrands from '@/components/main/28_TransformBrands';
import Footer from '@/components/main/29_Footer';





// --- Font Configuration ---
const serif = Playfair_Display({ 
  subsets: ["latin"], 
  weight: ["400", "500"] 
});

const sans = Inter({ 
  subsets: ["latin"], 
  weight: ["400", "600", "800"] 
});

// Helper for Logos (You can keep this here or move to a separate file later)
function LogoItem({ src, alt }: { src: string, alt: string }) {
  return (
    <div className="relative h-[30px] md:h-[40px] w-auto shrink-0 flex items-center justify-center opacity-60 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-500 md:cursor-pointer">
      <img src={src} alt={alt} className="h-full w-auto object-contain" />
    </div>
  );
}

export default function Home() {
  // REMOVED: All local cursor state. 
  // The Global Cursor in layout.tsx handles the red dot.
  // The individual components handle the "VISIT" cursor.

  return (
    // MAIN WRAPPER: Changed 'h-screen' to 'min-h-screen' so you can scroll to the second page
    <main className={`relative min-h-screen w-full bg-black ${sans.className}`}> 
      
    
      <GlobalHeader /> {/* <--- PLACED AT THE TOP */}
       
       

      {/* =========================================
          PAGE 1: HERO SECTION
      ========================================= */}
      <HeroSection />

      {/* =========================================
          PAGE 2: VIDEO SECTION
      ========================================= */}
      {/* =========================================
          PAGE 3: IMAGE GALLERY (6 Pictures)
      ========================================= */}
      <ScrollExperience />

      

     {/* =========================================
          PAGE 4: PROJECT PROMO (Boreal VR)
          - Added 'sticky top-0': Sticks to screen until covered
          - Added 'z-0': Low z-index so Page 5 slides ON TOP
      ========================================= */}

      <ProjectBoreal />

      {/* =========================================
          PAGE 5: VIDEO PROJECT PROMO
          - UPDATED: Changed to 'sticky top-0' so it sticks for Page 6 to cover it.
          - UPDATED: z-index is now 1.
      ========================================= */}
      <ProjectVideo />
    
      {/* =========================================
          PAGE 6: PROJECT PROMO (Final Layer)
          - relative: It moves normally to cover the sticky pages below.
          - z-2: Highest layer so far, covers Page 5.
          - bg-black: Ensures opacity.
      ========================================= */}
      <ProjectStride />

          
      {/* =========================================
          PAGE 7: ACHIEVEMENTS
          - z-3: MUST be higher than Page 6 (z-2) to slide OVER it.
          - relative: Moves naturally to cover the sticky pages below.
      ========================================= */}
      <AchievementsSection />


      {/* =========================================
          PAGE 8: BOREAL VR CAMPAIGN (Clone)
      ========================================= */}
      <ProjectCampaign />

      
      
      {/* =========================================
          PAGE 9: PERFORMANCE SNAPSHOT & CLIENTS
      ========================================= */}
      <PerformanceSection />

      {/* =========================================
          PAGE 10: "WHAT WE DO" INTRO
          - Switches to White Background
          - z-6: Stacks on top of previous black pages
      ========================================= */}
      <WhatWeDoSection />


      {/* =========================================
          PAGE 11: SERVICES (Branding & Digital)
          - z-6: Continues the white section flow
          - Grid Layout for Service Lists
      ========================================= */}
      <ServicesSectionOne />

      {/* =========================================
          PAGE 12: SERVICES (Development) & FOOTER CTA
          - z-6: Continues the white section flow
      ========================================= */}
      <ServicesSectionTwo />

      {/* =========================================
          PAGE 13: WHY CHOOSE US
          - z-6: Stacks on top/continues the white layer
      ========================================= */}
      <WhyChooseUsSection />

      {/* =========================================
          PAGE 14: PREMIUM PLANS, DESIGN DASHBOARD, AFFORDABLE PRICING
          - z-6: Stacks on top/continues the white layer
      ========================================= */}
      <PremiumPlansSection />

       
      {/* =========================================
          PAGE 15: benefit grid />
         
      ========================================= */}
      <BenefitGrid />
      

      {/* =========================================
          PAGE 17: benefit grid />
         
      ========================================= */}
      <Flexible />


      {/* =========================================
                PAGE 18: benefit grid />
              
            ========================================= */}
      <MembershipPlans />


      {/* =========================================
                PAGE 19: benefit grid />
              
            ========================================= */}
      <PricingSection />


      {/* =========================================
                PAGE 20: benefit grid />
              
            ========================================= */}
        <PopularQueries />


      {/* =========================================
                PAGE 21: benefit grid />
              
            ========================================= */}
        <FAQSection />


      {/* =========================================
                PAGE 22: benefit grid />
              
            ========================================= */}  
        <CTASection />
 

      {/* =========================================
                      PAGE 24: benefit grid />
                    
                  ========================================= */} 
        <ClientStories />


      {/* =========================================
                PAGE 25: benefit grid />
              
            ========================================= */} 
        <InsightsSection />


      {/* =========================================
                PAGE 26: benefit grid />
              
            ========================================= */} 
           <NewsroomGrid />
      {/* =========================================
                PAGE 27: benefit grid />
              
            ========================================= */} 
          <LibraryCTA />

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
      <div className="fixed bottom-5 right-10 hidden md:block md:cursor-pointer z-90 ">
        <button className={`group bg-[rgb(43,47,57)] text-white px-3 py-3 rounded-[8px]  md:cursor-pointer flex items-center gap-3 hover:bg-[#FF3E1A] cursor-pointer transition-colors duration-500 `}>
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