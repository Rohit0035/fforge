
"use client";

import React from "react";
import {
    Container,
    Row,
    Col,
    Card,
    CardBody,
    Badge,
} from "reactstrap";

import {
    FaBullseye,
    FaBrain,
    FaChartLine,
} from "react-icons/fa";

const WhyChooseUs = () => {
    const features = [
        {
            icon: FaBullseye,
            eyebrow: "STRATEGY FIRST",
            title: "Business-Focused Strategy",
            description:
                "Smart strategies aligned with your business goals and growth opportunities.",
        },
        {
            icon: FaBrain,
            eyebrow: "AI-POWERED",
            title: "Intelligent Solutions",
            description:
                "Combining AI and technology to create smarter digital experiences.",
        },
        {
            icon: FaChartLine,
            eyebrow: "GROWTH DRIVEN",
            title: "Performance That Matters",
            description:
                "Focused marketing and measurable outcomes for sustainable growth.",
        },
    ];

    return (
        <section className="position-relative overflow-hidden bg-white py-5">

            {/* Background Decoration */}
            <div
                className="position-absolute top-0 start-0 w-100 h-100 opacity-25"
                style={{
                    backgroundImage:
                        "radial-gradient(rgba(8,118,201,.15) 1px, transparent 1px)",
                    backgroundSize: "20px 20px",
                    pointerEvents: "none",
                }}
            />

            <Container className="position-relative">
                <Row className="align-items-center g-4">

                    {/* Video Column */}
                    <Col
                        xs="12"
                        md="5"
                        lg="5"
                        data-aos="zoom-in"
                    >
                        <div className="position-relative overflow-hidden rounded-4 shadow-lg">
                            <video
                                className="w-100 d-block"
                                src="/video/abt-vd.mp4"
                                autoPlay
                                muted
                                loop
                                playsInline
                                preload="auto"
                                style={{
                                    height: "480px",
                                    objectFit: "cover",
                                }}
                            />

                            {/* Video Overlay */}
                            <div
                                className="position-absolute bottom-0 start-0 w-100 p-4"
                                style={{
                                    background:
                                        "linear-gradient(0deg, rgba(9,35,75,.95), transparent)",
                                }}
                            >
                                <Badge
                                    pill
                                    className="px-3 py-2 mb-2 text-white"
                                    style={{
                                        background: "#0876C9",
                                    }}
                                >
                                    THE FFORGE360 APPROACH
                                </Badge>

                                <h3 className="fw-bold text-white mb-2">
                                    Growth Is Engineered.
                                    <span className="d-block text-st">
                                        Not Left to Chance.
                                    </span>
                                </h3>

                                <p className="small text-white mb-0">
                                    Strategy. Technology. Marketing. Growth.
                                </p>
                            </div>
                        </div>
                    </Col>

                    {/* Content Column */}
                    <Col
                        xs="12"
                        md="7"
                        lg="7"
                        data-aos="zoom-in"
                    >
                        {/* Section Heading */}
                        <div className="mb-3">
                            <Badge
                                pill
                                className="px-3 py-2 mb-3 fw-bold"

                            >
                                WHY CHOOSE FFORGE360
                            </Badge>

                            <h2 className="fw-bold text-dark mb-2">
                                More Than a Service Provider.
                                <span
                                    className="d-block text-st"
                                >
                                    Your Partner in Growth.
                                </span>
                            </h2>

                            <p className="text-secondary mb-0">
                                Growing a business takes more than individual
                                marketing activities. It takes the right
                                strategy, connected technology and consistent
                                execution. 
                            </p>
                        </div>

                        {/* Three Feature Cards */}
                        <Row className="g-3">
                            {features.map((feature) => {
                                const Icon = feature.icon;

                                return (
                                    <Col
                                        xs="12"
                                        sm="4"
                                        key={feature.title}
                                    >
                                        <Card
                                            className="h-100 border-0 rounded-4 shadow-sm"
                                            style={{
                                                background: "#F4F7FC",
                                            }}
                                        >
                                            <CardBody className="p-3 ">

                                                <div
                                                    className="d-flex bg-brand-gradient align-items-center justify-content-center rounded-3 text-white mb-3 shadow-sm"
                                                    style={{
                                                        width: "48px",
                                                        height: "48px",
                                                       
                                                    }}
                                                >
                                                    <Icon size={20} />
                                                </div>

                                                <div
                                                    className="small fw-normal mb-2"
                                                >
                                                    {feature.eyebrow}
                                                </div>

                                                <h5 className="h6 fw-bold text-dark mb-2">
                                                    {feature.title}
                                                </h5>

                                                <p className="small text-secondary mb-0 ">
                                                    {feature.description}
                                                </p>

                                            </CardBody>
                                        </Card>
                                    </Col>
                                );
                            })}
                        </Row>
                    </Col>
                </Row>
            </Container>
        </section>
    );
};

export default WhyChooseUs;
