
"use client";

import React from "react";
import Link from "next/link";

import {
  Container,
  Row,
  Col,
  Card,
  CardBody,
  Badge,
} from "reactstrap";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

import {
  FaArrowRight,
  FaBookOpen,
  FaChartLine,
  FaBullseye,
  FaRobot,
  FaLightbulb,
} from "react-icons/fa";

const resourcesData = [
  {
    id: 1,
    category: "Digital Marketing",
    title: "The Modern Guide to Digital Marketing Growth",
    description:
      "Explore strategies that help businesses improve online visibility, attract customers, and generate sustainable growth.",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=900&auto=format&fit=crop&q=80",
    icon: FaChartLine,
    link: "/resources/digital-marketing-growth/",
  },
  {
    id: 2,
    category: "Lead Generation",
    title: "Build a High-Quality B2B Lead Generation Strategy",
    description:
      "Learn how to identify the right prospects, attract qualified leads, and build a stronger sales pipeline.",
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?w=900&auto=format&fit=crop&q=80",
    icon: FaBullseye,
    link: "/resources/b2b-lead-generation/",
  },
  {
    id: 3,
    category: "Artificial Intelligence",
    title: "How AI Is Transforming Modern Businesses",
    description:
      "Discover how AI-powered workflows and intelligent automation can simplify operations and improve productivity.",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=900&auto=format&fit=crop&q=80",
    icon: FaRobot,
    link: "/resources/ai-business-transformation/",
  },
  {
    id: 4,
    category: "Business Strategy",
    title: "A Smarter Approach to Business Scaling",
    description:
      "Understand the strategies, systems, and processes that help businesses expand and scale with confidence.",
    image:
      "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=900&auto=format&fit=crop&q=80",
    icon: FaLightbulb,
    link: "/resources/business-scaling/",
  },
  {
    id: 5,
    category: "Marketing Insights",
    title: "Turn Marketing Data into Business Decisions",
    description:
      "Make better marketing decisions by understanding performance metrics, analytics, and customer behavior.",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900&auto=format&fit=crop&q=80",
    icon: FaBookOpen,
    link: "/resources/marketing-analytics/",
  },
];

const ResourcesSection = () => {
  return (
    <section className="py-5 bg-white overflow-hidden">
      <Container className="">

        {/* Section Heading */}
        <Row className="align-items-end mb-4 mb-lg-5">
          <Col lg="8" data-aos="zoom-in">
            <Badge
              color="light"
              className="border text-brand-gradient rounded-pill px-3 py-2 mb-3"
            >
              KNOWLEDGE THAT MOVES YOU FORWARD
            </Badge>

            <h2 className="fw-bold text-dark mb-3">
              Insights, Ideas &
              <span className="text-primary"> Resources.</span>
            </h2>

            <p className=" text-secondary mb-0">
              Explore expert insights, practical guides, and fresh
              perspectives designed to help your business adapt,
              innovate, and grow.
            </p>
          </Col>

          <Col
            lg="4"
            className="text-lg-end mt-4 mt-lg-0"
            data-aos="zoom-in"
          >
            <Link
              href="/resources/"
              className="btn btn-primary rounded-pill px-4 py-3 fw-semibold"
            >
              Explore All Resources
              <FaArrowRight className="ms-2" />
            </Link>
          </Col>
        </Row>

        {/* Resources Swiper */}
        <div data-aos="zoom-in">
          <Swiper
            modules={[Navigation]}
            navigation
            loop
            speed={700}
            spaceBetween={20}
            slidesPerView={1}
            breakpoints={{
              576: {
                slidesPerView: 2,
                spaceBetween: 20,
              },
              768: {
                slidesPerView: 3,
                spaceBetween: 20,
              },
              992: {
                slidesPerView: 3,
                spaceBetween: 20,
              },
              1200: {
                slidesPerView: 4,
                spaceBetween: 20,
              },
            }}
            className=""
          >
            {resourcesData.map((item, index) => {
              const Icon = item.icon;

              return (
                <SwiperSlide key={item.id} className="h-auto">
                  <Card
                    className="h-100 border-0 rounded-4 bg-light shadow-sm"
                    data-aos="zoom-in"
                    data-aos-delay={index * 70}
                  >
                    <CardBody className="p-3 d-flex flex-column">

                      {/* Resource Image */}
                      <div className="ratio ratio-4x3 mb-4 overflow-hidden rounded-3">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-100 h-100 object-fit-cover rounded-3"
                          loading="lazy"
                        />
                      </div>

                      {/* Category */}
                      <div className="d-flex align-items-center gap-2 mb-3">
                        <span className="text-primary">
                          <Icon />
                        </span>

                        <span className="small fw-semibold text-primary">
                          {item.category}
                        </span>
                      </div>

                      {/* Title */}
                      <h5 className="fw-bold text-dark mb-3">
                        {item.title}
                      </h5>

                      {/* Description */}
                      <p className="text-secondary small mb-4">
                        {item.description}
                      </p>

                      {/* Read More */}
                      <div className="mt-auto pt-3 border-top">
                        <Link
                          href={item.link}
                          className="text-primary fw-semibold text-decoration-none d-inline-flex align-items-center"
                        >
                          Read More
                          <FaArrowRight className="ms-2" />
                        </Link>
                      </div>

                    </CardBody>
                  </Card>
                </SwiperSlide>
              );
            })}
          </Swiper>
        </div>

      </Container>
    </section>
  );
};

export default ResourcesSection;
