"use client";

import { Card, CardBody } from "@heroui/react";
import { motion } from "framer-motion";
export default function TrustedBySection() {
  const brands = [
    "Ecommerce Brands",
    "Media / Content",
    "Marketing Agencies",
    "SaaS Startups",
    "Edtech Platforms",
    "Wellness & Fitness",
    "Fintech Solutions",
    "Hospitality & Lifestyle",
    "Real Estate Developers",
  ];

  return (
    <section className="flex flex-col items-center gap-[60px] self-stretch px-4 sm:px-6 md:px-12 lg:px-20 xl:px-[80px] py-16 md:py-20 lg:py-[100px] rounded-t-[40px] bg-[#102925]">
      
      {/* Heading */}
      <motion.div className="flex flex-col items-center gap-2 text-center max-w-[1100px] w-full"
          initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        viewport={{ once: true }}>
        <p className="text-[32px] md:text-[40px] lg:text-[48px] leading-[120%] font-normal italic text-white" style={{ fontFamily: "Ivy Journal" }}>
          Trusted by{" "}
          <span className="font-semibold not-italic text-white" style={{ fontFamily: "Inter Tight", fontStyle: "normal" }}>
            leading
          </span>
        </p>
        <h2 className="text-[28px] md:text-[40px] lg:text-[48px] leading-[120%] font-semibold text-white break-words" style={{ fontFamily: "Inter Tight" }}>
          brands and startups worldwide
        </h2>
      </motion.div>

      {/* Brand Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 w-full max-w-[1200px] mx-auto justify-items-center">
        {brands.map((brand, index) => (
               <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{
              duration: 0.2,
              ease: "easeOut",
              delay: index * 0.1, // nice stagger effect
            }}
            viewport={{ once: true }}
            className="w-full max-w-[420px]"
          >
          <Card
            key={index}
            shadow="sm"
            className="flex min-w-0 w-full max-w-[420px] items-center justify-between gap-4 rounded-[12px] bg-white px-5 py-4 min-h-[72px]"
          >
            <CardBody className="p-0">
              <span className="text-[#030303] text-[18px] md:text-[20px] font-semibold leading-[120%]" style={{ fontFamily: "Inter Tight" }}>
                {brand}
              </span>
            </CardBody>
          </Card>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
