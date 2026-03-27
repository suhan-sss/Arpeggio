"use client";

import React from "react";
import Image from "next/image";

// --- DATA ---
const newsItems = [
  {
    id: 1,
    title: "The Evolution of Micro-Interactions",
    subtitle: "Small animations, big impact: how subtle movements shape user experience",
    date: "Wednesday, February 26, 2025",
    author: "Flavio Montanari",
    image: "/29.jpg", 
    description: "Digital experiences are becoming increasingly nuanced, with micro-interactions playing a crucial role in how users engage with interfaces. These tiny, purposeful animations do more than just delight—they provide essential feedback, guide user behavior, and create memorable experiences that keep users coming back."
  },
  {
    id: 2,
    title: "Digital Ecology in Practice",
    subtitle: "How eco-conscious design choices impact our digital carbon footprint",
    date: "Wednesday, January 1, 2025",
    author: "Clara Söderberg",
    image: "/30.jpg", 
    description: "As the digital landscape grows, so does its environmental impact. Sustainable design isn't just about green aesthetics—it's about making conscious decisions that reduce digital carbon footprints while maintaining exceptional user experiences. This shift towards eco-friendly design is becoming a crucial consideration for responsible digital creation."
  },
  {
    id: 3,
    title: "Typography Trends",
    subtitle: "How modern typography is changing the way we communicate online",
    date: "Tuesday, January 14, 2025",
    author: "Tomasso Fiorelli",
    image: "/31.jpg", 
    description: "Typography has evolved from a mere vehicle for text to a powerful tool for brand expression and user experience. In 2025, the role of typography in digital design goes beyond readability—it's about creating emotional connections and enhancing digital interactions through thoughtful type choices."
  },
  {
    id: 4,
    title: "AI-Driven Design",
    subtitle: "How artificial intelligence is transforming the creative process",
    date: "Tuesday, February 4, 2025",
    author: "Vito Lorenzo",
    image: "/32.jpg", 
    description: "The intersection of AI and design has moved far beyond basic automation. Today's AI tools aren't just assisting designers—they're becoming active collaborators in the creative process. This evolution is reshaping how we approach design challenges and opening new possibilities for innovation and efficiency."
  }
];

export default function NewsroomGrid() {
  return (
    <section className="w-full bg-white relative z-50">
      {/* FIX 1: Reduced padding/gap on mobile (p-4 gap-6) vs desktop (p-10 gap-10) */}
      <div className="grid grid-cols-1 md:grid-cols-2 w-full gap-6 md:gap-10 p-4 md:p-10">
        {newsItems.map((item) => (
          <NewsCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}

// --- INDIVIDUAL CARD COMPONENT ---
function NewsCard({ item }: { item: any }) {
  return (
    <div className="group relative w-full h-[500px] md:h-[600px] overflow-hidden  md:cursor-none bg-black rounded-sm">
      
      {/* 1. BACKGROUND IMAGE */}
      <div className="absolute inset-0 z-0 transition-all duration-700 ease-out md:group-hover:scale-105 md:group-hover:blur-sm opacity-60 md:opacity-80 md:group-hover:opacity-60">
        <Image 
          src={item.image} 
          alt={item.title} 
          fill 
          className="object-cover" 
        />
      </div>

      {/* 2. DARK OVERLAY */}
      {/* FIX 2: Visible on mobile (opacity-60), hidden on desktop until hover (md:opacity-0) */}
      <div className="absolute inset-0 z-10 bg-black/60 opacity-60 md:opacity-0 transition-opacity duration-500 md:group-hover:opacity-100" />

      {/* 3. CONTENT CONTAINER */}
      <div className="absolute inset-0 z-20 p-6 md:p-12 flex flex-col justify-center">
        
        {/* --- TOP META HEADER --- */}
        {/* FIX 3: Visible on mobile (opacity-100), hidden on desktop until hover */}
        <div className="absolute top-6 left-6 right-6 md:top-12 md:left-12 md:right-12 opacity-100 md:opacity-0 md:-translate-y-4 transition-all duration-500 delay-100 ease-out md:group-hover:opacity-100 md:group-hover:translate-y-0">
          <div className="flex justify-between items-end text-xs md:text-base text-gray-200 mb-4 font-medium">
            <span>{item.date}</span>
            <span className="hidden sm:inline">Written by &nbsp;<span className="text-white">{item.author}</span></span>
          </div>
          <div className="w-full h-[1px] bg-white/30" />
        </div>

        {/* --- MAIN TITLE --- */}
        {/* FIX 4: Translates up on desktop hover, stays static on mobile */}
        <div className="transition-transform duration-500 ease-out md:group-hover:-translate-y-12">
          <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight mb-3 leading-[1.1]">
            {item.title}
          </h2>
          <p className="text-base md:text-xl text-gray-300 font-light leading-snug max-w-xl">
            {item.subtitle}
          </p>
        </div>

        {/* --- BOTTOM DESCRIPTION --- */}
        {/* FIX 5: Visible on mobile (opacity-100), hidden on desktop until hover */}
        <div className="absolute bottom-6 left-6 right-6 md:bottom-12 md:left-12 md:right-12 opacity-100 md:opacity-0 md:translate-y-8 transition-all duration-500 delay-100 ease-out md:group-hover:opacity-100 md:group-hover:translate-y-0">
          {/* Hidden on very small screens to save space, visible on desktop hover */}
          <p className="hidden sm:block text-sm md:text-base text-gray-200 leading-relaxed font-light line-clamp-3 md:line-clamp-none">
            {item.description}
          </p>
        </div>

      </div>
    </div>
  );
}