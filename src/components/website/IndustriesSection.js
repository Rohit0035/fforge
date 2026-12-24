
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
    name: "IT Services & Consulting",
    icon: FaLaptopCode,
    path: "/industries/it-services-consulting/",
  },
  {
    name: "FinTech",
    icon: FaServer,
    path: "/industries/fintech/",
  },
  {
    name: "MarTech",
    icon: FaLaptopCode,
    path: "/industries/martech/",
  },
  {
    name: "Software & SaaS",
    icon: FaLaptopCode,
    path: "/industries/saas-software/",
  },
  {
    name: "Industrial Manufacturing",
    icon: FaIndustry,
    path: "/industries/industrial-manufacturing/",
  },
  {
    name: "Engineering & EPC",
    icon: FaBuilding,
    path: "/industries/engineering-epc/",
  },
  {
    name: "Industrial Automation",
    icon: FaServer,
    path: "/industries/industrial-automation/",
  },
  {
    name: "Machinery & Equipment",
    icon: FaIndustry,
    path: "/industries/machinery-equipment/",
  },
  {
    name: "Banking & Financial Services",
    icon: FaUniversity,
    path: "/industries/banking-financial-services/",
  },
  {
    name: "Insurance",
    icon: FaUniversity,
    path: "/industries/insurance/",
  },
  {
    name: "Healthcare & Life Sciences",
    icon: FaHospital,
    path: "/industries/healthcare-life-sciences/",
  },
  {
    name: "Pharmaceuticals",
    icon: FaFlask,
    path: "/industries/pharmaceuticals/",
  },
  {
    name: "Ecommerce & Digital Commerce",
    icon: FaShoppingCart,
    path: "/industries/ecommerce/",
  },
  {
    name: "Retail & Consumer Brands",
    icon: FaShoppingCart,
    path: "/industries/retail-consumer-brands/",
  },
  {
    name: "Real Estate & Property",
    icon: FaBuilding,
    path: "/industries/real-estate/",
  },
  {
    name: "Logistics & Supply Chain",
    icon: FaTruck,
    path: "/industries/logistics-supply-chain/",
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
