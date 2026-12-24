
import React from "react";
import { Container, Row, Col, Button } from "reactstrap";
import Link from "next/link";
import {
    FaBullseye,
    FaLaptopCode,
    FaChartLine,
    FaLightbulb,
    FaArrowRight,
    FaCheckCircle,
} from "react-icons/fa";
import ContactForm from "../common/ContactForm";

const AboutSection = () => {
    const expertise = [
        {
            icon: <FaBullseye className="text-brand-gradient" />,
            title: "Business Strategy",
            description: "Strategic planning focused on sustainable business growth.",
        },
        {
            icon: <FaLaptopCode />,
            title: "Technology Solutions",
            description: "Modern digital solutions that simplify business operations.",
        },
        {
            icon: <FaChartLine />,
            title: "Digital Marketing",
            description: "Data-driven marketing that builds visibility and generates leads.",
        },
        {
            icon: <FaLightbulb />,
            title: "AI & Innovation",
            description: "Intelligent automation and innovative growth opportunities.",
        },
    ];

    return (
        <section className="py-5 bg-white overflow-hidden">
            <Container >
                <Row className="align-items-center g-4 g-lg-5">

                    {/* LEFT CONTENT */}
                    <Col lg="6">
                        <div className="pe-lg-4" data-aos="zoom-in">

                            <div className="d-inline-flex align-items-center gap-2 bg-light rounded-pill px-3 py-2 mb-3">
                                <span className="text-warning">✦</span>
                                <small className="fw-bold text-uppercase text-brand-gradient">
                                    About FFORGE360
                                </small>
                            </div>

                            <h2 className="fw-bold display-6 mb-3">
                                Engineering Ideas Into
                                <span className="d-block text-primary">
                                    Business Growth.
                                </span>
                            </h2>

                            <p className="text-secondary  mb-3">
                                FFORGE360 is an AI-powered marketing and business
                                growth partner helping businesses navigate the
                                digital landscape with confidence. We bring together
                                strategy, technology, marketing, and innovation to
                                create meaningful business outcomes.
                            </p>

                            <p className="text-secondary  mb-4">
                                From building a strong digital presence to improving
                                marketing performance and implementing smarter
                                technology, we help businesses turn challenges
                                into opportunities and ideas into measurable growth.
                            </p>

                            <div className="d-flex flex-column gap-2 mb-4">
                                <div className="d-flex align-items-center gap-2">
                                    <FaCheckCircle className="text-primary" />
                                    <span className="fw-medium">
                                        Strategy-driven business solutions
                                    </span>
                                </div>

                                <div className="d-flex align-items-center gap-2">
                                    <FaCheckCircle className="text-primary" />
                                    <span className="fw-medium">
                                        AI-powered technology and innovation
                                    </span>
                                </div>

                                <div className="d-flex align-items-center gap-2">
                                    <FaCheckCircle className="text-primary" />
                                    <span className="fw-medium">
                                        Performance-focused digital marketing
                                    </span>
                                </div>
                            </div>

                            <Button
                                tag={Link}
                                href="/about"
                                color="primary"
                                className="px-4 py-3 fw-semibold"
                            >
                                Discover Our Story
                                <FaArrowRight className="ms-2" />
                            </Button>

                        </div>
                    </Col>

                    {/* RIGHT CONTENT */}
                    <Col lg="6">
                        <div className="bg-light rounded-4 p-3 p-md-4" data-aos="zoom-in">

                            <div className="mb-4">
                                <small className="text-uppercase fw-bold text-primary">
                                    What Drives Us
                                </small>
                                <h3 className="fw-bold mt-2 mb-2">
                                    Four Pillars. One Growth Vision.
                                </h3>
                                <p className="text-secondary mb-0">
                                    Bringing every essential business growth
                                    element together under one approach.
                                </p>
                            </div>

                            <Row className="g-3">
                                {expertise.map((item, index) => (
                                    <Col xs="12" sm="6" key={index}>
                                        <div className="bg-white rounded-4 p-3 h-100 shadow-sm">
                                            <div className="d-inline-flex align-items-center justify-content-center bg-brand-gradient rounded-3 p-3 mb-3">
                                                {React.cloneElement(item.icon, {
                                                    size: 23,
                                                })}
                                            </div>

                                            <h5 className="fw-bold mb-2">
                                                {item.title}
                                            </h5>

                                            <p className="small text-secondary mb-0 ">
                                                {item.description}
                                            </p>
                                        </div>
                                    </Col>
                                ))}
                            </Row>

                            <div className="bg-primary text-white rounded-4 p-3 p-md-4 mt-3">
                                <h5 className="fw-bold mb-2 text-white">
                                    Forge Growth. Engineer Success.
                                </h5>
                                <p className="small mb-0 text-white">
                                    Your vision deserves a smarter strategy
                                    and a stronger digital future.
                                </p>
                            </div>

                        </div>
                    </Col>

                </Row>
            </Container>
        </section>
    );
};

export default AboutSection;
