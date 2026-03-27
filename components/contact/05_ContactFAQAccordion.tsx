'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ContactFAQAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const faqs = [
    {
      question: "What can I expect within 48 hours?",
      answer: "Within the first 48 hours, we will review your project requirements, set up your dedicated workspace, and schedule a kickoff call. You'll also receive a preliminary project timeline and a checklist of any assets we need to get started immediately."
    },
    {
      question: "How does the subscription model work?",
      answer: "Our subscription model provides you with a dedicated design team for a flat monthly fee. You can submit unlimited requests, and we work on them one by one (or two at a time, depending on your plan). There are no hidden fees, and you can cancel anytime."
    },
    {
      question: "Can I pause my subscription if needed?",
      answer: "Yes, absolutely. If you have a quiet period or run out of tasks, you can pause your subscription. The remaining days in your billing cycle will be saved and can be used anytime in the future when you reactivate."
    },
    {
      question: "Who will I be working with on my projects?",
      answer: "You will be working with a dedicated project manager and a senior designer. Depending on the complexity of your request, we may also bring in specialists for motion graphics, illustration, or specific development tasks."
    },
    {
      question: "How do I get started with Arpeggio?",
      answer: "It's simple! Click the 'Schedule Now' button above to book a 15-minute intro call, or choose a plan directly. Once subscribed, you'll get instant access to your Trello board where you can start adding requests immediately."
    },
    {
      question: "How do revisions work?",
      answer: "We offer unlimited revisions. If you're not 100% happy with a design, just leave a comment on the task, and we'll keep refining it until it matches your vision perfectly. Revisions are usually turned around within 24 hours."
    }
  ];

  return (
    <section className="w-full bg-white pb-20 md:pb-32 px-6 md:px-12 text-[#1a1a1a]">
      <div className="">
        
        {/* Top Border */}
        <div className="w-full h-[1px] bg-gray-200" />

        {faqs.map((faq, index) => {
          const isOpen = openIndex === index;

          return (
            <div key={index} className="w-full">
              
              {/* Question Header */}
              <button 
                onClick={() => toggleFAQ(index)}
                // Added gap-4 to prevent text from overlapping the icon on small screens
                className="w-full py-8 flex justify-between items-center text-left group gap-4"
              >
                <span className="text-xl md:text-3xl font-light group-hover:opacity-70 transition-opacity">
                  {faq.question}
                </span>
                
                {/* --- YOUR ORIGINAL BUTTON LOGIC RESTORED --- */}
                <div className="relative w-8 h-4 flex flex-col justify-between items-end flex-shrink-0">
                  {/* Top Line */}
                  <motion.span 
                    animate={{ rotate: isOpen ? 45 : 0, y: isOpen ? 6 : 0 }}
                    className="w-8 h-[2px] bg-[#FF3E1A]"
                  />
                  {/* Bottom Line */}
                  <motion.span 
                    animate={{ rotate: isOpen ? -45 : 0, y: isOpen ? -6 : 0 }}
                    className="w-8 h-[2px] bg-[#FF3E1A]"
                  />
                </div>
              </button>

              {/* Expandable Answer */}
              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <p className="pb-8 text-base md:text-xl text-gray-500 font-light leading-relaxed max-w-3xl">
                      {faq.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Bottom Border */}
              <div className="w-full h-[1px] bg-gray-200" />
            </div>
          );
        })}

      </div>
    </section>
  );
}