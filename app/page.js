/*
"use client";

import { Card, CardBody } from "@heroui/react";
import ValueCard from "./components/homecard";
import FAQSection from "./components/ApproachSection"
import TrustedBySection from "./components/TrustSection"
import { portfolioData } from "./static/Portfolio";
import PortfolioSection from "./components/PortfolioSection";
import ProcessSection from "./components/ProcessSection"
import { motion } from "framer-motion";
import PricingSection from "./components/Pricing"
import AboutSection from "./components/AboutSection"
import AboutinfoSection from "./components/Aboutinfo"
import TestimonialSection from "./components/TestimonialSection"
import ContactPage from "./components/Contact"
import TeamSection from "./components/TeamSection"
export default function HeroSection() {
  const firstSection = portfolioData[0];
  return (
    <section className="w-full justify-center   ">
      <Card className="w-full  bg-[#102925]  w-full shadow-xl py-16 pt-20 md:pt-40 px-10 ">
        <CardBody className="flex flex-col items-center text-center text-white">
        

  
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true }}
        className="flex flex-col items-center"
      >
    
      
            <h1 className="text-5xl ">
            <span className="font-semibold leading-[110%] text-white text-[24px] sm:text-[32px] md:text-[42px] lg:text-[52px] xl:text-[60px] 2xl:text-[70px] font-inter-tight">
                      Design Websites that
            </span>
          </h1>
      
             <span className="text-white mb-5 text-[22px] sm:text-[32px] md:text-[42px] lg:text-[52px] xl:text-[60px] 2xl:text-[70px] font-normal italic leading-[110%]  font-ivy-journal ']">
  Convert and Grow
</span>
          
  
        
          <p   className="text-center mb-12 text-[12px] sm:text-[14px]
                              md:text-[15px] lg:text-[16px] font-normal leading-[140%] max-w-3xl sm:max-w-4xl mx-auto px-2 sm:px-4 font-['Inter_Tight']"
>
  <span className="text-white">We design </span>
  <span className="text-[#96E2D6]">eCommerce, SaaS, and service-based businesses websites</span>
  <span className="text-white"> that don't <br />just look good they </span>
  <span className="text-[#96E2D6]">convert, engage, and scale your revenue.</span>
</p>
</motion.div>
        
         <motion.div className="w-full max-w-[280px] sm:max-w-[400px] md:max-w-[600px] lg:max-w-[800px] xl:max-w-[1000px] 2xl:max-w-[1200px] aspect-[1200/699]
          rounded-[12px] sm:rounded-[16px] md:rounded-[20px] lg:rounded-[24px] xl:rounded-[28px]
           overflow-hidden bg-gray-300 mx-2 sm:mx-4 md:mx-6 lg:mx-8" style={{opacity: 1, }}
              initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.25, ease: "easeOut" }}
        viewport={{ once: true }}>
            <video
              className="rounded-xl shadow-2xl w-full "
              autoPlay
              muted
              loop
              playsInline
            >

              <source src="/Showreel_-Web-gallery-[remix] (1).mp4" type="video/mp4" />

            </video>
        
          </motion.div>
    <ValueCard/>
        </CardBody>
      </Card>
       <ProcessSection/>
            <TrustedBySection/>
 <PortfolioSection section={firstSection} />
  <FAQSection/>
  <TestimonialSection/>

    </section>

  );
}
*/
"use client";

import { Card, CardBody } from "@heroui/react";
import { motion } from "framer-motion";
import ValueCard from "./components/homecard";
import ProcessSection from "./components/ProcessSection";
import TrustedBySection from "./components/TrustSection";
import { portfolioData } from "./static/Portfolio";
import PortfolioSection from "./components/PortfolioSection";
import FAQSection from "./components/ApproachSection";
import TestimonialSection from "./components/TestimonialSection";

export default function HeroSection() {
  const firstSection = portfolioData[0];

  return (
    <section className="w-full overflow-hidden min-h-screen">
      
      {/* HERO CARD */}
      <Card className="w-full bg-[#102925] shadow-xl overflow-hidden py-8 md:py-16 pt-20 md:pt-40 px-4 sm:px-6 md:px-8 lg:px-10">
        <CardBody className="flex flex-col items-center text-center text-white">

          {/* Heading Animation */}
          <motion.div
            initial={{ opacity: 0, translateY: 40 }}
            whileInView={{ opacity: 1, translateY: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="flex flex-col items-center w-full"
          >
        
        <h3 className="text-5xl ">
            <span className="font-semibold leading-[110%] text-white text-[24px] sm:text-[32px] md:text-[42px] lg:text-[52px] xl:text-[60px] 2xl:text-[70px] font-inter-tight">
                      Design Websites that
            </span>
          </h3>
      
             <span className="text-white mb-5 text-[22px] sm:text-[32px] md:text-[42px] lg:text-[52px] xl:text-[60px] 2xl:text-[70px] font-normal italic leading-[110%]  font-ivy-journal ']">
  Convert and Grow
</span>

        <p   className="text-center mb-12 text-[12px] sm:text-[14px]
                              md:text-[15px] lg:text-[16px] font-normal leading-[140%] max-w-3xl sm:max-w-4xl mx-auto px-2 sm:px-4 font-['Inter_Tight']"
>
  <span className="text-white">We design </span>
  <span className="text-[#96E2D6]">eCommerce, SaaS, and service-based businesses websites</span>
  <span className="text-white"> that don't <br />just look good they </span>
  <span className="text-[#96E2D6]">convert, engage, and scale your revenue.</span>
</p>
          </motion.div>

          {/* Video */}
          <motion.div
            className="w-full max-w-[1200px] mx-auto aspect-[1200/699] max-h-[60vh] rounded-2xl overflow-hidden"
            initial={{ opacity: 0, translateY: 40 }}
            whileInView={{ opacity: 1, translateY: 0 }}
            transition={{ duration: 0.9, delay: 0.25 }}
            viewport={{ once: true }}
          >
            <video
              className="w-full h-full object-cover"
              autoPlay
              muted
              loop
              playsInline
            >
              <source src="/Showreel_-Web-gallery-[remix] (1).mp4" type="video/mp4" />
            </video>
          </motion.div>

          {/* Value Card */}
          <ValueCard />

        </CardBody>
      </Card>

      {/* Other Sections */}
      <ProcessSection />
      <TrustedBySection />
      <PortfolioSection section={firstSection} />
      <FAQSection />
      <TestimonialSection />

    </section>
  );
}
