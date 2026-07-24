/*import React from 'react';

const TestimonialsSection = () => {
  const testimonials = [
    {
      type: 'video',
      name: 'Jawad Rasool',
      image: '/Assets/dashboard-image.png',
      playIcon: '/Assets/Pause.svg'
    },
    {
      type: 'video', 
      name: 'Kayla Voogd',
      image: '/Assets/dashboard-image.png',
      playIcon: '/Assets/Pause.svg'
    },
    {
      type: 'text',
      name: 'Enyo_kumahor',
      text: 'Feraz was super responsive from day one. He was supposed to integrate with a Notion backend but the Notion backend Fiver disappeared from the job but that did not phase Feraz. He kept going and made it work. I appreciate the responsiveness, the work and the professionalism.',
      rating: 5,
      avatar: '/Assets/person.png'
    },
    {
      type: 'text',
      name: 'Carol Smith', 
      text: 'Developtis is amazing. The website is esthetically patient with the working with us. Thank you.',
      rating: 4,
      avatar: '/Assets/person.png'
    }
  ];

  return (
    <section id="testimonials" className="w-full bg-white py-[100px] px-4 md:px-8 lg:px-[120px]">
      <div className="max-w-[1200px] mx-auto">
        
  
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
          <div className="mb-6 md:mb-0 flex flex-col items-start gap-4">
            <p className="text-[14px] font-normal text-[#313131] leading-[26px] tracking-[1.4px] mb-3 font-sans">
              SUCCESS IN NUMBERS
            </p>
            <h2 className="text-[52px] font-medium text-black mb-4 leading-[56px] tracking-[-1.56px] font-sans">
              Helping brands <span className="font-normal leading-[51px] font-serif">conversion</span>{' '}
              <span className="font-medium leading-[51px] tracking-[-1.56px] font-sans">goal</span>
            </h2>
            <p className="text-[18px] font-normal text-[#535353] leading-[24px] max-w-xl font-sans">
              Audiiit boasts an industry-leading review submission rate per order.<br />
              Send review request for free with no order review
            </p>
          </div>

          <div className="flex gap-3">
            <button disabled className="w-[54px] h-[54px] min-w-[54px] p-0 flex items-center justify-center opacity-40 cursor-not-allowed">
              <img 
                alt="Previous" 
                loading="lazy" 
                width="54" 
                height="54" 
                className="object-contain"
                src="./lefttt.svg"
              />
            </button>
            <button className="w-[54px] h-[54px] min-w-[54px] p-0 flex items-center justify-center hover:opacity-80 transition-opacity">
              <img 
                alt="Next" 
                loading="lazy" 
                width="54" 
                height="54" 
                className="object-contain"
                src="./r8.svg"
              />
            </button>
          </div>
        </div>


        <div className="w-full overflow-hidden">
          <div className="flex gap-4 transition-transform duration-500 ease-in-out" style={{ height: '420px' }}>
            {testimonials.map((testimonial, index) => (
              <TestimonialCard key={index} testimonial={testimonial} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// Testimonial Card Component
const TestimonialCard = ({ testimonial }) => {
  if (testimonial.type === 'video') {
    return (
      <div className="flex flex-col relative overflow-hidden flex-shrink-0 rounded-[24px] shadow-medium bg-white" 
           style={{ width: '280px', height: '420px' }}>
        <div className="relative w-full h-full flex flex-col">
          <div className="relative flex-1 w-full">
            <img 
              alt={testimonial.name}
              loading="lazy"
              className="object-cover w-full h-full"
              src={testimonial.image}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
            <div className="absolute inset-0 flex items-center justify-center z-10">
              <div className="cursor-pointer hover:scale-110 transition-all">
                <img 
                  alt="Play" 
                  loading="lazy" 
                  width="42" 
                  height="43" 
                  className="object-contain"
                  src={testimonial.playIcon}
                />
              </div>
            </div>
            <div className="absolute bottom-6 left-6 z-10">
              <p className="text-white font-medium text-base drop-shadow-lg font-sans">
                {testimonial.name}
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Text testimonial
  return (
    <div className="flex flex-col relative overflow-hidden flex-shrink-0 rounded-[24px] shadow-medium bg-white border border-gray-200 hover:shadow-lg transition-shadow"
         style={{ width: '450px', height: '420px' }}>
      <div className="w-full h-full flex flex-col p-10">
        

        <div className="flex gap-1 mb-6">
          {[...Array(5)].map((_, i) => (
            <svg 
              key={i}
              className={`w-4 h-4 ${i < testimonial.rating ? 'text-[#50CEBB]' : 'text-gray-300'}`}
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"></path>
            </svg>
          ))}
        </div>

        <p className="text-sm text-gray-700 leading-relaxed mb-6 flex-1 font-sans">
          {testimonial.text}
        </p>


        <div className="flex items-center gap-3 mt-auto">
          <div className="relative w-10 h-10 rounded-full overflow-hidden">
            <img 
              alt={testimonial.name}
              loading="lazy"
              className="object-cover w-full h-full"
              src={testimonial.avatar}
            />
          </div>
          <p className="text-sm font-medium text-gray-900 font-sans">
            {testimonial.name}
          </p>
        </div>
      </div>
    </div>
  );
};

export default TestimonialsSection;
*/
"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";

