'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

import AboutHeader from '@/components/work/AboutHeader'; 
import Footer from '@/components/main/29_Footer';

// Dummy Data
const templates = [
  {
    id: 1,
    title: "Mono Portfolio",
    category: "Personal / Portfolio",
    price: "$49",
    image: "https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=2000&auto=format&fit=crop",
    link: "#"
  },
  {
    id: 2,
    title: "Agency Dark",
    category: "Agency / Corporate",
    price: "$69",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2000&auto=format&fit=crop",
    link: "#"
  },
  {
    id: 3,
    title: "E-Commerce Minimal",
    category: "Shop / Retail",
    price: "$59",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2000&auto=format&fit=crop",
    link: "#"
  },
  {
    id: 4,
    title: "Blog & News",
    category: "Editorial",
    price: "$39",
    // Fixed Typo: /tamplates/ -> /templates/
    image: "/templates/111.jpg", 
    link: "#"
  }
];

export default function MoreTemplates() {
  return (
    <main className="w-full bg-white text-[#1a1a1a] selection:bg-[#FF3E1A] selection:text-white">
      
      {/* 1. Navigation */}
      <AboutHeader />

      {/* 2. Hero Section */}
      {/* PADDING: Reduced mobile pt-40 -> pt-32 for better fit */}
      <section className="pt-32 md:pt-48 pb-16 md:pb-20 px-6 md:px-12">
        <div className="max-w-[95%] mx-auto">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-6xl md:text-9xl font-bold tracking-tighter mb-8"
          >
            Premium <br /> Templates
          </motion.h1>
          
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end border-b border-gray-200 pb-12">
            <p className="text-xl md:text-2xl text-gray-500 max-w-xl font-light leading-relaxed">
              Kickstart your next project with our handcrafted Next.js and Framer templates. Designed for speed, aesthetics, and conversion.
            </p>
            <div className="mt-8 md:mt-0">
               <span className="text-sm font-bold uppercase tracking-widest text-[#FF3E1A]">
                 {templates.length} Available
               </span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Templates Grid */}
      <section className="pb-32 px-6 md:px-12">
        <div className="max-w-[95%] mx-auto grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16 md:gap-y-24">
          
          {templates.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="group cursor-pointer block"
            >
              <Link href={item.link}>
                {/* Image Container */}
                <div className="relative w-full aspect-[4/3] bg-gray-100 overflow-hidden mb-6 md:mb-8 rounded-sm">
                  <Image 
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  
                  {/* Overlay on Hover */}
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  {/* Floating Button 
                      MOBILE: Visible by default (opacity-100)
                      DESKTOP: Hidden initially (md:opacity-0), reveals on hover
                  */}
                  <div className="absolute top-6 right-6 w-12 h-12 bg-white rounded-full flex items-center justify-center transition-all duration-300
                                  opacity-100 translate-y-0
                                  md:opacity-0 md:-translate-y-2 md:group-hover:opacity-100 md:group-hover:translate-y-0">
                    <ArrowUpRight size={20} className="text-black" />
                  </div>
                </div>

                {/* Text Info */}
                <div className="flex justify-between items-start border-b border-gray-200 pb-6 group-hover:border-[#FF3E1A] transition-colors duration-300">
                  <div>
                    <h3 className="text-2xl md:text-3xl font-bold mb-2 group-hover:text-[#FF3E1A] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-gray-400 text-base md:text-lg font-light">
                      {item.category}
                    </p>
                  </div>
                  <span className="text-lg md:text-xl font-medium">
                    {item.price}
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}

        </div>
      </section>

      {/* 4. Footer */}
      <Footer />
      
    </main>
  );
}