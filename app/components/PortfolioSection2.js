"use client";
import { Card, CardBody, Button } from "@heroui/react";

export default function PortfolioSection({ section }) {
  return (
    <section className="w-full bg-white mt-20 py-4 sm:py-6 md:py-8 lg:py-10 ">
      <div className=" scroll-fade-in max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12">
        <div className="flex flex-col items-start self-stretch  p-8 md:p-12 lg:p-20">
    {/*Header*/}
          <div className="flex flex-col items-center text-center gap-5 w-full mb-20">
            <h2 className="text-[#030303] text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-[62px] font-normal italic leading-[120%]" style={{fontFamily: '"Ivy Journal", serif'}}>
              Our <span className="font-semibold not-italic" style={{fontFamily: '"Inter Tight", sans-serif'}}>Case studies</span>
            </h2>
            <p className="text-center max-w-4xl px-4 text-xs sm:text-sm md:text-base leading-[140%]" style={{fontFamily: '"Inter Tight", sans-serif', color: 'rgb(110, 110, 110)'}}>
              Your interface is the engine driving your business. The experience people have with it <br />
              determines everything: satisfaction, engagement, then your revenue, and long-term growth.
            </p>
          </div>

          {/* PROJECTS - Same as before with mapping */}
          {section.projects.map((project, idx) => (
            <div key={idx} className="w-full mb-12">
              
              {/* Top Row: Info + Description */}
              <div className="flex flex-col lg:flex-row items-start gap-16 w-full mb-12">
                
                {/* Project Info - Left Side */}
                <div className="w-full lg:flex-1 flex flex-col gap-8">
                  <div className="flex flex-col gap-2 pb-6 border-b border-[#E7E7E7]">
                    <p className="text-[#6E6E6E] font-normal text-sm leading-snug" style={{fontFamily: '"Inter Tight", sans-serif'}}>Used By</p>
                    <h6 className="text-[#030303] font-semibold text-lg leading-tight" style={{fontFamily: '"Inter Tight", sans-serif'}}>{project.brand}</h6>
                  </div>
                  <div className="flex flex-col gap-2 pb-6 border-b border-[#E7E7E7]">
                    <p className="text-[#6E6E6E] font-normal text-sm leading-snug" style={{fontFamily: '"Inter Tight", sans-serif'}}>Services</p>
                    <h6 className="text-[#030303] font-semibold text-lg leading-tight" style={{fontFamily: '"Inter Tight", sans-serif'}}>{project.services}</h6>
                  </div>
                  <div className="flex flex-col gap-2 pb-6 border-b border-[#E7E7E7]">
                    <p className="text-[#6E6E6E] font-normal text-sm leading-snug" style={{fontFamily: '"Inter Tight", sans-serif'}}>Tools</p>
                    <h6 className="text-[#030303] font-semibold text-lg leading-tight" style={{fontFamily: '"Inter Tight", sans-serif'}}>{project.tools}</h6>
                  </div>
                </div>

                {/* Project Description - Right Side */}
                <div className="w-full lg:flex-1 flex flex-col gap-4 items-start">
                  <Card className="w-full bg-[#F1F1F1] rounded-[20px] p-6">
                    <CardBody className="p-0">
                      <h6 className="text-[#030303] font-semibold text-lg leading-tight mb-4" style={{fontFamily: '"Inter Tight", sans-serif'}}>
                        {project.projectTitle}
                      </h6>
                      <p className="text-[#6E6E6E] font-normal text-sm leading-relaxed" style={{fontFamily: '"Inter Tight", sans-serif'}}>
                        {project.description}
                      </p>
                    </CardBody>
                  </Card>
                  
                  <div className="flex w-full gap-2">
                    <a className="flex w-[35%] h-14 px-6 justify-between items-center rounded-xl bg-[#F1F1F1] hover:bg-gray-200 transition-colors cursor-pointer" href="#">
                      <span className="text-[#010101] font-semibold text-sm" style={{fontFamily: '"Inter Tight", sans-serif'}}>Website Preview</span>
                      <img alt="arrow" loading="lazy" width="14" height="14" className="w-3.5 h-3.5" src="./getintoucharrow.webp" />
                    </a>
                    <a className="flex w-[65%] h-14 px-6 justify-between items-center rounded-xl bg-[#96E2D6] hover:bg-[#7dd3c7] transition-colors cursor-pointer" href="/contact">
                      <span className="text-[#010101] font-semibold text-sm" style={{fontFamily: '"Inter Tight", sans-serif'}}>Book a call</span>
                      <img alt="arrow" loading="lazy" width="14" height="14" className="w-3.5 h-3.3" src="./getintoucharrow.webp" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Bottom Row: Images */}
              <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-5">
                {project.images.map((img, index) => (
                  <div key={index} className="flex flex-col relative h-[200px] sm:h-[300px] lg:h-[412px] rounded-[20px] bg-[#F1F1F1] overflow-hidden">
                    <img 
                      alt={`${project.projectTitle} screenshot ${index + 1}`} 
                      loading="lazy" 
                      className="w-full h-full object-cover" 
                      src={img} 
                    />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}