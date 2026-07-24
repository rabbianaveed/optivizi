
"use client";

import { useState, useEffect, useRef } from "react";
import { Image } from "@heroui/react";
import { motion } from "framer-motion";
export default function FAQSection() {
  const [activeIndex, setActiveIndex] = useState(null);
  const [isInView, setIsInView] = useState(false);
  const sectionRef = useRef(null);
    const hasAnimatedRef = useRef(false);
  const animationTimeoutsRef = useRef([]);
  const faqItems = [
    {
      id: 1,
      number: "01",
      title: "Strategy Session",
      content: "We begin with a deep dive into your business goals, target audience, and competitive landscape to craft a winning digital strategy.",
    },
    {
      id: 2,
      number: "02",
      title: "Insight & Research",
      content: "Comprehensive market research and user analysis to understand behaviors, preferences, and opportunities for growth.",
    },
    {
      id: 3,
      number: "03",
      title: "Creative Design",
      content: "Our designers create visually stunning, user-centric interfaces that align with your brand and drive engagement.",
    },
    {
      id: 4,
      number: "04",
      title: "Seamless Development",
      content: "Our developers bring designs to life with clean, optimized code — ensuring speed, responsiveness, and reliability across all devices.",
    },
    {
      id: 5,
      number: "05",
      title: "Launch & Handover",
      content: "We deploy your website with precision and provide comprehensive training for smooth ongoing management.",
    }
  ];

  const startAnimationSequence = () => {
    // Clear any existing timeouts
    animationTimeoutsRef.current.forEach(timeout => clearTimeout(timeout));
    animationTimeoutsRef.current = [];
    
    // Reset and start animation sequence
    setActiveIndex(null);
    
    // Sequential opening of items with delays
    faqItems.forEach((_, index) => {
      const timeout = setTimeout(() => {
        setActiveIndex(index);
        
        // If this is the last item, restart the sequence after a delay
        if (index === faqItems.length - 1) {
          const restartTimeout = setTimeout(() => {
            startAnimationSequence(); // Restart from beginning
          }, 3000); // Wait 3 seconds after last item completes
          animationTimeoutsRef.current.push(restartTimeout);
        }
      }, index * 3500); // 2 seconds delay between each item
      
      animationTimeoutsRef.current.push(timeout);
    });
  };

  const stopAnimationSequence = () => {
    // Clear all timeouts when section goes out of view
    animationTimeoutsRef.current.forEach(timeout => clearTimeout(timeout));
    animationTimeoutsRef.current = [];
    setActiveIndex(null);
  };

  // Intersection Observer to trigger sequential opening EVERY TIME section comes into view
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          startAnimationSequence();
        } else {
          setIsInView(false);
          stopAnimationSequence();
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      observer.disconnect();
      stopAnimationSequence();
    };
  }, []);

  const toggleItem = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section 
      ref={sectionRef}
      id="faq"
      className="w-full py-12 sm:py-16 md:py-20 lg:py-24 xl:py-[100px] rounded-t-[20px] bg-[#102925]"
    >
      <div className="w-full px-4 sm:px-6 md:px-8 lg:px-12 xl:px-20 2xl:px-[100px] flex flex-col gap-8 sm:gap-12 md:gap-16 lg:gap-20 xl:gap-[80px] max-w-[1200px] mx-auto">
        
        {/* Heading - No animation */}

            <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: "easeOut", delay:0.4 }}
          viewport={{ once: true }}
          className="w-full text-center"
        >
          <h1 className="text-white text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-[62px] font-semibold leading-[120%] font-['Inter_Tight']">
            Crystal clear approach<br />
            that <span className="text-white font-ivy-journal italic font-normal font-['Ivy_Journal']">drive results</span>
          </h1>
        </motion.div>

        {/* Content */}
        <div className="w-full flex flex-col lg:flex-row items-center gap-8 sm:gap-12 md:gap-16 lg:gap-20 xl:gap-[80px]">
          
          {/* Image - No animation */}
  
              <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            viewport={{ once: true }}
            className="w-full lg:flex-1 md:w-full"
          >
            <Image
              alt="Process illustration"
                 className="w-full h-auto max-w-full object-contain    "
              src="./newwww.svg"
            />
            </motion.div>


          {/* Custom Accordion */}

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            viewport={{ once: true }}
            className="w-full lg:flex-1 space-y-4"
          >
  {faqItems.map((item, index) => (
    <div key={item.id} className="relative">
      
      {/* Item Wrapper */}
      <div className="relative pb-8 ">

        {/* Progress Bar Background */}
        <div className="absolute left-0 bottom-0 h-[2px] w-full bg-[#307C70]" />

        {/* Active Progress Bar */}
        {activeIndex === index && (
          <div className="absolute left-0 bottom-0 h-[2px] bg-[#50CEBB] w-0 animate-progress" />
        )}

        {/* Row: Number + Heading + Toggle */}
        <div className="flex items-center gap-4">

          {/* Number */}
          <span className="  text-white text-sm sm:text-base md:text-lg italic font-normal font-['Ivy_Journal'] w-6 text-center">
            {item.number}
          </span>

          {/* Heading */}
          <h3 className="text-white font-medium text-base sm:text-lg md:text-xl leading-[120%] flex-1">
            {item.title}
          </h3>

          {/* Toggle Button */}
          <button 
            onClick={() => toggleItem(index)}
            className="flex-shrink-0 cursor-pointer w-10 h-10 sm:w-10 sm:h-10 md:w-[42px] md:h-[42px]"
          >
            {activeIndex === index ? (
              /* Minus (-) */

                <div className="w-full h-full bg-[#50CEBB] rounded-2xl flex items-center justify-center shadow-md">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 42 42" fill="none" className="w-[90%] h-[90%]">
        <path d="M12 21H30" stroke="white" strokeWidth="3" strokeLinecap="round" />
      </svg>
    </div>
  ) : (
    /* Plus Icon (CLOSED) */
    <div className="w-full h-full bg-white rounded-2xl flex items-center justify-center shadow-md">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 42 42" fill="none" className="w-[90%] h-[90%]">
        <path d="M21 12V30M12 21H30" stroke="#50CEBB" strokeWidth="3" strokeLinecap="round" />
      </svg>
    </div>
  )}
          </button>

        </div>

        {/* Description (Accordion Content) */}
        {activeIndex === index && (
          <div className="mt-3 sm:mt-4 ml-10 sm:ml-12 md:ml-14">
            <p className="text-gray-300 text-xs sm:text-sm md:text-base leading-[140%] font-['Inter_Tight']">
              {item.content}
            </p>
          </div>
        )}

      </div>

    </div>

  ))}
    </motion.div>


        </div>
      </div>

      <style jsx>{`
        @keyframes progress {
          from {
            width: 0%;
          }
          to {
            width: 100%;
          }
        }
        .animate-progress {
          animation: progress 3s ease-out forwards;
        }
      `}</style>
    </section>
  );
}
