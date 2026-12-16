"use client";

import HerosectionNew from "@/components/website/HerosectionNew";
import AboutSection from "@/components/website/abouts/AboutSection";
import ServicesSection from "@/components/website/ServicesSection";
import IndustriesSection from "@/components/website/IndustriesSection";


const HomeIndex = () => {
  return (
    <>
      <HerosectionNew />
      <AboutSection/>
      <ServicesSection/>
      <IndustriesSection/>
    </>
  );
};

export default HomeIndex;