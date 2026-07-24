import React from 'react';
import { motion } from "framer-motion";
const AboutinfoSection = () => {
  return (
    <section className="w-full bg-white py-12 md:py-16 lg:py-20 xl:py-[100px]">
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-[120px]">
        <div className="flex flex-col md:flex-row items-start gap-8 md:gap-12 lg:gap-16 xl:gap-[120px]">
          
          {/* Side Label */}
          <div className="flex items-center gap-2 flex-shrink-0 md:w-[120px] lg:w-[140px] xl:w-[160px]">
            <img 
              alt="Who We Are Icon" 
              loading="lazy" 
              width="18" 
              height="19" 
              className="w-4 h-4 md:w-5 md:h-5"
              src="./new 22.svg"
            />
            <span className="text-[#565656] text-sm font-normal uppercase tracking-wide ">
              Who we are
            </span>
          </div>

          {/* Main Content */}
          <div className="flex-1 md:ml-0">
            
            {/* Text Content */}
            <div className="space-y-6 md:space-y-8 mb-6 md:mb-8">
              <motion.div
  className="space-y-6 md:space-y-8 mb-6 md:mb-8"
  initial={{ opacity: 0, y: 40 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5, ease: "easeOut" }}
  viewport={{ once: true }}
>
              <div className="text-[#030303] text-xl sm:text-2xl md:text-3xl lg:text-4xl font-semibold leading-tight">
                We're a web design company{' '}
                <span className="text-[#565656]">
                  specializing in <br className="hidden sm:block" /> 
                  SaaS platforms and CRO-focused websites
                </span>{' '}
                <br className="hidden md:block" />
                <span className="text-[#565656]">that </span>
                <span className="text-[#565656] font-ivy-journal italic font-normal">
                  turn visitors into customers.
                </span>
              </div>
              
              <div className="text-[#565656] text-xl sm:text-2xl md:text-3xl lg:text-4xl font-semibold leading-tight">
                <span className="text-[#030303]">
                  Our designs blend clean{' '}
                </span>
                aesthetics with <br className="hidden sm:block" />
                data-driven strategy to deliver{' '}
                <span className="text-[#565656] font-ivy-journal italic font-normal">
                  seamless <br className="hidden md:block" />
                  user experiences and measurable <br className="hidden md:block" />
                  business growth.
                </span>
              </div>
            </motion.div>
            </div>

            {/* CTA Button */}
            <button className="flex h-12 md:h-14 items-center gap-3 rounded-xl bg-[#E7E7E7] px-5 md:px-6 transition-colors hover:bg-[#D4D4D4]">
              <span className="text-sm md:text-base font-semibold text-[#010101] ">
                Work at Optivizi
              </span>
              <img 
                alt="arrow" 
                loading="lazy" 
                width="20" 
                height="20" 
                className="w-5 h-5"
                src="./getintoucharrow.webp"
              />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutinfoSection;