'use client';

import { motion } from 'framer-motion';

export default function ContactOptions() {
  const options = [
    {
      id: 1,
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-[#FF3E1A]">
          <path d="M13 2L3 14H12L11 22L21 10H12L13 2Z" />
        </svg>
      ),
      title: "Quick Start",
      description: "Book a 15-minute call to discuss your project",
      linkText: "schedule now",
      linkUrl: "#"
    },
    {
      id: 2,
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-[#FF3E1A]">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
      ),
      title: "Chat with Us",
      description: "Get immediate answers on WhatsApp",
      linkText: "start chat",
      linkUrl: "#"
    },
    {
      id: 3,
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-[#FF3E1A]">
          <line x1="22" y1="2" x2="11" y2="13" />
          <polygon points="22 2 15 22 11 13 2 9 22 2" />
        </svg>
      ),
      title: "Shoot us an Email",
      description: "Skip the form and drop a quick email.",
      linkText: "send email",
      linkUrl: "mailto:hello@example.com"
    },
    {
      id: 4,
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-[#FF3E1A]">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
      ),
      title: "Visit our Office",
      description: "Via Monte Napoleone 3, 20121 Milano",
      linkText: "(08)5608890",
      linkUrl: "tel:085608890"
    }
  ];

  return (
    // PADDING: Reduced mobile py-24 -> py-16
    <section className="w-full bg-[#FAFAFA] py-16 md:py-24 px-6 md:px-12 text-[#1a1a1a]">
      <div className="max-w-[95%] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 text-center">
        
        {options.map((opt, index) => (
          <motion.div
            key={opt.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: index * 0.1 }}
            className="flex flex-col items-center"
          >
            {/* Icon */}
            <div className="mb-6 scale-125">
              {opt.icon}
            </div>

            {/* Title */}
            {/* TEXT SIZE: Reduced mobile text-3xl -> text-2xl */}
            <h3 className="text-2xl md:text-3xl font-medium mb-3">
              {opt.title}
            </h3>

            {/* Description */}
            {/* WIDTH: Increased mobile max-w-[250px] so text doesn't look squashed */}
            <p className="text-gray-400 font-light text-lg mb-8 max-w-[250px] md:max-w-[200px] mx-auto leading-snug">
              {opt.description}
            </p>

            {/* Link / Action */}
            <a 
              href={opt.linkUrl} 
              className="text-xl md:text-2xl text-[#1a1a1a] hover:opacity-70 transition-opacity relative group"
            >
              {opt.linkText}
              </a>
          </motion.div>
        ))}

      </div>
    </section>
  );
}