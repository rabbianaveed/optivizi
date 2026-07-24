import React from 'react';
import { motion } from "framer-motion";
const AboutSection = () => {
  return (
       <section className="w-full scroll-fade-in  bg-[#102925] pt-20">
    <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-[120px] py-6 sm:py-8 md:py-12 lg:py-16 xl:py-[100px] flex flex-col items-center gap-1 sm:gap-2 md:gap-3 lg:gap-4 xl:gap-5">
      
      {/* Header Section */}
      <motion.div className="flex flex-col items-center gap-2 mb-2 text-center opacity-100"
                initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          viewport={{ once: true }}
>

        <div className="flex items-center gap-2">
          <img 
            alt="About Icon" 
            loading="lazy" 
            width="18" 
            height="19" 
            className="w-auto h-auto"
            src="./new 22.svg"
          />
          <span className=" text-[#B9EBE4] text-[14px] font-normal leading-[140%] uppercase ">
            About
          </span>
        </div>
        
        <div className="w-full"
            >
          <h1 className="text-white text-center text-[32px] sm:text-[42px] md:text-[52px] lg:text-[62px] xl:text-[70px] font-semibold leading-[120%] ">
            Creating websites with real
          </h1>
          <h1 className="text-white text-center text-[32px] sm:text-[42px] md:text-[52px] lg:text-[62px] xl:text-[70px]  leading-[110%] tracking-[0.1px] font-ivy-journal italic font-normal">
            business impact.
          </h1>
        </div>
        
        <p className="text-center text-[#CFCFCF] text-[14px] sm:text-[16px] font-normal leading-[140%] max-w-4xl mx-auto px-4 ">
          To deliver the best quality possible, we push each other in every single <br className="hidden sm:inline" /> 
          project. We are fast-paced, precise and strategic. From pixel to perfect.
        </p>
  </motion.div>

      {/* Image Gallery */}
      <div className="w-full mt-6 sm:mt-8 md:mt-12 lg:mt-16">
        
        {/* Mobile View */}
        <div className="lg:hidden flex flex-col items-center gap-4 sm:gap-6 md:gap-8 opacity-100 transform-none">
          <div className="bg-white rounded-xl sm:rounded-2xl p-2 w-full max-w-[280px] sm:max-w-[340px] md:max-w-[400px] shadow-xl sm:shadow-2xl">
            <img 
              alt="Financial Infrastructure" 
              loading="lazy" 
              width="442.245" 
              height="236" 
              className="w-full h-auto"
              src="./001.svg"
            />
          </div>
          
          <div className="flex flex-col items-center gap-4 sm:gap-6 md:gap-8">
            <div className="bg-white rounded-lg sm:rounded-xl p-1.5 sm:p-2 w-full max-w-[160px] sm:max-w-[200px] md:max-w-[240px] shadow-lg sm:shadow-xl">
              <img 
                alt="SaaS Webflow Template" 
                loading="lazy" 
                width="238.796" 
                height="238" 
                className="w-full h-auto"
                src="./003.svg"
              />
            </div>
            
            <div className="bg-white rounded-lg sm:rounded-xl p-1.5 sm:p-2 w-full max-w-[180px] sm:max-w-[220px] md:max-w-[260px] shadow-lg sm:shadow-xl">
              <img 
                alt="Digital Insurance Platform" 
                loading="lazy" 
                width="270.903" 
                height="356" 
                className="w-full h-auto"
                src="./002.svg"
              />
            </div>
          </div>
        </div>

        {/* Desktop View */}
        <div className="hidden lg:flex justify-center items-center relative h-[500px] xl:h-[550px] opacity-100">
          
          {/* Left Image */}
          <div className="absolute -left-4 xl:-left-8 bottom-0 w-[220px] xl:w-[250px] hover:transform hover:-translate-y-2 transition-transform duration-300 z-10 opacity-100 transform-none">
                 <motion.div
          
              initial={{ opacity: 0,  y: 30 }}
              whileInView={{ opacity: 1,  y: 0 }}
              transition={{ duration: 0.5, ease: "easeOut", delay: 0.3 }}
              viewport={{ once: true }}
            >
            <div className="bg-white rounded-xl p-2 shadow-xl">
              <img 
                alt="SaaS Webflow Template" 
                loading="lazy" 
                width="238.796" 
                height="238" 
                className="w-full h-auto"
                src="./003.svg"
              />
            </div>
        </motion.div>
          </div>

          {/* Center Image */}
          <div className="absolute -center-4 -translate-y-3 top-0 w-[420px] xl:w-[480px] hover:transform  transition-transform duration-300 z-30 opacity-100 transform-none">
                           <motion.div
          
              initial={{ opacity: 0,  y: 30 }}
              whileInView={{ opacity: 1,  y: 0 }}
              transition={{ duration: 0.5, ease: "easeOut", delay: 0.3 }}
              viewport={{ once: true }}
            >
            <div className="bg-white rounded-2xl p-2 shadow-2xl">
              <img 
                alt="Financial Infrastructure" 
                loading="lazy" 
                width="442.245" 
                height="236" 
                className="w-full h-auto"
                src="./001.svg"
              />
            </div>
          </motion.div></div>

          {/* Right Image */}
          <div className="absolute -right-4 xl:-right-8 bottom-12 w-[250px] xl:w-[280px] hover:transform hover:-translate-y-2 transition-transform duration-300 z-20 opacity-100 transform-none">
                         <motion.div
          
              initial={{ opacity: 0,  y: 30 }}
              whileInView={{ opacity: 1,  y: 0 }}
              transition={{ duration: 0.5, ease: "easeOut", delay: 0.3 }}
              viewport={{ once: true }}
            >
            <div className="bg-white rounded-xl p-2 shadow-xl">
              <img 
                alt="Digital Insurance Platform" 
                loading="lazy" 
                width="270.903" 
                height="356" 
                className="w-full h-auto"
                src="./002.svg"
              />
            </div>
          </motion.div>
          </div>
        </div>
      </div>
    </div>
    </section>
  );
};

export default AboutSection;