'use client';
import GlobalFixedButton from '@/components/01_GlobalFixedButton';
import AboutHeader from '@/components/work/AboutHeader';
import ContactHero from '@/components/contact/01_ContactHero';
import ContactForm from '@/components/contact/02_ContactForm';
import ContactOptions from '@/components/contact/03_ContactOptions';
import ContactFAQHeader from '@/components/contact/04_ContactFAQHeader';
import ContactFAQAccordion from '@/components/contact/05_ContactFAQAccordion';
import ContactTestimonialHeader from '@/components/contact/06_ContactTestimonialHeader'; // <--- Import here
import ClientStories from '@/components/contact/07_ClientStories';
import InsightsSection from '@/components/main/25_InsightsSection';



import TransformBrands from '@/components/main/28_TransformBrands';
import Footer from '@/components/main/29_Footer';


export default function ContactPage() {
  return (
    <main className="w-full min-h-screen  md:cursor-none  bg-white">
      
      <AboutHeader />
      
      <ContactHero />
      
      <ContactForm />

      <ContactOptions />
      
      <ContactFAQHeader />

      <ContactFAQAccordion />
      
      
      <ContactTestimonialHeader />

      <ClientStories/>

       <InsightsSection />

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