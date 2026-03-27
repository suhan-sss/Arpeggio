'use client';

import { motion } from 'framer-motion';

export default function ContactTestimonialHeader() {
  return (
    // PADDING: Reduced mobile pt-32 -> pt-20, pb-16 -> pb-12
    // Desktop: md:pt-32, md:pb-16 (PRESERVED)
    <section className="w-full bg-white pt-20 md:pt-32 pb-12 md:pb-16 px-6 md:px-12 text-[#1a1a1a]">
      <div className="max-w-[95%] mx-auto">
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {/* HEADLINE: Reduced mobile text-4xl -> text-3xl */}
          <h2 className="text-3xl md:text-6xl font-bold tracking-tight mb-4">
            Inspiring client experiences
          </h2>
          
          {/* SUBTITLE: Reduced mobile text-xl -> text-lg */}
          <p className="text-lg md:text-2xl text-gray-500 font-light">
            Join us and become our next success story
          </p>
        </motion.div>

      </div>
    </section>
  );
}