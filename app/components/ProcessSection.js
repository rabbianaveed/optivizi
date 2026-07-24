import { Button, Card, CardBody, CardHeader } from "@heroui/react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
export default function ProcessSection() {
  const features = [
    {
      id: 1,
      icon: "./Flow.svg",
      title: "Conversion-Driven Approach",
      description: "We design every element with purpose—to engage users, minimize friction, and drive measurable conversions."
    },
    {
      id: 2,
      icon: "./icon.svg",
      title: "Impactful Visual Design",
      description: "First impressions count. Our designs captivate instantly, building trust and credibility from the very first glance."
    },
    {
      id: 3,
      icon: "./Puzzle (1).svg",
      title: "Flawless Development",
      description: "We deliver pixel-perfect, fully responsive websites that ensure seamless performance across every device."
    },
    {
      id: 4,
      icon: "./Frame 2121451894.svg",
      title: "SEO-Optimized Structure",
      description: "Engineered to rank higher, attract qualified traffic, and help your brand get discovered effortlessly."
    }
  ];

  return (
    <section className="bg-white px-4 sm:px-8 md:px-16 lg:px-24 xl:px-[120px] pt-[100px] pb-[80px]">
      <div className="w-full max-w-[1200px] mx-auto flex flex-col items-center gap-[60px]">
        
        {/* Header Section */}
        <motion.div className="flex flex-col items-center gap-4 w-full"  
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          viewport={{ once: true }}>
          <p className="text-[14px] leading-[140%] font-normal uppercase text-[#565656] tracking-wider text-center font-['Inter_Tight']">
            OUR APPROACH
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-[48px] leading-[120%] font-semibold text-[#030303] text-center font-['Inter_Tight']"   style={{ lineHeight: '1.2' }} >
            You need a dynamic website that<br />
            act like a{" "}
            <span className="italic font-normal font-['Ivy_Journal']">
              growth engine
            </span>
          </h2>
        </motion.div>

        {/* Features Grid & CTA */}
        <div className="flex flex-col lg:flex-row items-stretch gap-5 w-full">
          
          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 flex-1">
            {features.map((feature,index) => (
                   <motion.div
                key={feature.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.3,
                  ease: "easeOut",
                  delay: index * 0.15, // ⭐ Stagger on each card
                }}
                viewport={{ once: true }}
              >
              <Card 
      
                className="rounded-[22px] bg-[#F1F1F1] border-none shadow-none w-full h-full"
              >
                <CardBody className="flex flex-col items-start gap-8 p-8">
                  <div className="w-[108px] h-[98px]">
                    <Image
                      alt={feature.title}
                      src={feature.icon}
                      width={108}
                      height={98}
                      className="w-full h-full"
                    />
                  </div>
                  <div className="flex flex-col gap-4">
                    <h3 className="text-xl font-bold text-black">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </CardBody>
              </Card>
              </motion.div>
            ))}
          </div>

          {/* CTA Card */}
  <motion.div
  className=" flex"       // ⭐ FIX: Prevent height collapse
  initial={{ opacity: 0, x: -40 }}
  whileInView={{ opacity: 1, x: 0 }}
  transition={{
    duration: 0.8,
    ease: "easeOut"
  }}
  viewport={{ once: true }}
>
          <Card className="group flex flex-col justify-between items-center p-10 rounded-[12px] bg-[#102925] w-full lg:w-[356px] self-stretch flex-shrink-0 border-none">
            <CardBody className="flex flex-col justify-between items-center gap-8 w-full p-0">
              {/* SVG Graphics */}
              <div className="w-[244.697px] h-[254.786px] flex-shrink-0">
                {/* Default SVG */}
                <svg 
                  className="block group-hover:hidden" 
                  xmlns="http://www.w3.org/2000/svg" 
                  width="244.697" 
                  height="254.786" 
                  viewBox="0 0 245 255" 
                  fill="none"
                >
                  <path 
                    d="M244.697 124.286H123.628L0 0H121.069L244.697 124.286ZM121.069 130.5L244.697 254.786H123.628L0 130.5H121.069Z" 
                    fill="url(#paint0_linear_1_1586)" 
                    fillOpacity="0.2"
                  />
                  <defs>
                    <linearGradient id="paint0_linear_1_1586" x1="3.06569" y1="82.0897" x2="220.122" y2="203.365" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#757575" />
                      <stop offset="1" />
                    </linearGradient>
                  </defs>
                </svg>
                
                {/* Hover SVG */}
                <svg 
                  className="hidden group-hover:block" 
                  xmlns="http://www.w3.org/2000/svg" 
                  width="244.697" 
                  height="254.786" 
                  viewBox="0 0 245 255" 
                  fill="none"
                >
                  <path 
                    d="M244.697 124.286H123.628L0 0H121.069L244.697 124.286ZM121.069 130.5L244.697 254.786H123.628L0 130.5H121.069Z" 
                    fill="url(#paint0_linear_1_1594)"
                  />
                  <defs>
                    <linearGradient id="paint0_linear_1_1594" x1="122.349" y1="0" x2="122.349" y2="254.786" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#73D8C9" />
                      <stop offset="1" stopColor="#307C70" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>

              {/* CTA Content */}
              <div className="flex flex-col items-stretch gap-6 w-full">
                <p className="text-white text-center text-[20px] font-semibold leading-[120%] font-['Inter_Tight']">
                  Let's build your next big idea fast, scalable, and future-ready.
                </p>
                
          <Button
  as={Link}
  href="/contact"
  className="flex items-center justify-between h-12 px-5 py-3 rounded-xl bg-[#96E2D6] hover:bg-[#7dd3c7] transition-colors font-medium font-['Inter_Tight']"
  endContent={
    <Image
      alt="arrow"
      src="/getintoucharrow.webp"      
      width={20}
      height={20}
      className="w-5 h-5"
    />
  }
>
  Book a call
</Button>

              </div>
            </CardBody>
          </Card>
      </motion.div>
        </div>
      </div>
    </section>
  );
}