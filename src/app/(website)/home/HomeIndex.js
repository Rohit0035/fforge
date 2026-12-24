"use client";

import HerosectionNew from "@/components/website/HerosectionNew";
import AboutSection from "@/components/website/abouts/AboutSection";
import ServicesSection from "@/components/website/ServicesSection";
import IndustriesSection from "@/components/website/IndustriesSection";
import BusinessSolutions from "@/components/website/BusinessSolutions";
import TechnologySection from "@/components/website/TechnologySection";
import ResourcesSection from "@/components/website/ResourcesSection";
import ContactSection from "@/components/website/ContactSection";


const HomeIndex = () => {
  return (
    <>
      <HerosectionNew />
      <AboutSection />
      <ServicesSection />
      <IndustriesSection />
      {/* <BusinessSolutions/> */}
      {/* <TechnologySection/> */}
      <ResourcesSection />
      <ContactSection />
    </>
  );
};

export default HomeIndex;