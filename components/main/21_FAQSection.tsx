"use client";

import { SetStateAction, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

// --- FAQ DATA ---
const faqData = [
  {
    question: "What can I expect within 48 hours?",
    answer: "You'll receive an initial mockup or design draft, giving you a first look at our creative direction for your project. We prioritize speed without compromising quality to keep your momentum going."
  },
  {
    question: "How does the subscription model work?",
    answer: "Our subscription is simple: you pay a flat monthly fee for access to our design team. You can submit unlimited requests, and we work on them one by one (or two at a time for the Pro plan) until you are satisfied."
  },
  {
    question: "Can I pause my subscription if needed?",
    answer: "Absolutely. If you have no design needs for a specific period, you can pause your subscription and resume it later. There are no hidden fees or penalties for pausing."
  },
  {
    question: "Who will I be working with on my projects?",
    answer: "You will be matched with a dedicated senior designer who specializes in your specific needs. You won't be passed around to interns; you get consistent, high-quality work from an expert."
  },
  {
    question: "How do I get started with Arpeggio?",
    answer: "Getting started is easy. Simply choose a plan that fits your needs, sign up, and you'll get immediate access to your design dashboard where you can start submitting requests right away."
  },
  {
    question: "How do revisions work?",
    answer: "Revisions are unlimited. We want you to be 100% happy with the result. Just leave your feedback directly on the design files or in the dashboard, and we'll make the updates promptly."
  },
];

// --- ANIMATION VARIANTS ---
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" }
  },
};

const lineVariants = {
  hidden: { scaleX: 0, originX: 0 },
  visible: { 
    scaleX: 1, 
    transition: { duration: 0.8, ease: "easeInOut" }
  }
};

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="relative w-full z-50 bg-white py-24  md:cursor-none px-6 md:px-12 lg:px-20">
      
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-3 gap-16 lg:gap-24 items-start">
        
        {/* --- LEFT COLUMN (2/3 WIDTH) --- */}
        <motion.div 
          className="flex flex-col w-full lg:col-span-2"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {faqData.map((item, index) => (
            <div key={index} className="w-full">
              <motion.div variants={lineVariants} className="w-full h-[1px] bg-gray-200" />
              
              <motion.div variants={itemVariants} className="w-full">
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full py-8 flex justify-between  md:cursor-none items-start group text-left gap-4"
                >
                  <span className={`text-xl md:text-2xl font-medium transition-colors duration-300 ${openIndex === index ? "text-black" : "text-[#1a1a1a] group-hover:text-[#FF3E1A]"}`}>
                    {item.question}
                  </span>
                  
                  {/* Arrow Icon */}
                  <div className="relative w-6 h-6 flex flex-col justify-center items-center shrink-0 mt-1">
                    <motion.div 
                      animate={{ rotate: openIndex === index ? 45 : 0, y: openIndex === index ? 0 : -4 }}
                      className="absolute w-6 h-[2px] bg-[#FF3E1A]" 
                    />
                    <motion.div 
                      animate={{ rotate: openIndex === index ? -45 : 0, y: openIndex === index ? 0 : 4 }}
                      className="absolute w-6 h-[2px] bg-[#FF3E1A]" 
                    />
                  </div>
                </button>

                <AnimatePresence>
                  {openIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.04, 0.62, 0.23, 0.98] }}
                      className="overflow-hidden"
                    >
                      <p className="text-gray-500 text-lg leading-relaxed pb-8 pr-10">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>

              {index === faqData.length - 1 && (
                 <motion.div variants={lineVariants} className="w-full h-[1px] bg-gray-200" />
              )}
            </div>
          ))}
        </motion.div>

        {/* --- RIGHT COLUMN (1/3 WIDTH) --- */}
        <div className="lg:col-span-1 h-full  md:cursor-none mt-10 lg:mt-0 flex flex-col items-start lg:items-end">
          
          {/* FIX: Changed 'absoulte' (typo) to 'sticky' */}
          <div className="sticky top-20 flex flex-col gap-3 h-fit pl-0 lg:pl-12">
            
            <div className="relative w-full max-w-[350px] aspect-square overflow-hidden bg-gray-100">
              <Image
                src="/27.jpg"
                alt="Office meeting"
                fill
                className="object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>

            <div className="flex flex-col gap-3 max-w-[350px]">
              <h3 className="text-2xl md:text-3xl font-semibold text-[#1a1a1a] tracking-tight leading-tight">
                Still looking for answers or need a good chat?
              </h3>
              <p className="text-gray-500 text-lg leading-relaxed">
                Our team will guide you through our design process, project specifications and cost estimate.
              </p>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}