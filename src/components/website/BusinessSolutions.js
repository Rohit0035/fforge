
"use client";

import React from "react";
import Link from "next/link";

import {
  Container,
  Row,
  Col,
  Card,
  CardBody,
  Button,
  Badge,
} from "reactstrap";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

import {
  FaArrowRight,
  FaBullseye,
  FaChartLine,
  FaCogs,
  FaLaptopCode,
  FaSearch,
  FaUsers,
  FaShoppingCart,
  FaBuilding,
  FaRocket,
  FaGlobe,
  FaCheckCircle,
} from "react-icons/fa";

const solutions = [
  {
    id: "01",
    title: "Lead Generation & Demand Generation",
    subtitle: "Attract. Engage. Convert.",
    description:
      "Generate qualified leads, build market demand, and create predictable sales pipelines with strategic B2B lead generation and demand generation.",
    icon: FaBullseye,
    link: "/solutions/lead-generation-demand-generation/",
    color: "light",
    features: [
      "B2B Lead Generation",
      "Qualified Lead Generation",
      "Inbound Lead Generation",
      "B2B Demand Generation",
      "Pipeline Generation",
    ],
  },
  {
    id: "02",
    title: "Marketing Transformation",
    subtitle: "Transform. Automate. Optimize.",
    description:
      "Modernize your marketing ecosystem through connected operations, intelligent automation, integrated CRM, and performance-driven processes.",
    icon: FaCogs,
    link: "/solutions/marketing-transformation/",
    color: "light",
    features: [
      "Marketing Operations",
      "Marketing Automation",
      "CRM Transformation",
      "Marketing Data Integration",
      "Marketing Performance",
    ],
  },
  {
    id: "03",
    title: "Digital Transformation",
    subtitle: "Innovate. Integrate. Accelerate.",
    description:
      "Bring your business technology together with AI adoption, workflow automation, and optimized digital processes.",
    icon: FaLaptopCode,
    link: "/solutions/digital-transformation/",
    color: "light",
    features: [
      "AI Adoption",
      "Business Technology Integration",
      "Workflow Automation",
      "Digital Process Optimization",
      "Marketing Data Integration",
    ],
  },
  {
    id: "04",
    title: "Website Growth",
    subtitle: "Attract. Engage. Convert.",
    description:
      "Turn your website into a growth engine with better organic traffic, improved user experiences, and conversion-focused optimization.",
    icon: FaGlobe,
    link: "/solutions/website-growth/",
    color: "light",
    features: [
      "Website Traffic Growth",
      "Website Conversion Growth",
      "Website UX Improvement",
      "Website Performance",
      "Website Lead Generation",
    ],
  },
  {
    id: "05",
    title: "SEO & AI Visibility",
    subtitle: "Get Found. Get Recognized.",
    description:
      "Strengthen your search presence across traditional search engines and AI-powered discovery platforms.",
    icon: FaSearch,
    link: "/solutions/seo-ai-visibility/",
    color: "light",
    features: [
      "Organic Search Growth",
      "AI Search Visibility",
      "Generative Engine Optimization",
      "Answer Engine Optimization",
      "AI Brand Visibility",
    ],
  },
  {
    id: "06",
    title: "Sales Pipeline Growth",
    subtitle: "Align. Nurture. Close.",
    description:
      "Build stronger sales pipelines through intelligent lead management, sales intelligence, and better marketing-to-sales alignment.",
    icon: FaChartLine,
    link: "/solutions/sales-pipeline-growth/",
    color: "light",
    features: [
      "Sales Pipeline Development",
      "Lead Scoring",
      "Lead Nurturing",
      "Sales Intelligence",
      "Sales Alignment",
    ],
  },
  {
    id: "07",
    title: "Customer Acquisition & Ecommerce Growth",
    subtitle: "Acquire. Retain. Grow.",
    description:
      "Acquire profitable customers, optimize acquisition costs, and increase ecommerce revenue through conversion and retention strategies.",
    icon: FaShoppingCart,
    link: "/solutions/customer-acquisition-ecommerce-growth/",
    color: "light",
    features: [
      "Acquisition Strategy",
      "CAC Optimization",
      "Multichannel Acquisition",
      "Ecommerce Revenue Growth",
      "Ecommerce CRO",
    ],
  },
  {
    id: "08",
    title: "Real Estate Lead Generation",
    subtitle: "Reach Buyers. Generate Demand.",
    description:
      "Help real estate developers and property brands attract high-intent buyers through targeted campaigns and property-focused marketing.",
    icon: FaBuilding,
    link: "/solutions/real-estate-lead-generation/",
    color: "light",
    features: [
      "Developer Lead Generation",
      "Luxury Property Leads",
      "Commercial Property Marketing",
      "Residential Property Marketing",
      "Real Estate SEO",
    ],
  },
  {
    id: "09",
    title: "Product Launch & International Expansion",
    subtitle: "Launch. Enter. Expand.",
    description:
      "Position products for success and enter new markets with research-led launch strategies and international go-to-market planning.",
    icon: FaRocket,
    link: "/solutions/product-launch-international-expansion/",
    color: "light",
    features: [
      "Product Positioning",
      "Product Launch Strategy",
      "Launch Campaigns",
      "International Market Research",
      "International GTM",
    ],
  },
  {
    id: "10",
    title: "Brand Authority & Business Scaling",
    subtitle: "Build Authority. Scale Growth.",
    description:
      "Strengthen brand credibility, establish market authority, and unlock new revenue opportunities through strategic business expansion.",
    icon: FaUsers,
    link: "/solutions/brand-authority-business-scaling/",
    color: "light",
    features: [
      "Brand Awareness",
      "Thought Leadership",
      "Brand Reputation",
      "Revenue Growth",
      "Market Expansion",
    ],
  },
];

