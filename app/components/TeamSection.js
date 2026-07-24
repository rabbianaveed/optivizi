import React from 'react';
import { teamMembers } from '../static/About';

const TeamSection = () => {
  return (
    <section className="w-full bg-white py-8 sm:py-12 md:py-16 lg:py-10">
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 md:px-8 lg:px-0">
        
        {/* Main Container */}
        <div className="bg-[#F1F1F1] rounded-3xl md:rounded-[40px] p-6 sm:p-8 md:p-12 lg:p-16 xl:p-20">
          
          {/* Header */}
          <div className="text-center mb-8 sm:mb-12 md:mb-16 lg:mb-20">
            <div className="flex items-center justify-center gap-2 mb-4 sm:mb-6">
              <img 
                alt="Team Icon" 
                loading="lazy" 
                width="18" 
                height="19" 
                className="w-4 h-4 sm:w-5 sm:h-5"
                src="./new 22.svg"
              />
              <span className="text-[#565656] text-sm sm:text-base font-normal uppercase tracking-wide ">
                Team
              </span>
            </div>
            
            <h2 className=" text-[#030303] text-[24px] sm:text-[28px] md:text-[32px] lg:text-[38px] xl:text-[48px] font-semibold leading-[120%] text-gray-900  font-semibold leading-tight ">
              Small but <span className="italic font-normal font-serif">powerful team</span>
            </h2>
          </div>

          {/* Team Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
  {teamMembers.map((member, index) => (
    <div key={index} className="flex flex-col rounded-xl sm:rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
      
      <div className="w-full bg-gray-800 overflow-hidden">
        <img 
          alt={member.name} 
          loading="lazy"
          className="w-[348px] h-[522px] object-cover"
          src={member.image}
          srcSet="/person (1).webp"
        />
      </div>

      <div className="p-4 sm:p-6">
        <h3 className="text-gray-900 text-lg sm:text-xl font-semibold mb-1">
          {member.name}
        </h3>
        <p className="text-gray-600  lg:text-[20px] sm:text-base font-normal  font-ivy-journal ">
          {member.role}
        </p>
      </div>

    </div>
  ))}
</div>

        </div>
      </div>
    </section>
  );
};

export default TeamSection;