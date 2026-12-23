
"use client";

import React from "react";
import Link from "next/link";

import { Container, Row, Col, Card, CardBody, Button } from "reactstrap";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

import {
    FaLaptopCode,
    FaIndustry,
    FaUniversity,
    FaShoppingBag,
    FaArrowRight,
    FaBullseye,
    FaChartLine,
    FaLightbulb,
} from "react-icons/fa";

import { industryMenuGroups } from "@/data/industriesData";

const categoryIcons = [
    FaLaptopCode,
    FaIndustry,
    FaUniversity,
    FaShoppingBag,
];

const categoryDescriptions = [
    "Technology, software, AI and digital innovation businesses.",
    "Manufacturing, engineering and industrial organisations.",
    "Financial services, healthcare and education sectors.",
    "Commerce, retail and professional business services.",
];

const advantages = [
    {
        icon: FaBullseye,
        title: "Industry-Focused Strategy",
        description:
            "Strategies designed around your industry, business objectives and target audience.",
    },
    {
        icon: FaLightbulb,
        title: "Technology-Led Solutions",
        description:
            "Combining modern technology, AI and marketing to create smarter business solutions.",
    },
    {
        icon: FaChartLine,
        title: "Growth That Matters",
        description:
            "Focused on improving visibility, generating leads and building sustainable growth.",
    },
];

