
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
              className="text-decoration-none d-inline-flex align-items-center"
              style={{
                gap: "12px",
                padding: "15px 22px",
                backgroundColor: "#FFFFFF",
                border: "1px solid #E5EAF1",
                borderRadius: "50px",
                color: "#09234B",
                fontSize: "15px",
                fontWeight: 600,
                whiteSpace: "nowrap",
                boxShadow: "0 4px 16px rgba(9,35,75,0.05)",
                transition: "all 0.3s ease",
              }}
            >
              <span
                className="d-flex align-items-center justify-content-center"
                style={{
                  width: "34px",
                  height: "34px",
                  minWidth: "34px",
                  borderRadius: "50%",
                  backgroundColor: "#FFF3E3",
                  color: "#34bf55",
                  fontSize: "15px",
                }}
              >
                <Icon />
              </span>

              {industry.name}

              <FaArrowRight
                style={{
                  color: "#0876C9",
                  fontSize: "12px",
                  marginLeft: "3px",
                }}
              />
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
        <Container className="py-4">
          <Row className="align-items-center mb-4">
            <Col lg="8" className="mb-4 mb-lg-0">
              <div
                className="d-inline-flex align-items-center mb-3"
                style={{
                  gap: "9px",
                  color: "#34bf55",
                  fontSize: "13px",
                  fontWeight: 700,
                  letterSpacing: "1.5px",
                  textTransform: "uppercase",
                }}
              >
                <span
                  style={{
                    width: "28px",
                    height: "2px",
                    backgroundColor: "#34bf55",
                  }}
                />
                Industries We Empower
              </div>

              <h2
                className="mb-3"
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

              <p
                className="mb-0"
                style={{
                  color: "#64748B",
                  fontSize: "16px",
                  lineHeight: 1.8,
                  maxWidth: "680px",
                }}
              >
                From emerging startups to established enterprises, we combine
                strategy, technology, and AI-powered marketing to help businesses
                innovate, compete, and grow.
              </p>
            </Col>

            <Col lg="4" className="text-lg-end">
              <Button
                tag={Link}
                href="/industries/"
                className="border-0 rounded-pill px-4 py-3"
                style={{
                  backgroundColor: "#09234B",
                  color: "#FFFFFF",
                  fontSize: "14px",
                  fontWeight: 600,
                  boxShadow: "0 6px 18px rgba(9,35,75,0.12)",
                }}
              >
                Explore All Industries{" "}
                <FaArrowRight className="ms-2" />
              </Button>
            </Col>
          </Row>
        </Container>

        <div className="mt-3">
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
