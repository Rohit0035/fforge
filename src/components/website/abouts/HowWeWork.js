
import React from "react";
import { Container, Row, Col } from "reactstrap";
import {
    FiSearch,
    FiTarget,
    FiZap,
    FiTrendingUp,
    FiArrowUpRight,
} from "react-icons/fi";

const stages = [
    {
        number: "01",
        label: "DISCOVER",
        title: "Understand Your Business",
        icon: FiSearch,
        text: "We explore your business, audience and goals to identify the right growth opportunities.",
        color: "#09234B",
        accent: "#4DA8FF",
    },
    {
        number: "02",
        label: "STRATEGISE",
        title: "Build the Right Strategy",
        icon: FiTarget,
        text: "We create a focused roadmap connecting marketing, technology and business objectives.",
        color: "#0B477D",
        accent: "#64C5FF",
    },
    {
        number: "03",
        label: "EXECUTE",
        title: "Turn Ideas Into Action",
        icon: FiZap,
        text: "We bring campaigns, digital experiences and intelligent solutions to life.",
        color: "#075B78",
        accent: "#57E0D0",
    },
    {
        number: "04",
        label: "OPTIMISE",
        title: "Measure and Grow",
        icon: FiTrendingUp,
        text: "We track performance, refine what works and identify new opportunities for growth.",
        color: "#173B60",
        accent: "#57E0D0",
    },
];

const HowWeWork = () => {
    return (
        <section className="py-5 bg-light position-relative overflow-hidden">
            <Container className="position-relative">

                {/* Section Heading */}
                <Row className="mb-4 align-items-end">
                    <Col xs="12" lg="8">
                        <span
                            className="badge rounded-pill px-3 py-2 mb-3 bg-brand-gradient text-white"
                           
                        >
                            HOW WE WORK
                        </span>

                        <h2 className="fw-bold text-dark mb-2">
                            A Smarter Approach to
                            <span className="d-block text-st">
                                Sustainable Business Growth.
                            </span>
                        </h2>

                        <p className="text-secondary mb-0 lh-lg">
                            From understanding your goals to optimising
                            performance, we follow a structured approach
                            that turns business opportunities into growth.
                        </p>
                    </Col>

                    <Col xs="12" lg="4" className="text-lg-end mt-3 mt-lg-0">
                        <span className="small fw-semibold text-secondary">
                            OUR FOUR-STEP GROWTH PROCESS
                        </span>
                    </Col>
                </Row>

                {/* Process Cards */}
                <Row className="g-3">
                    {stages.map((stage) => {
                        const Icon = stage.icon;

                        return (
                            <Col
                                xs="12"
                                sm="6"
                                lg="3"
                                key={stage.number}
                                data-aos="zoom-in"
                            >
                                <div
                                    className="position-relative overflow-hidden rounded-4 shadow h-100"
                                    style={{
                                        minHeight: "300px",
                                        background: stage.color,
                                    }}
                                >
                                    {/* Large Background Watermark Icon */}
                                    <Icon
                                        className="position-absolute"
                                        style={{
                                            right: "-20px",
                                            top: "75px",
                                            fontSize: "190px",
                                            color: "rgba(255,255,255,.07)",
                                            transform: "rotate(-12deg)",
                                            pointerEvents: "none",
                                        }}
                                    />

                                    {/* Card Content */}
                                    <div className="position-relative d-flex flex-column h-100 p-4 text-white">

                                        <div className="d-flex justify-content-between align-items-center mb-5">
                                            <span
                                                className="badge rounded-pill px-3 py-2 text-dark"
                                                style={{
                                                    background: stage.accent,
                                                }}
                                            >
                                                STEP {stage.number}
                                            </span>

                                            <div
                                                className="d-flex align-items-center justify-content-center rounded-3"
                                                style={{
                                                    width: "46px",
                                                    height: "46px",
                                                    color: stage.accent,
                                                    background: "rgba(255,255,255,.12)",
                                                    fontSize: "22px",
                                                }}
                                            >
                                                <Icon />
                                            </div>
                                        </div>

                                        <div className="mt-auto">
                                            <small
                                                className="fw-bold"
                                                style={{
                                                    color: stage.accent,
                                                    letterSpacing: "1.5px",
                                                }}
                                            >
                                                {stage.label}
                                            </small>

                                            <h4 className="fw-bold text-white mt-2 mb-3">
                                                {stage.title}
                                            </h4>

                                            <p
                                                className="small mb-4 lh-lg"
                                                style={{
                                                    color: "rgba(255,255,255,.75)",
                                                }}
                                            >
                                                {stage.text}
                                            </p>

                                        </div>
                                    </div>
                                </div>
                            </Col>
                        );
                    })}
                </Row>
            </Container>
        </section>
    );
};

export default HowWeWork;
