"use client";

import CategorySection from "@/components/website/CategorySection";
import HeroImageSlider from "@/components/website/HeroImageSlider";
import HeroSection from "@/components/website/HeroSection";
import ProductList from "@/components/website/ProductList";
import ProductListThree from "@/components/website/ProductListThree";
import ProductListTwo from "@/components/website/ProductListTwo";
import { Container } from "reactstrap";
import AdBanner from "@/components/website/common/AdBanner";
import AdImg from "@/assets/images/ads-banner-1.jpg";
import AdImgOne from "@/assets/images/ads-2.jpg";
import VendorsSection from "@/components/website/common/VendorsSection";
import CTASection from "@/components/website/common/CTASection";
import ConsultationSection from "@/components/website/common/ConsultationSection";
import ITServices from "@/components/website/common/ITServices";
import AdBannerOne from "@/components/website/common/AdBannerOne";
import HerosectionNew from "@/components/website/HerosectionNew";
import AboutSection from "@/components/website/abouts/AboutSection";


const HomeIndex = () => {
  return (
    <>
      <HerosectionNew />
      <AboutSection/>
    </>
  );
};

export default HomeIndex;