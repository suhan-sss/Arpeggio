"use client";
import Link from "next/link";
import React, { useState, useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
// THE FIX: Import usePathname to track the active URL
import { usePathname } from "next/navigation"; 

export default function Footer() {
  const [footerHeight, setFooterHeight] = useState(0);
  const footerRef = useRef<HTMLDivElement>(null);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Measure footer height to reserve the correct scroll space
  useEffect(() => {
    if (footerRef.current) {
      setFooterHeight(footerRef.current.offsetHeight);
    }
    
    // Optional: Update on resize
    const handleResize = () => {
      if (footerRef.current) setFooterHeight(footerRef.current.offsetHeight);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);
  

  // --- 2. Define your Navigation Links here ---
  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Work", href: "/work" },
    { name: "About", href: "/about" },
    { name: "Membership", href: "/membership" },
    { name: "Journal", href: "/journal" },
    { name: "Contact", href: "/contact" },
  ];

  const legalLinks = [
    { name: "Privacy Policy", href: "/privacy" },
    { name: "Terms of Service", href: "/terms" },
    { name: "Disclaimer", href: "/disclaimer" },
    { name: "404", href: "/404" },
    { name: "More Templates", href: "/templates" },
  ];

  return (
    // 1. SPACER DIV: Reserves the scroll height in the document flow
    <div 
      className="relative bottom-0 w-full bg-white z-60" 
      style={{ height: footerHeight }} // Pushes content up so you can scroll to the bottom
    >
      
      {/* 2. FIXED CONTAINER: Sits at the bottom of the viewport, behind content */}
      <div 
        ref={footerRef}
        className="relative bottom-0 w-full bg-white z-60 border-t border-gray-200"
      >
        
        {/* ================= SECTION 1: HEADER ================= */}
        <div className="w-full px-5 md:px-10 py-16 border-b border-gray-200">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-10">
            {/* LEFT: Logo */}
            <div className="flex-1">
              <h1 className="text-[13vw] leading-[0.8] font-bold tracking-tighter text-[#FF3E1A] select-none">
                Arpeggio<span className="text-2xl align-top md:text-4xl">®</span>
              </h1>
            </div>

            {/* RIGHT: Info Block */}
            <div className="w-full lg:w-auto flex flex-col items-start lg:items-end text-left lg:text-right gap-6">
              <p className="text-2xl md:text-3xl font-light text-[#1a1a1a] max-w-md leading-tight">
                <span className="text-[#FF3E1A] font-bold text-4xl mr-2">°</span>
                We are currently based in Milano and work remotely.
              </p>
              <MilanoClock />
              <p className="text-4xl md:text-6xl font-serif italic text-gray-400 mt-2">
                The Creative <br/> Agency—
              </p>
            </div>
          </div>
        </div>

        {/* ================= SECTION 2: LINKS GRID ================= */}
        <div className="w-full grid grid-cols-1 md:grid-cols-4 border-b border-gray-200">
  
          {/* ================= MERGED COL 1 & 2: NAV & LEGAL ================= */}
          <div className="col-span-1 md:col-span-2 flex flex-col md:flex-row border-b md:border-b-0 md:border-r border-gray-200">
            
            {/* Inner Left: Main Navigation */}
            <div className="flex-1 p-8 md:p-10 border-b md:border-b-0 border-gray-200 flex flex-col gap-3">
              {navLinks.map((item) => (
                <NavLink key={item.name} text={item.name} href={item.href} />
              ))}
            </div>

            {/* Inner Right: Legal Links */}
            <div className="flex-1 p-8 md:p-10 flex flex-col gap-3">
              {legalLinks.map((item) => (
                <NavLink key={item.name} text={item.name} href={item.href} />
              ))}
            </div>

          </div>


          {/* ================= COL 3: NEWSLETTER ================= */}
          <div className="col-span-1 p-8 md:p-10 bg-[#F6F6F6] border-b md:border-b-0 md:border-r border-gray-200 flex flex-col justify-between">
            <div>
              <h3 className="text-4xl md:text-5xl font-medium text-[#1a1a1a] mb-6 tracking-tight">
                Stay in the Loop
              </h3>
              <p className="text-gray-400 mb-8 font-bold text-m max-w-xs">
                Stay informed about our latest news,<br/> updates by subscribing to our<br/> newsletter.
              </p>
              <p className="text-gray-400 mb-8 font-light text-sm leading-relaxed max-w-xs">
                We respect your inbox. No spam, just valuable updates.
              </p>
            </div>

            {/* Newsletter Input */}
            <div className="relative group border-b border-gray-300 pb-2 flex justify-between items-end h-16  md:cursor-none">
              <input 
                type="email" 
                className="w-full bg-transparent outline-none text-xl text-[#1a1a1a] h-full z-10  md:cursor-none" 
              />
              
              <span className="absolute left-0 bottom-4 text-xl text-gray-400 transition-all duration-300 pointer-events-none group-hover:text-sm group-hover:-translate-y-7 ">
                Your email
              </span>

              <div className="relative z-10 flex items-center transform transition-transform duration-300 group-hover:scale-125 mb-2">
                  <div className="flex flex-col">
                    <div className="w-1 h-1 bg-[#FF3E1A]" /><div className="w-1 h-1 bg-[#F6F6F6]" /><div className="w-1 h-1 bg-[#F6F6F6]" /><div className="w-1 h-1 bg-[#F6F6F6]" /><div className="w-1 h-1 bg-[#FF3E1A]" />
                  </div>
                  <div className="flex flex-col">
                    <div className="w-1 h-1 bg-[#FF3E1A]" /><div className="w-1 h-1 bg-[#F6F6F6]" /><div className="w-1 h-1 bg-[#FF3E1A]" />
                  </div>
                  <div className="flex flex-col">
                    <div className="w-1 h-1 bg-[#FF3E1A]" />
                  </div>
              </div>

              
            </div>
          </div>


          {/* ================= COL 4: SOCIAL LINKS ================= */}
          <div className="col-span-1 flex flex-col data-cursor-black">
            <SocialLink text="Whatsapp" href='https://wa.me/1234567890' />
            <SocialLink text="X (Twitter)" href='https://twitter.com/yourhandle' />
            <SocialLink text="Linkedin" href= 'https://linkedin.com/in/yourprofile'/>
            <SocialLink text="Instagram" href='https://instagram.com/yourhandle' />
            <SocialLink text="Email" href='mailto:hello@arpeggio.com' />
          </div>

        </div>

        {/* ================= SECTION 3: BOTTOM INFO ================= */}
        <div className="w-full grid grid-cols-1 md:grid-cols-4">
          
          {/* MERGED COL 1 & 2: ADDRESS & DESCRIPTION */}
          <div className="col-span-1 md:col-span-2 flex flex-col md:flex-row border-b md:border-b-0 md:border-r border-gray-200">
              
              {/* Inner Left: Address */}
              <div className="flex-1 p-8 md:p-6 flex flex-col justify-start h-64 border-b md:border-b-0 border-gray-200">
                <p className="text-xs text-gray-400 tracking-widest mb-6">Offline</p>
                <p className="text-gray-500 text-m leading-relaxed mb-6">
                  <span className="text-[#FF3E1A]"> Arpeggio SRL </span>Via Monte <br/> Napoleone 3 20121 Milano
                </p>
                <h2 className="text-3xl font-bold text-[#1a1a1a] tracking-tight">(08) 560 8890</h2>
              </div>

              {/* Inner Right: Description */}
              <div className="flex-1 p-8 md:p-10 flex flex-col justify-center h-64">
                <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
                  Arpeggio SRL is a company registered in Italy. Design and development services are provided by Arpeggio SRL.
                </p>
              </div>
          </div>


          {/* COL 3: COPYRIGHT */}
          <div className="col-span-1 p-8 md:p-10 border-b md:border-b-0 md:border-r border-gray-200 flex flex-col justify-center h-64">
              <p className="text-gray-400 text-sm">© 2026 Arpeggio — All rights reserved.</p>
              <p className="text-[#1a1a1a] font-bold text-sm mt-2 flex items-center gap-2">
                <span className="w-6 h-4 bg-black text-white rounded-full flex items-center justify-center text-[12px]">●</span> designed by tamas
              </p>
          </div>


          {/* COL 4: SCROLL TO TOP */}
          <div className="relative h-64 md:h-auto border-gray-200 bg-white group hover:bg-[#FF3E1A] transition-colors duration-500  md:cursor-none">
              <button 
                data-cursor="black" 
                onClick={scrollToTop} 
                className="absolute inset-0 w-full h-full p-8 flex flex-col justify-end items-end  md:cursor-none"
              >
                <div className="absolute inset-0 flex items-center justify-center transition-opacity duration-500">
                  
                  {/* ARROW CONTAINER */}
                  <div className="flex flex-col items-center transform transition-transform duration-500 group-hover:scale-125">
                      {/* ROW 1: Tip */}
                      <div className="w-2 h-2 bg-[#FF3E1A] group-hover:bg-white transition-colors duration-500" />

                      {/* ROW 2: Middle */}
                      <div className="flex">
                        <div className="w-2 h-2 bg-[#FF3E1A] group-hover:bg-white transition-colors duration-500" />
                        <div className="w-2 h-2 bg-white group-hover:bg-[#FF3E1A] transition-colors duration-500" />
                        <div className="w-2 h-2 bg-[#FF3E1A] group-hover:bg-white transition-colors duration-500" />
                      </div>

                      {/* ROW 3: Bottom */}
                      <div className="flex">
                        <div className="w-2 h-2 bg-[#FF3E1A] group-hover:bg-white transition-colors duration-500" />
                        <div className="w-2 h-2 bg-white group-hover:bg-[#FF3E1A] transition-colors duration-500" />
                        <div className="w-2 h-2 bg-white group-hover:bg-[#FF3E1A] transition-colors duration-500" />
                        <div className="w-2 h-2 bg-white group-hover:bg-[#FF3E1A] transition-colors duration-500" />
                        <div className="w-2 h-2 bg-[#FF3E1A] group-hover:bg-white transition-colors duration-500" />
                      </div>
                  </div>
                </div>
              </button>
          </div>

        </div>

      </div>
    </div>
  );
}

// --- SUB-COMPONENTS ---
const NavLink = ({ text, href }: { text: string, href: string }) => {
  const pathname = usePathname(); // THE FIX: Gets the current URL

  // THE FIX: The custom click handler!
  const handleClick = (e: React.MouseEvent) => {
    // If the link matches our current page...
    if (pathname === href) {
      e.preventDefault(); // Stop Next.js from ignoring the click
      window.scrollTo({ top: 0, behavior: 'smooth' }); // Smoothly scroll to the top!
    }
  };

  return (
    <Link 
      href={href} 
      onClick={handleClick} // Attach the new click logic here
      className="group relative w-fit block md:cursor-none"
    >
      <span className="text-xl md:text-2xl font-medium text-[#1a1a1a] transition-colors duration-300 group-hover:text-[#FF3E1A]">
        {text}
      </span>
      <span className="absolute bottom-0 left-0 h-[2px] bg-[#FF3E1A] w-0 transition-all duration-300 ease-out group-hover:w-full" />
    </Link>
  );
};


// Helper Component: The Pixel Art Arrow (Right Pointing >)
const PixelArrow = ({ colorClass }: { colorClass: string }) => (
  <div className="flex items-center">
    {/* Column 1 (Left Base) */}
    <div className="flex flex-col">
      <div className={`w-1 h-1 ${colorClass}`} />
      <div className="w-1 h-1 bg-transparent" />
      <div className="w-1 h-1 bg-transparent" />
      <div className="w-1 h-1 bg-transparent" />
      <div className={`w-1 h-1 ${colorClass}`} />
    </div>

    {/* Column 2 (Middle) */}
    <div className="flex flex-col">
      <div className="w-1 h-1 bg-transparent" />
      <div className={`w-1 h-1 ${colorClass}`} />
      <div className="w-1 h-1 bg-transparent" />
      <div className={`w-1 h-1 ${colorClass}`} />
      <div className="w-1 h-1 bg-transparent" />
    </div>

    {/* Column 3 (Right Tip) */}
    <div className="flex flex-col">
      <div className="w-1 h-1 bg-transparent" />
      <div className="w-1 h-1 bg-transparent" />
      <div className={`w-1 h-1 ${colorClass}`} />
      <div className="w-1 h-1 bg-transparent" />
      <div className="w-1 h-1 bg-transparent" />
    </div>
  </div>
);

// Main SocialLink Component
const SocialLink = ({ text, href }: { text: string, href: string }) => (
  <a 
    href={href} 
    target="_blank" 
    rel="noopener noreferrer" 
    className="
      group relative w-full flex-1 flex justify-between items-center 
      py-8 px-8 md:px-10
      border-b border-gray-200 last:border-b-0 
      transition-colors duration-500 hover:bg-[#FF3E1A] 
       md:cursor-none overflow-hidden
    "
  >
    {/* Text Label */}
    <span className="text-2xl font-medium text-[#1a1a1a] transition-colors duration-500 group-hover:text-white z-10">
      {text}
    </span>

    {/* SLIDING ARROW CONTAINER */}
    <div className="relative w-6 h-6 overflow-hidden z-10">
      
      {/* 1. RED ARROW */}
      <div className="absolute inset-0 flex items-center justify-center transition-transform duration-500 ease-out group-hover:translate-x-[150%]">
        <PixelArrow colorClass="bg-[#FF3E1A]" />
      </div>

      {/* 2. WHITE ARROW */}
      <div className="absolute inset-0 flex items-center justify-center transition-transform duration-500 ease-out -translate-x-[150%] group-hover:translate-x-0">
        <PixelArrow colorClass="bg-white" />
      </div>

    </div>
  </a>
);

const MilanoClock = () => {
  const [time, setTime] = useState("");
  useEffect(() => {
    const updateTime = () => setTime(new Date().toLocaleTimeString('en-GB', { timeZone: 'Europe/Rome', hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    updateTime();
    const i = setInterval(updateTime, 1000);
    return () => clearInterval(i);
  }, []);
  return (
    <div className="flex flex-col items-start lg:items-end">
      <div className="text-6xl md:text-7xl font-bold text-[#1a1a1a] tracking-tight font-sans tabular-nums">{time}</div>
      <span className="text-gray-400 text-sm mt-2">🌐 Timezone (GMT+1)</span>
    </div>
  );
};