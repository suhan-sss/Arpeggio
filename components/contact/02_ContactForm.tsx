'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';

export default function ContactForm() {
  const [serviceOpen, setServiceOpen] = useState(false);
  const [budgetOpen, setBudgetOpen] = useState(false);

  return (
    // PADDING: Reduced mobile pb-24 -> pb-12
    <section className="w-full px-6 md:px-4 pb-12 md:pb-24 bg-white text-[#1a1a1a]">
      <div className="max-w-[95%] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">

        {/* --- LEFT COLUMN: Benefits List --- */}
        <div className="lg:col-span-3">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-2xl md:text-3xl font-medium mb-6 md:mb-8">Let's work together</h3>
            <ul className="space-y-3 md:space-y-4 text-gray-500 font-light text-base md:text-lg">
              <li className="flex items-start">
                <span className="mr-3 mt-2 w-1.5 h-1.5 bg-gray-400 rounded-full flex-shrink-0"></span>
                Quick response within 24 hours
              </li>
              <li className="flex items-start">
                <span className="mr-3 mt-2 w-1.5 h-1.5 bg-gray-400 rounded-full flex-shrink-0"></span>
                Transparent communication
              </li>
              <li className="flex items-start">
                <span className="mr-3 mt-2 w-1.5 h-1.5 bg-gray-400 rounded-full flex-shrink-0"></span>
                Real-time project tracking
              </li>
              <li className="flex items-start">
                <span className="mr-3 mt-2 w-1.5 h-1.5 bg-gray-400 rounded-full flex-shrink-0"></span>
                Multiple languages supported
              </li>
              <li className="flex items-start">
                <span className="mr-3 mt-2 w-1.5 h-1.5 bg-gray-400 rounded-full flex-shrink-0"></span>
                Available across time zones
              </li>
              <li className="flex items-start">
                <span className="mr-3 mt-2 w-1.5 h-1.5 bg-gray-400 rounded-full flex-shrink-0"></span>
                Clear project updates
              </li>
            </ul>
          </motion.div>
        </div>


        {/* --- MIDDLE COLUMN: Main Form --- */}
        <div className="lg:col-span-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            <h2 className="text-3xl md:text-5xl font-medium mb-4">Tell us about your project</h2>
            <p className="text-gray-500 text-base md:text-lg font-light mb-8 md:mb-12">
              Just want to say hello? Skip to the name field below.
            </p>

            {/* SPACING: Reduced mobile space-y-12 -> space-y-8 */}
            <form className="space-y-8 md:space-y-12">
              
              {/* Dropdown: Select Service */}
              <div className="relative border-b border-gray-200 pb-2 group">
                <select 
                  className="w-full appearance-none bg-transparent text-xl md:text-2xl py-2 outline-none text-[#1a1a1a] cursor-pointer"
                  defaultValue=""
                >
                  <option value="" disabled hidden>Select service</option>
                  <option value="web-design">Web Design</option>
                  <option value="development">Development</option>
                  <option value="branding">Branding</option>
                </select>
                <div className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none text-[#FF3E1A]">
                  <svg width="12" height="8" viewBox="0 0 12 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M1 1.5L6 6.5L11 1.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              </div>

              {/* Dropdown: Budget */}
              <div className="relative border-b border-gray-200 pb-2 group">
                <select 
                  className="w-full appearance-none bg-transparent text-xl md:text-2xl py-2 outline-none text-[#1a1a1a] cursor-pointer"
                  defaultValue=""
                >
                  <option value="" disabled hidden>What is your budget?</option>
                  <option value="small">&lt; $5k</option>
                  <option value="medium">$5k - $20k</option>
                  <option value="large">$20k+</option>
                </select>
                <div className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none text-[#FF3E1A]">
                  <svg width="12" height="8" viewBox="0 0 12 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M1 1.5L6 6.5L11 1.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              </div>

              {/* Input: Name */}
              <div className="border-b border-gray-200 pb-2">
                <input 
                  type="text" 
                  placeholder="Your name" 
                  className="w-full bg-transparent text-xl md:text-2xl py-2 outline-none placeholder:text-[#1a1a1a]"
                />
              </div>

              {/* Input: Email */}
              <div className="border-b border-gray-200 pb-2">
                <input 
                  type="email" 
                  placeholder="Your email" 
                  className="w-full bg-transparent text-xl md:text-2xl py-2 outline-none placeholder:text-[#1a1a1a]"
                />
              </div>

              {/* Input: Message */}
              <div className="border-b border-gray-200 pb-2">
                <textarea 
                  rows={1}
                  placeholder="Your message" 
                  className="w-full bg-transparent text-xl md:text-2xl py-2 outline-none placeholder:text-[#1a1a1a] resize-none"
                />
              </div>

              {/* Submit Button */}
              <div className="pt-4 md:pt-8">
                <button 
                  type="submit" 
                  // TEXT SIZE: Reduced mobile text-4xl -> text-3xl
                  className="text-3xl md:text-5xl text-gray-400 hover:text-[#1a1a1a] transition-colors duration-300 font-light relative group"
                >
                  submit
                  <span className="absolute left-0 bottom-0 w-full h-[1px] bg-gray-400 group-hover:bg-[#1a1a1a] transition-colors duration-300"></span>
                </button>
              </div>

            </form>
          </motion.div>
        </div>


        {/* --- RIGHT COLUMN: Helper Text --- */}
        <div className="lg:col-span-3">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <p className="text-gray-400 text-base md:text-lg font-light leading-relaxed">
              Whether you have a specific project in mind or just want to explore possibilities, we're here to help turn your vision into reality.
            </p>
          </motion.div>
        </div>

      </div>
    </section>
  );
}