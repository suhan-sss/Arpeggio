'use client';

import Image from 'next/image';

// --- INTERNAL COMPONENT: Single Project Item ---
function ProjectItem({
  title,
  category,
  description,
  date,
  image,
  className = "h-[70vh]"
}: {
  title: string;
  category: string;
  description: string;
  date: string;
  image: string;
  className?: string;
}) {
  return (
    <div 
      className={`relative w-full group overflow-hidden bg-gray-900 ${className}`}
      data-cursor="hover"
    >
      {/* 1. Background Image */}
      <Image
        src='/work/1.jpg'// <--- FIXED: Now uses the dynamic prop
        alt={title}
        fill
        className="object-cover opacity-90 transition-transform duration-700 group-hover:scale-105"
      />

      {/* 2. Default Overlay (Desktop: Visible initially / Mobile: Hidden) */}
      <div className="absolute inset-0 p-8 md:p-12 flex flex-col justify-end transition-opacity duration-500 
                      hidden md:flex md:group-hover:opacity-0">
        <div className="w-full border-t border-white/30 pt-6 flex justify-between items-end text-white">
          <div>
            <p className="text-sm uppercase tracking-wider mb-2 opacity-80">{category}</p>
            <h3 className="text-3xl md:text-5xl font-bold leading-none">{title}</h3>
          </div>
          <span className="text-sm font-mono opacity-80 mb-1">{date}</span>
        </div>
      </div>

      {/* 3. Hover/Mobile Overlay (Desktop: Fade In / Mobile: Always Visible) */}
      <div className="absolute inset-0 bg-black/40 md:bg-black/60 p-6 md:p-12 flex flex-col justify-end transition-opacity duration-500 
                      opacity-100 md:opacity-0 md:group-hover:opacity-100">
        
        {/* Description */}
        <div className="max-w-2xl mb-8 md:mb-12">
          <p className="text-lg md:text-3xl font-light leading-snug text-white drop-shadow-md">
            {description}
          </p>
        </div>

        {/* Bottom Bar */}
        <div className="w-full border-t border-white/60 pt-4 md:pt-6 flex justify-between items-end text-white">
          <div>
            <p className="text-xs md:text-sm uppercase tracking-wider mb-2 text-[#FF3E1A]">{category}</p>
            <h3 className="text-2xl md:text-5xl font-bold leading-none">{title}</h3>
          </div>
          <span className="text-xs md:text-sm font-mono opacity-80 mb-1">{date}</span>
        </div>
      </div>
    </div>
  );
}

// --- MAIN EXPORT ---
export default function WorkShowcase() {

  const projects = [
    {
      id: "boreal",
      title: "Boreal VR Headset",
      category: "Product Design",
      description: "A revolutionary VR headset that redefines user comfort and natural interaction, setting new standards in the virtual reality landscape.",
      date: "Dec 12, 2024",
      image: "/work/1.jpg", // Ensure this path exists in public/work/
      isFullWidth: true
    },
  ];

  return (
    // PADDING: Reduced mobile top padding (pt-16 -> pt-6) since it likely follows a header
    <section className="w-full pt-6 md:pt-16 px-4 md:px-12 flex flex-col gap-6">
      
      {/* 1. First Item: Full Width */}
      <div className="w-full">
        <ProjectItem 
          {...projects[0]} 
          // HEIGHT: Reduced mobile height h-[65vh] -> h-[80vh] desktop
          className="h-[65vh] md:h-[80vh]" 
        />
      </div>

    </section>
  );
}