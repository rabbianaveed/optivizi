"use client"
import React from 'react'

import { portfolioData } from "../static/Portfolio";
import PortfolioSection from "../components/PortfolioSection2";
export default function Portfolio() {
     const firstSection = portfolioData[0];
return (
<>

 <PortfolioSection section={firstSection} />
</>

);
}