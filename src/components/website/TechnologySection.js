
"use client";

import React from "react";
import Link from "next/link";

import { Container, Row, Col, Card, CardBody, Badge } from "reactstrap";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, FreeMode } from "swiper/modules";

import "swiper/css";

import {
    FaArrowRight,
    FaHubspot,
    FaUsers,
    FaBullhorn,
    FaChartBar,
    FaRobot,
    FaSearch,
    FaAd,
    FaShoppingCart,
    FaGlobe,
    FaCodeBranch,
} from "react-icons/fa";

const technologyData = [
    {
        id: 1,
        title: "CRM Platforms",
        description:
            "Manage customer relationships and build a connected sales ecosystem.",
        icon: FaHubspot,
        tags: ["HubSpot", "Salesforce", "Zoho CRM", "Dynamics 365"],
    },
    {
        id: 2,
        title: "Sales Intelligence",
        description:
            "Discover prospects, enrich contact data, and identify sales opportunities.",
        icon: FaUsers,
        tags: ["Apollo.io", "ZoomInfo", "Lusha", "Prospect Research"],
    },
    {
        id: 3,
        title: "Marketing Automation",
        description:
            "Automate campaigns and create smarter customer engagement journeys.",
        icon: FaBullhorn,
        tags: [
            "HubSpot Marketing Hub",
            "Marketo",
            "Zoho Campaigns",
            "Campaign Workflows",
        ],
    },
    {
        id: 4,
        title: "Analytics",
        description:
            "Convert business data into measurable insights and smarter decisions.",
        icon: FaChartBar,
        tags: [
            "Google Analytics 4",
            "Looker Studio",
            "Zoho Analytics",
            "Performance Reporting",
        ],
    },
    {
        id: 5,
        title: "AI Technology",
        description:
            "Integrate intelligent systems and AI-powered workflows into business.",
        icon: FaRobot,
        tags: [
            "AI Agents",
            "Large Language Models",
            "AI Workflows",
            "AI Content Systems",
        ],
    },
    {
        id: 6,
        title: "SEO Platforms",
        description:
            "Strengthen organic visibility and improve search performance.",
        icon: FaSearch,
        tags: [
            "SEMrush",
            "Search Atlas",
            "Google Search Console",
            "SEO Optimization",
        ],
    },
    {
        id: 7,
        title: "Advertising Platforms",
        description:
            "Reach relevant audiences through performance-driven advertising.",
        icon: FaAd,
        tags: [
            "Google Ads",
            "LinkedIn Ads",
            "Meta Ads",
            "Campaign Optimization",
        ],
    },
    {
        id: 8,
        title: "Ecommerce Platforms",
        description:
            "Build scalable ecommerce experiences and grow digital commerce.",
        icon: FaShoppingCart,
        tags: ["Shopify", "WooCommerce", "Magento", "BigCommerce"],
    },
    {
        id: 9,
        title: "CMS Platforms",
        description:
            "Create and manage flexible digital experiences and website content.",
        icon: FaGlobe,
        tags: ["WordPress", "Webflow", "Headless CMS", "Content Management"],
    },
    {
        id: 10,
        title: "Integration & Automation",
        description:
            "Connect applications, synchronize data, and simplify business operations.",
        icon: FaCodeBranch,
        tags: [
            "API Integrations",
            "Workflow Automation",
            "Data Synchronization",
            "System Integration",
        ],
    },
];

const TechnologyCard = ({ item }) => {
    const Icon = item.icon;

    return (
        <Card className="h-100 border-0 rounded-4 shadow-sm">
            <CardBody className="p-4 d-flex flex-column">
                <div className="d-flex align-items-center justify-content-between mb-4">
                    <Badge
                        color="light"
                        className="text-secondary rounded-pill px-3 py-2"
                    >
                        TECHNOLOGY / {String(item.id).padStart(2, "0")}
                    </Badge>

                    <span className="bg-brand-gradient text-white rounded-3 p-3 fs-4">
                        <Icon />
                    </span>
                </div>

                <h5 className="fw-bold text-dark mb-2">
                    {item.title}
                </h5>

                <p className="text-secondary mb-2">
                    {item.description}
                </p>

                <div className="d-flex flex-wrap gap-2 mt-auto">
                    {item.tags.map((tag) => (
                        <Badge
                            key={tag}
                            color="light"
                            className="border text-secondary rounded-pill px-3 py-2 fw-normal"
                        >
                            {tag}
                        </Badge>
                    ))}
                </div>

                <div className="d-flex align-items-center justify-content-between border-top pt-3 mt-4">
                    <span className="small fw-semibold text-primary">
                        Know More
                    </span>
                    <FaArrowRight className="text-primary" />
                </div>
            </CardBody>
        </Card>
    );
};

const TechnologySection = () => {
    const firstRow = technologyData.slice(0, 5);
    const secondRow = technologyData.slice(5, 10);

    const renderMarquee = (items, reverse = false) => {
        // Duplicate slides to keep the continuous marquee populated.
        const duplicatedItems = [...items, ...items, ...items];

        return (
            <Swiper
                modules={[Autoplay, FreeMode]}
                loop={true}
                speed={6000}
                slidesPerView={1}
                spaceBetween={20}
                freeMode={{
                    enabled: true,
                    momentum: false,
                }}
                autoplay={{
                    delay: 0,
                    disableOnInteraction: false,
                    pauseOnMouseEnter: true,
                    reverseDirection: reverse,
                }}
                allowTouchMove={true}
                breakpoints={{
                    576: {
                        slidesPerView: 2,
                        spaceBetween: 20,
                    },
                    768: {
                        slidesPerView: 2,
                        spaceBetween: 24,
                    },
                    992: {
                        slidesPerView: 3,
                        spaceBetween: 24,
                    },
                    1200: {
                        slidesPerView: 4,
                        spaceBetween: 24,
                    },
                }}
                className="fforge-tech-marquee-swiper pb-2"
            >
                {duplicatedItems.map((item, index) => (
                    <SwiperSlide
                        key={`${item.id}-${index}`}
                        className="h-auto"
                    >
                        <TechnologyCard item={item} />
                    </SwiperSlide>
                ))}
            </Swiper>
        );
    };

    return (
        <section className="py-5 bg-light overflow-hidden">
            <Container className="">

                <Row className="align-items-end mb-4">
                    <Col lg="8" data-aos="zoom-in" className="text-center mx-auto">
                        <Badge
                            color="light"
                            className="border text-primary rounded-pill px-3 py-2 mb-2"
                        >
                            OUR TECHNOLOGY ECOSYSTEM
                        </Badge>

                        <h2 className="fw-bold text-dark mb-2">
                            Technology That
                            <span className="text-st">
                                {" "}Moves Business Forward.
                            </span>
                        </h2>

                        <p className="text-secondary mb-0">
                            Explore the platforms, intelligent tools, and connected
                            systems that power modern marketing, automation, analytics,
                            and business growth.
                        </p>
                    </Col>

                </Row>
                {/* First Marquee: Left to Right */}
                <div className="mb-4" data-aos="zoom-in">
                    {renderMarquee(firstRow, true)}
                </div>

                {/* Second Marquee: Right to Left */}
                <div data-aos="zoom-in">
                    {renderMarquee(secondRow, false)}
                </div>

            </Container>
        </section>
    );
};

export default TechnologySection;