const TestimonialsSection = () => {
	const [currentIndex, setCurrentIndex] = useState(0);

	const testimonials = [
		{
			type: "video",
			name: "Jawad Rasool",
			url: "	https://www.optivizi.com/_next/image?url=%2FAssets%2Fdashboard-image.png&w=640&q=75",
			playIcon: "./Pause (1).svg",
		},
		{
			type: "video",
			name: "Kayla Voogd",
			url: "	https://www.optivizi.com/_next/image?url=%2FAssets%2Fdashboard-image.png&w=640&q=75",
			playIcon: "./Pause (1).svg",
		},
		{
			type: "text",
			name: "Enyo_kumahor",
			text: "Feraz was super responsive from day one. He was supposed to integrate with a Notion backend but the Notion backend Fiver disappeared from the job but that did not phase Feraz. He kept going and made it work. I appreciate the responsiveness, the work and the professionalism.",
			rating: 5,
			avatar: "./person (1).webp",
		},
		{
			type: "text",
			name: "Carol Smith",
			text: "Developtis is amazing. The website is esthetically patient with the working with us. Thank you.",
			rating: 4,
			avatar: "./person (1).webp",
		},
	];

	const nextSlide = () => {
		setCurrentIndex((prevIndex) => (prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1));
	};

	const prevSlide = () => {
		setCurrentIndex((prevIndex) => (prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1));
	};

	return (
		<section id="testimonials" className="w-full bg-white py-[100px] px-4 md:px-8 lg:px-[120px]">
			<div className="max-w-[1200px] mx-auto">
				{/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: "easeOut", delay: 0.1 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12"
        >
				
					<div className="mb-6 md:mb-0 flex flex-col items-start gap-4">
						<p className="text-[14px] font-normal text-[#313131] leading-[26px] tracking-[1.4px] mb-3 font-sans">SUCCESS IN NUMBERS</p>
						<h2 className="text-[52px] font-medium text-black mb-4 leading-[56px] tracking-[-1.56px] font-sans">
							Helping brands <span className="font-normal leading-[51px] font-serif">conversion</span>{" "}
							<span className="font-medium leading-[51px] tracking-[-1.56px] font-sans">goal</span>
						</h2>
						<p className="text-[18px] font-normal text-[#535353] leading-[24px] max-w-xl font-sans">
							Audiiit boasts an industry-leading review submission rate per order.
							<br />
							Send review request for free with no order review
						</p>
					</div>

					{/* Navigation Buttons */}
					<div className="flex gap-3">
						<button onClick={prevSlide} className="w-[54px] h-[54px] min-w-[54px] p-0 flex items-center justify-center hover:opacity-80 transition-opacity">
							<img alt="Previous" loading="lazy" width="54" height="54" className="object-contain" src="./lefttt.svg" />
						</button>
						<button onClick={nextSlide} className="w-[54px] h-[54px] min-w-[54px] p-0 flex items-center justify-center hover:opacity-80 transition-opacity">
							<img alt="Next" loading="lazy" width="54" height="54" className="object-contain" src="./r8.svg" />
						</button>
					</div>
				
        </motion.div>
        </div>

				{/* Testimonials Carousel */}
				<div className="w-full overflow-hidden">
                <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: "easeOut", delay: 0.1 }}
            viewport={{ once: true }}
            className="flex gap-4 transition-transform duration-500 ease-in-out"
            style={{ height: "420px", transform: `translateX(-${currentIndex * 484}px)` }}
          >
		
						{testimonials.map((testimonial, index) => (
							<TestimonialCard key={index} testimonial={testimonial} />
						))}
				
          </motion.div>
				</div>

		</section>
	);
};

// Testimonial Card Component
const TestimonialCard = ({ testimonial }) => {
	if (testimonial.type === "video") {
		return (
			<div className="flex flex-col relative overflow-hidden flex-shrink-0 rounded-[24px] shadow-medium bg-white" style={{ width: "280px", height: "420px" }}>
				<div className="relative w-full h-full flex flex-col">
					<div className="relative flex-1 w-full">
						<img alt={testimonial.name} loading="lazy" className="object-cover w-full h-full" src={testimonial.url} />
						<div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
						<div className="absolute inset-0 flex items-center justify-center z-10">
							<div className="cursor-pointer hover:scale-110 transition-all">
								<img alt="Play" loading="lazy" width="42" height="43" className="object-contain" src={testimonial.playIcon} />
							</div>
						</div>
						<div className="absolute bottom-6 left-6 z-10">
							<p className="text-white font-medium text-base drop-shadow-lg font-sans">{testimonial.name}</p>
						</div>
					</div>
				</div>
			</div>
		);
	}

	// Text testimonial
	return (
		<div
			className="flex flex-col relative overflow-hidden flex-shrink-0 rounded-[24px] shadow-medium bg-white border border-gray-200 hover:shadow-lg transition-shadow"
			style={{ width: "450px", height: "420px" }}
		>
			<div className="w-full h-full flex flex-col p-10">
				{/* Star Rating */}
				<div className="flex gap-1 mb-6">
					{[...Array(5)].map((_, i) => (
						<svg key={i} className={`w-4 h-4 ${i < testimonial.rating ? "text-[#50CEBB]" : "text-gray-300"}`} viewBox="0 0 24 24" fill="currentColor">
							<path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"></path>
						</svg>
					))}
				</div>

				{/* Testimonial Text */}
				<p className="text-sm text-gray-700 leading-relaxed mb-6 flex-1 font-sans">{testimonial.text}</p>

				{/* Author */}
				<div className="flex items-center gap-3 mt-auto">
					<div className="relative w-10 h-10 rounded-full overflow-hidden">
						<img alt={testimonial.name} loading="lazy" className="object-cover w-full h-full" src={testimonial.avatar} />
					</div>
					<p className="text-sm font-medium text-gray-900 font-sans">{testimonial.name}</p>
				</div>
			</div>
		</div>
	);
};

export default TestimonialsSection;
