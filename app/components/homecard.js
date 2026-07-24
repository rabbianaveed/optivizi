"use client";

import { Card, CardBody } from "@heroui/react";
import { motion } from "framer-motion";
export default function ValueCards() {
  const items = [
    {
      id: "/01",
      title1: "Value",
      title2: "Showcasing",
      text: "We help your website clearly communicate the true value of your product to drive stronger customer interest.",
    },
    {
      id: "/02",
      title1: "Engagement",
      title2: "Optimization",
      text: "Our strategies enhance user engagement and reduce bounce rates for a more interactive site experience.",
    },
    {
      id: "/03",
      title1: "Audience",
      title2: "Alignment",
      text: "We refine your messaging and design to better resonate with your ideal target audience.",
    },
  ];

  return (
    <section className="  flex flex-col lg:flex-row items-stretch gap-2 sm:gap-3 mt-20 md:gap-4 lg:gap-6 xl:gap-[20px] lg:w-[85%] mx-auto px-1 sm:px-2 md:px-3 lg:px-4">

      {items.map((item, index) => (
              <motion.div
          key={index}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.8,
            ease: "easeInOut",
            delay: index * 0.15,   // ⭐ Stagger animation
          }}
          viewport={{ once: true }}
          className="flex-1"
        >
        <Card
      
          className=" flex-1 rounded-[12px] bg-[#081513]  p-4 sm:p-6 md:p-8 lg:p-10 xl:p-[20px]"
          shadow="sm"
        >
          <CardBody className="flex flex-col gap-4 sm:gap-6 md:gap-8 lg:gap-10">

            {/* Number */}
            <span className="text-[#B9EBE4] text-xs sm:text-sm md:text-base lg:text-lg font-normal leading-[140%]">
              {item.id}
            </span>

            {/* Title + Text */}
            <div className="flex flex-col gap-1 sm:gap-2 md:gap-3">

              <h3 className="text-white text-lg sm:text-xl md:text-2xl lg:text-[22px] xl:text-[24px] font-ivy-journal font-normal italic leading-[120%]">
                {item.title1}{" "}
                <span className=" font-semibold" style={{ fontStyle: 'normal',  fontFamily: 'Inter Tight' }}>
                  {item.title2}
                </span>
              </h3>

              <p className="text-[#CFCFCF] text-xs sm:text-sm md:text-base lg:text-base leading-[140%]">
                {item.text}
              </p>
            </div>

          </CardBody>
        </Card>
        </motion.div>
      ))}

    </section>
  );
}
