import React from "react";
import { Container, Row, Col } from "reactstrap";
import {
    FaBullseye,
    FaBrain,
    FaChartLine,
    FaArrowRight,
} from "react-icons/fa";

const defaultFeatures = [
    {
        eyebrow: "STRATEGY FIRST",
        title: "Business-Focused Strategy",
        description:
            "We align marketing and digital initiatives with your business goals, audience and industry requirements.",
    },
    {
        eyebrow: "INTELLIGENT INNOVATION",
        title: "Technology-Led Solutions",
        description:
            "We combine modern technology, AI capabilities and digital experiences to help businesses work smarter.",
    },
    {
        eyebrow: "PERFORMANCE MATTERS",
        title: "Measurable Business Growth",
        description:
            "We focus on meaningful performance indicators, continuous optimisation and sustainable business outcomes.",
    },
];

const featureIcons = [FaBullseye, FaBrain, FaChartLine];

const IndustryWhyChooseUs = ({ data }) => {
    const features =
        data?.whyChooseUs?.length > 0
            ? data.whyChooseUs
            : defaultFeatures;

    return (
        <section className="py-5 bg-white">
            <Container>
                <Row className="align-items-end gy-3 mb-5">
                    <Col lg={8} data-aos="zoom-in">
                        <span className="small fw-bold text-uppercase text-brand-gradient">
                            The FFORGE360 Advantage
                        </span>

                        <h2 className="fw-bold mt-2 mb-3">
                            Why Choose FFORGE360 for {data?.name}?
                        </h2>

                        <p className="text-secondary mb-0">
                            We bring together strategy, technology and marketing to
                            help industry businesses build a stronger path to growth.
                        </p>
                    </Col>

                    <Col lg={4} className="text-lg-end" data-aos="zoom-in">
                        <span className="fw-bold text-st">
                            Strategy · Technology · Growth
                        </span>
                    </Col>
                </Row>

                <Row className="g-4">
                    {features.map((item, index) => {
                        const Icon = featureIcons[index % featureIcons.length];

                        return (
                            <Col lg={4} key={index} data-aos="zoom-in">
                                <div
                                    className="h-100 rounded-4 p-4 p-lg-5"
                                    style={{
                                        background: index === 1 ? "#09234B" : "#F3F6FA",
                                        color: index === 1 ? "#FFFFFF" : "#09234B",
                                    }}
                                >
                                    <div className="d-flex justify-content-between align-items-center mb-5">
                                        <div
                                            className="rounded-3 p-3 bg-brand-gradient"
                                           
                                        >
                                            <Icon size={28} className="text-white" />
                                        </div>

                                        <span
                                            className="fw-bold fs-4"
                                            style={{
                                                color: index === 1 ? "rgba(255,255,255,.2)" : "#D5DFEA",
                                            }}
                                        >
                                            0{index + 1}
                                        </span>
                                    </div>

                                    <span
                                        className="small fw-bold text-info"
                                        
                                    >
                                        {item.eyebrow}
                                    </span>

                                    <h4 className="fw-bold mt-2 mb-3 text-st">
                                        {item.title}
                                    </h4>

                                    <p
                                        className="lh-lg mb-4"
                                        style={{
                                            color: index === 1 ? "rgba(255,255,255,.65)" : "#6C757D",
                                        }}
                                    >
                                        {item.description}
                                    </p>

                                    <span
                                        className="small fw-bold text-st"
                                        
                                    >
                                        Built Around Your Goals <FaArrowRight className="ms-1" />
                                    </span>
                                </div>
                            </Col>
                        );
                    })}
                </Row>
            </Container>
        </section>
    );
};

export default IndustryWhyChooseUs;