const BusinessSolutions = () => {
  return (
    <section className="py-5 bg-primary overflow-hidden rounded-bottom-5 rounded-top-5">
      <Container className="">

        {/* Section Heading */}
        <Row className="align-items-end mb-5">
          <Col
            lg="8"
            className="mb-4 mb-lg-0 mx-auto text-center"
            data-aos="zoom-in"
          >
            <div className=" gap-2 text-white fw-bold text-uppercase small mb-2">
              <span className="border-top border-warning border-2" />
              Business Solutions
            </div>

            <h2 className="fw-bold text-white mb-2">
              Solutions That Move Your Business
              <span className="text-st"> Forward.</span>
            </h2>

            <p className="text-white mb-0 ">
              From lead generation and marketing transformation to AI
              visibility, customer acquisition, and business scaling,
              we combine strategy, technology, and execution to drive
              measurable business growth.
            </p>
          </Col>
        </Row>

        {/* Swiper Solutions */}
        <div data-aos="zoom-in">
          <Swiper
            modules={[Navigation]}
            navigation={true}
            loop={true}
            speed={700}
            spaceBetween={20}
            slidesPerView={1}
            breakpoints={{
              576: {
                slidesPerView: 2,
                spaceBetween: 20,
              },
              992: {
                slidesPerView: 3,
                spaceBetween: 24,
              },
              1200: {
                slidesPerView: 3,
                spaceBetween: 24,
              },
            }}
            className="pb-5"
          >
            {solutions.map((item, index) => {
              const Icon = item.icon;
              const iconColor =
                item.color === "warning" ? "warning" : "primary";

              return (
                <SwiperSlide key={item.id} className="h-auto">
                  <Card
                    className="h-100 border-0 rounded-4 shadow-sm bg-light"
                    data-aos="zoom-in"
                    data-aos-delay={index * 50}
                  >
                    <CardBody className="p-4 d-flex flex-column">

                      {/* Icon and Number */}
                      <div className="d-flex align-items-center justify-content-between mb-4">
                        <div className="bg-brand-gradient rounded-4 shadow-sm p-3">
                          <Icon
                            className="text-white"
                            size={27}
                          />
                        </div>

                        <span className="text-secondary fw-bold small">
                          {item.id}
                        </span>
                      </div>

                      {/* Title and Description */}
                      <div className="mb-3">
                        <div
                          className={`text-${iconColor} fw-bold text-uppercase small mb-2`}
                        >
                          {item.subtitle}
                        </div>

                        <h5 className="text-dark fw-bold mb-3">
                          {item.title}
                        </h5>

                        <p className="text-secondary small lh-lg mb-0">
                          {item.description}
                        </p>
                      </div>

                      {/* Five Subservice Tags */}
                      <div className="d-flex flex-wrap gap-2 mt-2 mb-4">
                        {item.features.map((feature) => (
                          <Badge
                            key={feature}
                            color="white"
                            className="text-secondary border rounded-pill fw-normal px-3 py-2 text-start"
                          >
                            <FaCheckCircle
                              className={`me-1 text-${iconColor}`}
                            />
                            {feature}
                          </Badge>
                        ))}
                      </div>

                      {/* Discover Solution */}
                      <div className="mt-auto pt-2">
                        <Link
                          href={item.link}
                          className="text-decoration-none text-dark fw-bold d-inline-flex align-items-center gap-2"
                        >
                          Discover Solution
                          <FaArrowRight className="text-primary" />
                        </Link>
                      </div>

                    </CardBody>
                  </Card>
                </SwiperSlide>
              );
            })}
          </Swiper>
        </div>

        {/* Bottom CTA */}
        <Row className="mt-4" data-aos="zoom-in">
          <Col>
            <Card className="border-0 rounded-4 bg-brand-gradient text-white overflow-hidden">
              <CardBody className="p-4 p-lg-5">
                <Row className="align-items-center">
                  <Col lg="8" className="mb-4 mb-lg-0">
                    <Badge
                      color="light"
                      className="text-st rounded-pill px-3 py-2 mb-3"
                    >
                      FORGE YOUR NEXT GROWTH OPPORTUNITY
                    </Badge>

                    <h3 className="fw-bold mb-2 text-white">
                      Ready to Take Your Business Further?
                    </h3>

                    <p className="text-white mb-0">
                      Let's build the right strategy, technology, and
                      growth roadmap for your business.
                    </p>
                  </Col>

                  <Col lg="4" className="text-lg-end">
                    <Button
                      tag={Link}
                      href="/contact/"
                      color="light"
                      className="rounded-pill px-4 py-3 fw-bold"
                    >
                      Let's Talk Business
                      <FaArrowRight className="ms-2" />
                    </Button>
                  </Col>
                </Row>
              </CardBody>
            </Card>
          </Col>
        </Row>

      </Container>
    </section>
  );
};

export default BusinessSolutions;
