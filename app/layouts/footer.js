"use client";
import React from 'react';
import Link from 'next/link';
import { motion } from "framer-motion";
const FooterSection = () => {
  const handleBookCall = () => {
    window.location.href = '/contact';
  };

  return (
    <section className="w-full py-8 sm:py-10 md:py-12 lg:py-16 xl:pt-[80px] xl:pb-[40px] bg-white">
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-8 md:px-16 lg:px-20 xl:px-[100px] flex flex-col items-center gap-3">
        
        {/* Main Card */}
    <div className="w-full group px-6 pb-12 sm:px-12 sm:pb-16 md:px-16 md:pb-20 lg:px-24 lg:pb-24 xl:px-[110px] xl:pb-[120px] flex flex-col items-center gap-8 rounded-2xl bg-[#102925]">
  
  {/* SVG Icon with hover effect - ONLY this has hover */}
  <div className="opacity-100">
    <div className="w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 lg:w-56 lg:h-56 xl:w-[244px] xl:h-[254px] flex-shrink-0">
      <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 245 255" fill="none" preserveAspectRatio="xMidYMid meet">
        <path d="M244.697 124.286H123.628L0 0H121.069L244.697 124.286ZM121.069 130.5L244.697 254.786H123.628L0 130.5H121.069Z" fill="url(#defaultGradient)" />
        
        <defs>
          {/* Default Gradient */}
          <linearGradient id="defaultGradient" x1="122.349" y1="0" x2="122.349" y2="254.786" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#3C9B8C" stopOpacity="0.2"></stop>
            <stop offset="100%" stopColor="#03231E" stopOpacity="0.2"></stop>
          </linearGradient>
          
          {/* Hover Gradient */}
          <linearGradient id="hoverGradient" x1="122.349" y1="0" x2="122.349" y2="254.786" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#11eac9" stopOpacity="0.8"></stop>
            <stop offset="100%" stopColor="#36beaa" stopOpacity="0.6"></stop>
          </linearGradient>
        </defs>
        
        {/* Hover effect - ONLY gradient change, no glow */}
        <style>
          {`
            .group:hover path {
              fill: url(#hoverGradient);
            }
          `}
        </style>
      </svg>
    </div>
  </div>

  {/* Heading - NO hover effect */}
  <motion.div 
          className="text-center px-4"
            initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          viewport={{ once: true }}
>
    <h1 className="text-white text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-[62px] text-center font-sans font-semibold leading-[120%]">
      Ready for your <span className="text-white font-ivy-journal italic font-normal">game</span><br />
      <span className="text-white font-ivy-journal italic font-normal">changing website?</span>
    </h1>
  </motion.div>

  {/* Description - NO hover effect */}
    <motion.div 
            initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          viewport={{ once: true }}
>
    <p className="text-center px-4 text-sm sm:text-base max-w-2xl text-gray-300 font-sans font-normal leading-[140%]">
      Let's design a website that not only looks beautiful but also drives measurable growth.
    </p>
  </motion.div>

  {/* Button - NO group hover effect, only individual hover */}
      <motion.div 
            initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          viewport={{ once: true }}
>
    <button 
      className="w-[180px] sm:w-[206px] flex h-12 px-5 py-3.5 justify-between items-center rounded-xl bg-white border-none cursor-pointer no-underline hover:bg-gray-100 transition-colors focus:outline-none focus:ring-2 focus:ring-gray-300"
    >
      <span className="text-gray-900 text-center font-sans text-sm font-bold leading-[140%]">
        Book a call
      </span>
      <img 
        alt="Arrow" 
        loading="lazy" 
        width="20" 
        height="20" 
        className="object-contain" 
        src="./getintoucharrow.webp"
     
      />
    </button>
  </motion.div>
</div>


        {/* Links & Social Media */}
        <div className="w-full flex flex-col sm:flex-row gap-4 sm:gap-0 p-4 sm:p-5 justify-between items-center rounded-xl bg-gray-100">
          
          {/* Navigation Links - Corrected for Next.js 13+ */}
          <nav className="flex flex-wrap justify-center sm:justify-start gap-4 sm:gap-6 md:gap-8 items-center">
            {[
              { href: "/", label: "Services" },
              { href: "/", label: "Case studies" },
              { href: "/", label: "Pricing" },
              { href: "/", label: "Blog" }
            ].map((link) => (
              <Link 
                key={link.label} 
                href={link.href}
                className="text-xs sm:text-sm text-gray-600 font-sans font-medium leading-[140%] no-underline hover:text-gray-900 transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Social Media Icons */}
          <div className="flex items-center ">
            {[

              {
"name": "Behance",
"icon": "b.svg",
"src": "./b.svg"
},
{
"name": "Dribbble",
"icon": "dribble (1).svg",
"src": "./dribble (1).svg"
},
{
"name": "Instagram",
"icon": "instagram 2.svg",
"src": "./instagram 2.svg"
},
{
"name": "X",
"icon": "twitter.svg",
"src": "./twitter.svg"
},
{
"name": "YouTube",
"icon": "youtube.svg",
"src": "./youtube.svg"
}
            ].map((social) => (
              <a
                key={social.name}
                target="_blank"
                rel="noopener noreferrer"
                className="w-7 h-7 sm:w-8 sm:h-8 md:w-9 md:h-9 flex-shrink-0 flex items-center justify-center hover:opacity-80 transition-opacity"
                aria-label={social.name}
                href={social.src}
              >
                <div className="w-full h-full bg-[#102925] rounded-full flex items-center justify-center">
                  <img 
                    alt={social.name} 
                    loading="lazy" 
                    width="17" 
                    height="17" 
                    className="object-contain"
                    src={`/${social.icon}`}
                  />
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Footer */}
        <footer className="w-full mt-2">
          <p className="text-center text-xs sm:text-sm text-gray-600 font-sans font-medium leading-[140%]">
            © 2025 Optivizi. All rights reserved.
          </p>
        </footer>
      </div>
    </section>
  );
};

export default FooterSection;