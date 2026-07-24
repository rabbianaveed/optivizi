import React from 'react';
import Link from 'next/link';
import { motion } from "framer-motion";
const PricingSection = () => {
  const pricingPlans = [
    {
      title: "One Pager",
      subtitle: "Your brand's opening serve. A focused, single-page website that sets the tone.",
      description: "Sharp, fast, and built to land with impact.",
      price: "$4K-$6k",
      timeline: "Timeline 8-10 weeks",
      features: [
        "1 custom page, Contact page, Legal pages",
        "Strategy, Copywriting, Branding, Design, Development"
      ],
      bgColor: "bg-[#102925]",
      textColor: "text-white",
      secondaryText: "text-[#CFCFCF]",
      borderColor: "border-gray-600",
      buttonBg: "bg-[#50CEBB] hover:bg-[#40B8A9]",
      buttonText: "text-black",
      checkColor: "#50CEBB"
    },
    {
      title: "Complete Website",
      subtitle: "Your full game plan. A multi-page site with strategic structure and immersive design.",
      description: "Made to engage, convert, and win.",
      price: "$10K-$15k",
      timeline: "Timeline 12-16 weeks",
      features: [
        "Up to 10 custom pages, Unlimited CMS pages",
        "Strategy, Copywriting, Branding, Design, Development"
      ],
      bgColor: "bg-[#F1F1F1]",
      textColor: "text-black",
      secondaryText: "text-[#6E6E6E]",
      borderColor: "border-gray-300",
      buttonBg: "bg-white hover:bg-gray-50",
      buttonText: "text-black",
      checkColor: "#081513"
    }
  ];

  return (
    <section className=" bg-white mt-32 m-10  rounded-xl  flex flex-col items-center px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 py-8 sm:py-12 md:py-16 lg:py-20 xl:py-24 gap-4 md:gap-6 rounded-2xl sm:rounded-3xl md:rounded-[40px]">
      
      {/* Header Section */}
      <div className="  flex flex-col items-center text-center gap-6 md:gap-8 opacity-100 ">
                      <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: "easeOut", delay: 0.1 }}
            viewport={{ once: true }}
      className="flex flex-col items-center text-center gap-4 md:gap-6"
          >
        <div className="flex items-center gap-2 text-center">
          <img 
            alt="Pricing Icon" 
            loading="lazy" 
            width="18" 
            height="19" 
            className="object-contain"
            src="./new 22.svg"
          />
          <p className="text-[#565656] font-normal text-sm uppercase tracking-wider ">
            Pricing
          </p>
        </div>
        
        <h2 className="text-center   text-4xl sm:text-5xl md:text-6xl lg:text-[70px] font-ivy-journal italic font-normal md:text-6xl leading-[normal]">
          Flexible Plans <span className="font-semibold not-italic   " style={{ fontStyle: 'normal',  fontFamily: 'Inter Tight' }}>for</span> <br />
          <span className="font-semibold not-italic  mt-4 " style={{ fontStyle: 'normal', fontWeight:'550', fontFamily: 'Inter Tight' }}>Every Stage</span>
        </h2>
        
        <p className="text-center max-w-4xl px-4 text-base text-[#6E6E6E]  ">
          Branding. Copywriting. Design. Development. Delivered by a <br />
          small but passionate team. 100% senior. 0% overhead.
        </p>
      </motion.div>
      </div>

      {/* Pricing Cards */}
    
                              <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: "easeOut", delay: 0.2 }}
            viewport={{ once: true }}
          className=" scroll-fade-in w-full max-w-6xl mt-8 sm:mt-12 md:mt-16 flex flex-col lg:flex-row justify-center items-stretch gap-6 opacity-100"
          >
        {pricingPlans.map((plan, index) => (
          <div key={index} className="flex-1 flex flex-col opacity-100">
            <div className={`relative overflow-hidden flex-1 flex flex-col p-8 sm:p-10 md:p-12 gap-12 sm:gap-16 md:gap-20 rounded-xl ${plan.bgColor} h-full`}>
              
              <div className="w-full flex flex-col items-start gap-8">
                
                {/* Plan Title */}
                <div className="w-full text-left">
                  <h3 className={`${plan.textColor} text-4xl sm:text-5xl  font-ivy-journal italic font-normal`}>
                    {plan.title.split(' ')[0]} <span className="font-semibold not-italic " style={{ fontStyle: 'normal',  fontFamily: 'Inter Tight' }}>{plan.title.split(' ')[1]}</span>
                  </h3>
                </div>

                {/* Description */}
                <div className={`w-full text-left text-base  ${plan.secondaryText}`}>
                  <p className="mb-2">{plan.subtitle}</p>
                  <p>{plan.description}</p>
                </div>

                {/* Price */}
                <div className="w-full text-left">
                  <p className={`${plan.textColor} text-4xl sm:text-5xl font-semibold`}>
                    {plan.price}
                  </p>
                </div>

                {/* Timeline */}
                <div className="w-full">
                  <div className={`flex items-center justify-between pb-4 border-b ${plan.borderColor}`}>
                    <span className={`text-lg font-medium font-sans tracking-wide ${plan.secondaryText}`}>
                      {plan.timeline}
                    </span>
                    <CheckIcon color={plan.checkColor} />
                  </div>
                </div>

                {/* Features */}
                <div className={`w-full space-y-4 text-base  ${plan.secondaryText}`}>
                  {plan.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className={`flex items-start justify-between pb-4 ${featureIndex < plan.features.length - 1 ? 'border-b ' + plan.borderColor : ''}`}>
                      <span>{feature}</span>
                      <CheckIcon color={plan.checkColor} />
                    </div>
                  ))}
                </div>
              </div>

              {/* CTA Button */}
              <Link href="/contact" className={`w-full h-12 rounded-xl ${plan.buttonBg} transition-colors flex justify-between items-center px-5 py-3.5 ${plan.buttonText} font-semibold text-sm font-sans cursor-pointer`}>
                <span>Book a call</span>
                <img 
                  alt="Arrow" 
                  loading="lazy" 
                  width="20" 
                  height="20" 
                  className="object-contain" 
                  src="./getintoucharrow.webp"
              
                />
              </Link>
            </div>
          </div>
        ))}
    </motion.div>

    </section>
  );
};

// Check Icon Component
const CheckIcon = ({ color = "#50CEBB" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
    <path 
      d="M17.9425 6.06729L7.94254 16.0673C7.88449 16.1254 7.81556 16.1715 7.73969 16.203C7.66381 16.2344 7.58248 16.2506 7.50035 16.2506C7.41821 16.2506 7.33688 16.2344 7.26101 16.203C7.18514 16.1715 7.11621 16.1254 7.05816 16.0673L2.68316 11.6923C2.56588 11.575 2.5 11.416 2.5 11.2501C2.5 11.0843 2.56588 10.9252 2.68316 10.8079C2.80044 10.6906 2.9595 10.6248 3.12535 10.6248C3.2912 10.6248 3.45026 10.6906 3.56753 10.8079L7.50035 14.7415L17.0582 5.18292C17.1754 5.06564 17.3345 4.99976 17.5003 4.99976C17.6662 4.99976 17.8253 5.06564 17.9425 5.18292C18.0598 5.30019 18.1257 5.45925 18.1257 5.6251C18.1257 5.79096 18.0598 5.95002 17.9425 6.06729Z" 
      fill={color}
    />
  </svg>
);

export default PricingSection;