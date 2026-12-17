
"use client";

import React, { useLayoutEffect, useRef } from "react";
import Link from "next/link";
import { Container, Row, Col, Button } from "reactstrap";
import gsap from "gsap";

import {
  FaArrowRight,
  FaLaptopCode,
  FaBuilding,
  FaHospital,
  FaGraduationCap,
  FaShoppingCart,
  FaIndustry,
  FaCar,
  FaPlane,
  FaUtensils,
  FaTruck,
  FaBriefcase,
  FaFilm,
  FaNetworkWired,
  FaBolt,
  FaGem,
  FaSeedling,
  FaRocket,
  FaBalanceScale,
  FaHandHoldingHeart,
  FaFlask,
  FaUniversity,
  FaServer,
} from "react-icons/fa";

const industries = [
  {
    name: "Technology & Software",
    icon: FaLaptopCode,
    path: "/industries/technology-software/",
  },
  {
    name: "IT & IT-Enabled Services (ITeS)",
    icon: FaServer,
    path: "/industries/it-ites/",
  },
  {
    name: "Banking, Financial Services & Insurance",
    icon: FaUniversity,
    path: "/industries/banking-financial-services-insurance/",
  },
  {
    name: "Healthcare & Hospitals",
    icon: FaHospital,
    path: "/industries/healthcare-hospitals/",
  },
  {
    name: "Pharmaceuticals & Life Sciences",
    icon: FaFlask,
    path: "/industries/pharmaceuticals-life-sciences/",
  },
  {
    name: "Education & EdTech",
    icon: FaGraduationCap,
    path: "/industries/education-edtech/",
  },
  {
    name: "Ecommerce & Retail",
    icon: FaShoppingCart,
    path: "/industries/ecommerce-retail/",
  },
  {
    name: "Manufacturing & Industrial",
    icon: FaIndustry,
    path: "/industries/manufacturing-industrial/",
  },
  {
    name: "Real Estate & Construction",
    icon: FaBuilding,
    path: "/industries/real-estate-construction/",
  },
  {
    name: "Automotive & Mobility",
    icon: FaCar,
    path: "/industries/automotive-mobility/",
  },
  {
    name: "Travel, Tourism & Hospitality",
    icon: FaPlane,
    path: "/industries/travel-tourism-hospitality/",
  },
  {
    name: "Food & Beverage",
    icon: FaUtensils,
    path: "/industries/food-beverage/",
  },
  {
    name: "Logistics & Supply Chain",
    icon: FaTruck,
    path: "/industries/logistics-supply-chain/",
  },
  {
    name: "Professional & Consulting Services",
    icon: FaBriefcase,
    path: "/industries/professional-consulting-services/",
  },
  {
    name: "Media, Entertainment & Publishing",
    icon: FaFilm,
    path: "/industries/media-entertainment-publishing/",
  },
  {
    name: "Telecommunications",
    icon: FaNetworkWired,
    path: "/industries/telecommunications/",
  },
  {
    name: "Energy & Utilities",
    icon: FaBolt,
    path: "/industries/energy-utilities/",
  },
  {
    name: "Fashion, Beauty & Lifestyle",
    icon: FaGem,
    path: "/industries/fashion-beauty-lifestyle/",
  },
  {
    name: "Agriculture & Agritech",
    icon: FaSeedling,
    path: "/industries/agriculture-agritech/",
  },
  {
    name: "Startups & Emerging Businesses",
    icon: FaRocket,
    path: "/industries/startups-emerging-businesses/",
  },
  {
    name: "Legal & Compliance Services",
    icon: FaBalanceScale,
    path: "/industries/legal-compliance-services/",
  },
  {
    name: "Non-Profit & Social Enterprises",
    icon: FaHandHoldingHeart,
    path: "/industries/non-profit-social-enterprises/",
  },
];

const IndustryMarquee = ({ items, reverse = false, speed = 35 }) => {
  const trackRef = useRef(null);

  useLayoutEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const ctx = gsap.context(() => {
      const totalWidth = track.scrollWidth / 2;

      const animation = gsap.fromTo(
        track,
        {
          x: reverse ? -totalWidth : 0,
        },
        {
          x: reverse ? 0 : -totalWidth,
          duration: speed,
          ease: "none",
          repeat: -1,
        }
      );

      return () => animation.kill();
    }, track);

    return () => ctx.revert();
  }, [reverse, speed, items]);

  return (
    <div
      className="overflow-hidden py-2"
      style={{
        width: "100%",
      }}
    >
      <div
        ref={trackRef}
        className="d-flex align-items-center"
        style={{
          width: "max-content",
          gap: "16px",
          willChange: "transform",
        }}
      >
        {[...items, ...items].map((industry, index) => {
          const Icon = industry.icon;

          return (
            <Link
              key={`${industry.name}-${index}`}
              href={industry.path}
              className="text-decoration-none d-inline-flex align-items-center bg-light rounded-5 p-2 shadow-sm"
              style={{
                
              }}
            >
              <span
                className="d-flex align-items-center justify-content-center rounded-circle bg-primary text-white me-2"
                style={{
                  width: "40px",
                  height: "40px",
                  minWidth: "40px",
                  borderRadius: "50%",
                }}
              >
                <Icon size="22"/>
              </span>

              {industry.name}

              <FaArrowRight className="ms-1 text-success"/>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

const IndustriesSection = () => {
  const firstRow = industries.slice(0, 11);
  const secondRow = industries.slice(11, 22);

  return (
    <section
      className="py-5 overflow-hidden bg-white"
    >
      <Container fluid className="px-0">
          <Row className="align-items-center mb-4">
             <Col lg="8" className="mb-4 mb-lg-0 mx-auto text-center">
              <div className="d-inline-flex align-items-center gap-2 bg-light rounded-pill px-3 mb-2">
                <span className="text-warning">✦</span>
                <small className="fw-bold text-uppercase text-brand-gradient">
                  Industries We Empower
                </small>
              </div>
              <h2
                className="mb-2"
                style={{
                  color: "#09234B",
                  fontSize: "clamp(30px, 4vw, 46px)",
                  fontWeight: 800,
                  lineHeight: 1.2,
                  letterSpacing: "-1px",
                }}
              >
                Driving Growth Across{" "}
                <span style={{ color: "#0876C9" }}>
                  Industries
                </span>
              </h2>

              <p  className="mb-0 text-center">
                From emerging startups to established enterprises, we combine
                strategy, technology, and AI-powered marketing to help businesses
                innovate, compete, and grow.
              </p>
            </Col>
          </Row>

        <div className="">
          <IndustryMarquee
            items={firstRow}
            reverse={true}
            speed={40}
          />

          <div className="mt-2">
            <IndustryMarquee
              items={secondRow}
              reverse={false}
              speed={40}
            />
          </div>
        </div>


      </Container>
    </section>
  );
};

export default IndustriesSection;