const IndustriesPage = () => {
    return (
        <>
            {/* HERO */}
            <section className="bg-dark-st py-5 rounded-bottom-5 text-center">
                <Container className="">
                    <Row className="align-items-center">
                        <Col lg={8} className="mx-auto">
                            <span className="bg-brand-gradient badge px-3 py-2 rounded-pill small fw-semibold text-uppercase">
                                Industries We Serve
                            </span>
                            <h2 className="fw-bold mt-3 mb-3 text-white">
                                Industry Expertise for
                                <span className="text-st">
                                    {" "}Business Growth
                                </span>
                            </h2>
                            <p className=" text-white mb-2">
                                We help businesses across industries grow
                                through strategic marketing, modern technology
                                and AI-powered digital solutions.
                            </p>
                        </Col>
                    </Row>
                </Container>
            </section>

            {/* INDUSTRY CATEGORIES */}

            <section className="py-5 bg-light">
                <Container >
                    <Row className="align-items-end mb-3">
                        <Col lg={7} className="mx-auto text-center">
                            <div className="text-enter gap-2 mb-2">
                                <span className="text-brand-gradient  small fw-semibold">
                                    OUR EXPERTISE
                                </span>
                            </div>

                            <h2 className="fw-bold mb-2">
                                Solutions Across
                                <span className="text-primary"> Every Industry.</span>
                            </h2>

                            <p className="text-secondary  mb-0">
                                We bring industry-specific expertise and innovative
                                solutions.
                            </p>
                        </Col>

                    </Row>

                    {/* Industry Slider */}
                    <Swiper
                        modules={[Navigation]}
                        navigation
                        spaceBetween={20}
                        slidesPerView={1}
                        breakpoints={{
                            576: { slidesPerView: 2 },
                            992: { slidesPerView: 3 },
                            1200: { slidesPerView: 4 },
                        }}
                        className="pb-4"
                    >
                        {industryMenuGroups.map((group, index) => {
                            const Icon = categoryIcons[index];

                            return (
                                <SwiperSlide key={group.title} className="h-auto">
                                    <Card className="h-100 border-0 shadow-sm rounded-4 overflow-hidden">

                                        <CardBody className="p-4 d-flex flex-column">

                                            <div className="d-flex justify-content-between align-items-center mb-4">
                                                <span className="text-primary fw-bold small">
                                                    INDUSTRY / {String(index + 1).padStart(2, "0")}
                                                </span>

                                                <span className="bg-brand-gradient text-white rounded-2 p-2" >
                                                    <Icon size={22} className="" />
                                                </span>
                                            </div>

                                            <h5 className="fw-bold mb-3">
                                                {group.title}
                                            </h5>
                                            <p className="text-secondary small mb-4">
                                                {categoryDescriptions[index]}
                                            </p>

                                            <div className="mt-auto">

                                                <div className="border-top pt-3 d-flex align-items-center justify-content-between">
                                                    <div>

                                                        <span className="text-secondary small">
                                                            Industry Segments
                                                        </span>
                                                    </div>

                                                    <span className="rounded-circle bg-brand-gradient text-white p-3">
                                                        <i className="bi bi-arrow-up-right fs-5"></i>
                                                    </span>
                                                </div>
                                            </div>
                                        </CardBody>
                                    </Card>
                                </SwiperSlide>
                            );
                        })}
                    </Swiper>

                    {/* Bottom Information */}
                    <Row className="align-items-center mt-4 pt-4 border-top">
                        <Col md={7}>
                            <p className="text-secondary mb-0">
                                <i className="bi bi-check-circle-fill text-primary me-2"></i>
                                Industry-focused expertise. Tailored business solutions.
                            </p>
                        </Col>

                        <Col md={5} className="text-md-end mt-3 mt-md-0">
                            <span className="text-primary fw-semibold">
                                Discover Our Capabilities
                                <i className="bi bi-arrow-right ms-2"></i>
                            </span>
                        </Col>
                    </Row>

                </Container>
            </section>


            {/* INDUSTRY LISTING SLIDERS */}
            <section className="pt-5 pb-3 bg-info-subtle rounded-bottom-5 rounded-top-5">
                <Container>
                    <Row className="mb-3 text-center">
                        <Col lg={8} className="mx-auto">
                            <span className="text-brand-gradient small bg-light rounded-pill py-2 px-3 fw-semibold text-uppercase">
                                Explore Our Industries
                            </span>

                            <h2 className="fw-bold mt-2 mb-2">
                                Solutions Across Different Industries
                            </h2>

                            <p className="text-secondary mb-0">
                                Discover how our marketing and technology
                                solutions support businesses in different
                                industries.
                            </p>
                        </Col>
                    </Row>

                    {industryMenuGroups.map((group, index) => {
                        const Icon = categoryIcons[index];

                        return (
                            <div key={group.title} className="mb-5">
                                <Row className="align-items-center mb-4">
                                    <Col>
                                        <div className="d-flex align-items-center gap-3">
                                            <div>
                                                <h4 className="fw-bold mb-1">
                                                    {group.title}
                                                </h4>

                                                <p className="text-secondary small mb-0">
                                                    Explore our expertise in {group.title.toLowerCase()}.
                                                </p>
                                            </div>
                                        </div>
                                    </Col>
                                </Row>

                                <Swiper
                                    modules={[Navigation, Autoplay]}
                                    navigation
                                    autoplay={{
                                        delay: 2500,
                                        disableOnInteraction: false,
                                        pauseOnMouseEnter: true,
                                    }}
                                    loop={true}
                                    spaceBetween={20}
                                    slidesPerView={1}
                                    breakpoints={{
                                        576: {
                                            slidesPerView: 2,
                                        },
                                        768: {
                                            slidesPerView: 3,
                                        },
                                        1200: {
                                            slidesPerView: 4,
                                        },
                                    }}
                                >
                                    {group.items.map((item) => (
                                        <SwiperSlide
                                            key={item.slug}
                                            className="h-auto"
                                        >
                                            <div className="border-bottom border-info border-3 h-100 border-0 rounded-4 shadow-sm">
                                                <Card className="h-100 border-0 rounded-4">
                                                    <CardBody className="p-4 d-flex flex-column">
                                                        <h5 className="fw-bold mb-3">
                                                            {item.label}
                                                        </h5>

                                                        <p className="text-secondary small mb-4">
                                                            Industry-focused
                                                            marketing, technology
                                                            and business growth
                                                            solutions.
                                                        </p>

                                                        <div className="mt-auto">
                                                            <Link
                                                                href={`/industries/${item.slug}/`}
                                                                className="text-primary fw-semibold text-decoration-none"
                                                            >
                                                                Explore Industry
                                                                <FaArrowRight className="ms-2" />
                                                            </Link>
                                                        </div>
                                                    </CardBody>
                                                </Card>
                                            </div>

                                        </SwiperSlide>
                                    ))}
                                </Swiper>
                            </div>
                        );
                    })}
                </Container>
            </section>

        </>
    );
};

export default IndustriesPage;
