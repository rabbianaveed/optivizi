"use client";
import { Card, CardBody, Button } from "@heroui/react";

export default function PortfolioSection({ section }) {
  return (
    <section className="w-full py-4 sm:py-6 md:py-8 lg:py-10 bg-[#F1F1F1]">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12">
        <div className="flex flex-col items-start self-stretch rounded-[30px] bg-white p-8 md:p-12 lg:p-20">
          {/* Header */}
          <div className="w-full flex flex-col lg:flex-row justify-between items-start lg:items-end gap-8 mb-20">
            <div className="flex flex-col gap-3">
              <p className="text-[#565656] font-normal text-xs leading-[140%] uppercase tracking-widest" style={{ fontFamily: "Inter Tight" }}>
                {section.subtitle}
              </p>

                  <h2 className="text-[#030303] text-[32px] sm:text-[42px] md:text-[52px] lg:text-[58px] font-normal italic leading-[110%] font-ivy-journal">
      Portfolio of our{" "}
      <span className="font-semibold not-italic font-inter-tight">web</span>
      <br />
      <span className="text-[#030303] text-[32px] sm:text-[42px] md:text-[52px] lg:text-[58px] font-semibold not-italic leading-[110%] font-inter-tight">
        design projects
      </span>
    </h2>
            </div>
            <a href="/portfolio">
              <Button className="min-w-[200px] h-12 px-5 bg-[#E7E7E7] hover:bg-gray-300 flex justify-between items-center rounded-xl">
                <span className="text-[#010101] font-semibold text-sm">View All portfolio</span>
                <img src="./getintoucharrow.webp" alt="arrow" className="w-3.5 h-3.5" />
              </Button>
            </a>
          </div>

      
          {/* Projects */}
{section.projects[0] && (
  <div className="w-full flex flex-col gap-8 mb-12">
    {/* Top Row: Info + Description */}
    <div className="flex flex-col lg:flex-row gap-8">
      {/* Project Info */}
      <div className="flex-1 flex flex-col gap-4">
        <div className="flex flex-col gap-2 pb-4 border-b border-[#E7E7E7]">
          <p className="text-[#6E6E6E] font-normal text-sm">Used By</p>
          <h6 className="text-[#030303] font-semibold text-lg">{section.projects[0].brand}</h6>
        </div>
        <div className="flex flex-col gap-2 pb-4 border-b border-[#E7E7E7]">
          <p className="text-[#6E6E6E] font-normal text-sm">Services</p>
          <h6 className="text-[#030303] font-semibold text-lg">{section.projects[0].services}</h6>
        </div>
        <div className="flex flex-col gap-2 pb-4 border-b border-[#E7E7E7]">
          <p className="text-[#6E6E6E] font-normal text-sm">Tools</p>
          <h6 className="text-[#030303] font-semibold text-lg">{section.projects[0].tools}</h6>
        </div>
      </div>

      {/* Project Description */}
      <Card className="flex-1 bg-[#F1F1F1] rounded-[20px] p-6">
        <CardBody>
          <h6 className="text-[#030303] font-semibold text-lg">{section.projects[0].projectTitle}</h6>
          <p className="text-[#6E6E6E] font-normal text-sm leading-[150%] mt-2">{section.projects[0].description}</p>
          <a href="/contact" className="mt-4 inline-flex h-14 px-6 justify-between items-center bg-[#96E2D6] hover:bg-[#7dd3c7] rounded-xl transition-colors font-semibold text-sm text-[#010101]">
            Book a call
            <img src="./getintoucharrow.webp" alt="arrow" className="w-3.5 h-3.5" />
          </a>
        </CardBody>
      </Card>
    </div>

    {/* Bottom Row: Only first image */}
              <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-5">
{section.projects[0].images && section.projects[0].images.map((img, index) => (
  <div
    key={index}
    className="relative overflow-hidden h-[200px] sm:h-[300px] rounded-[16px] sm:rounded-[18px] lg:rounded-[20px] bg-[#F1F1F1] mt-6"
  >
    <img
      src={img}
      alt={`${section.projects[0].projectTitle} screenshot ${index + 1}`}
      className="w-full h-full object-cover"
    />
  </div>

))}
</div>

  </div>
)}

        </div>
      </div>
    </section>
  );
}
