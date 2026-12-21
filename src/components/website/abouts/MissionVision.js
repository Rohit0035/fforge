
"use client";

import React, { useEffect, useRef } from "react";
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
    FaEye,
    FaCheckCircle,
    FaArrowRight,
    FaRocket,
    FaChartLine,
    FaLightbulb,
    FaGlobe,
} from "react-icons/fa";
import gsap from "gsap";

const MissionVision = () => {
    const sectionRef = useRef(null);
    const missionRef = useRef(null);
    const visionRef = useRef(null);
    const animatedRef = useRef(false);


    useEffect(() => {
        const section = sectionRef.current;
        const mission = missionRef.current;
        const vision = visionRef.current;

        if (!section || !mission || !vision) return;

        const ctx = gsap.context(() => {
            gsap.set([mission, vision], {
                opacity: 0,
                y: 35,
            });

            const observer = new IntersectionObserver(
                ([entry]) => {
                    if (!entry.isIntersecting || animatedRef.current) return;

                    animatedRef.current = true;

                    gsap.to(mission, {
                        opacity: 1,
                        y: 0,
                        duration: 0.8,
                        ease: "power3.out",
                    });

                    gsap.to(vision, {
                        opacity: 1,
                        y: 0,
                        duration: 0.8,
                        delay: 0.2,
                        ease: "power3.out",
                    });

                    observer.disconnect();
                },
                { threshold: 0.15 }
            );

            observer.observe(section);

            return () => observer.disconnect();
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={sectionRef}
            className="position-relative overflow-hidden py-5"
            style={{ background: "#F4F7FC" }}
        >
            {/* Background Decoration */}
            <div
                className="position-absolute top-0 start-0 rounded-circle"
                style={{
                    width: "350px",
                    height: "350px",
                    transform: "translate(-45%, -45%)",
                    background:
                        "radial-gradient(circle, rgba(8,118,201,.10), transparent 70%)",
                    pointerEvents: "none",
                }}
            />

            <div
                className="position-absolute bottom-0 end-0 rounded-circle"
                style={{
                    width: "400px",
                    height: "400px",
                    transform: "translate(40%, 40%)",
                    background:
                        "radial-gradient(circle, rgba(255,148,18,.09), transparent 70%)",
                    pointerEvents: "none",
                }}
            />

            <Container className="position-relative">
                {/* Section Heading */}
                <Row className="align-items-end justify-content-between mb-4">
                    <Col xs="12" lg="7" className="mb-3 mb-lg-0">
                        <Badge
                            pill
                            className="px-3 py-2 mb-3 text-uppercase fw-bold text-white"
                           
                        >
                            Our Purpose & Direction
                        </Badge>

                        <h2 className="fw-bold text-dark mb-0">
                            The Thinking Behind
                            <span className="d-block text-st">
                                Everything We Do.
                            </span>
                        </h2>
                    </Col>

                    <Col xs="12" lg="5">
                        <p className="text-secondary  mb-0">
                            We believe meaningful business growth happens when
                            strategy, technology and marketing work together.
                            Our mission and vision guide every idea, solution
                            and partnership we build.
                        </p>
                    </Col>
                </Row>

                {/* Mission & Vision Cards */}
                <Row className="g-4 align-items-stretch">
                    {/* Mission Card */}
                    <Col xs="12" lg="6">
                        <Card
                            innerRef={missionRef}
                            className="h-100 border-0 bg-dark-st rounded-4 overflow-hidden shadow-lg text-white"
                           
                        >
                            <CardBody className="p-4 p-xl-5 d-flex flex-column">
                                <div className="d-flex justify-content-between align-items-start mb-4">
                                    <div
                                        className="d-flex bg-brand-gradient p-2 align-items-center justify-content-center rounded-3 text-white shadow"
                                      
                                    >
                                        <FaBullseye size={27} />
                                    </div>

                                    <span
                                        className="fw-bold"
                                        style={{
                                            fontSize: "42px",
                                            color: "rgba(255,255,255,.12)",
                                            lineHeight: 1,
                                        }}
                                    >
                                        01
                                    </span>
                                </div>

                                <span
                                    className="small fw-bold text-uppercase mb-2  text-white">
                                    Our Mission
                                </span>

                                <h3 className="fw-bold text-white mb-3">
                                    Empowering Businesses to Grow with Purpose.
                                </h3>

                                <p
                                    className="mb-4 text-white"
                                    
                                >
                                    To help businesses unlock their potential
                                    through intelligent marketing, innovative
                                    technology and strategic thinking — turning
                                    ambitious goals into measurable progress.
                                </p>

                                <div className="mt-auto">
                                    <div className="d-flex align-items-center gap-2 mb-3">
                                        <FaCheckCircle className="text-st flex-shrink-0" />
                                        <span className="small text-white">
                                            Strategy-led business growth
                                        </span>
                                    </div>

                                    <div className="d-flex align-items-center gap-2 mb-3">
                                        <FaCheckCircle className="text-st flex-shrink-0" />
                                        <span className="small text-white">
                                            AI-powered marketing and technology
                                        </span>
                                    </div>

                                    <div className="d-flex align-items-center gap-2 mb-4">
                                        <FaCheckCircle className="text-st flex-shrink-0" />
                                        <span className="small text-white">
                                            Meaningful, measurable outcomes
                                        </span>
                                    </div>

                                    <div
                                        className="rounded-pill bg-brand-gradient"
                                        style={{
                                            width: "75px",
                                            height: "4px",
                                            
                                        }}
                                    />
                                </div>
                            </CardBody>
                        </Card>
                    </Col>

                    {/* Vision Card */}
                    <Col xs="12" lg="6">
                        <Card
                            innerRef={visionRef}
                            className="h-100 border-0 rounded-4 overflow-hidden shadow-lg bg-white"
                        >
                            <CardBody className="p-4 p-xl-5 d-flex flex-column">
                                <div className="d-flex justify-content-between align-items-start mb-4">
                                    <div
                                        className="d-flex align-items-center bg-brand-gradient p-2 justify-content-center rounded-3 text-white shadow"
                                       
                                    >
                                        <FaEye size={27} />
                                    </div>

                                    <span
                                        className="fw-bold"
                                        style={{
                                            fontSize: "42px",
                                            color: "rgba(9,35,75,.10)",
                                            lineHeight: 1,
                                        }}
                                    >
                                        02
                                    </span>
                                </div>

                                <span
                                    className="small fw-bold text-uppercase mb-2 text-st"
                                   
                                >
                                    Our Vision
                                </span>

                                <h3 className="fw-bold text-dark mb-3">
                                    Building a Smarter Future for Business Growth.
                                </h3>

                                <p className="text-secondary  mb-4">
                                    To become a trusted growth partner for
                                    ambitious businesses worldwide — shaping
                                    a future where strategy, creativity and
                                    intelligent technology create lasting
                                    business impact.
                                </p>

                                <div className="mt-auto">
                                    <div className="d-flex align-items-center gap-2 mb-3">
                                        <FaCheckCircle
                                            className="flex-shrink-0 text-st"
                                        />
                                        <span className="small fw-medium text-dark">
                                            A connected digital future
                                        </span>
                                    </div>

                                    <div className="d-flex align-items-center gap-2 mb-3">
                                        <FaCheckCircle
                                            className="flex-shrink-0 text-st"
                                        />
                                        <span className="small fw-medium text-dark">
                                            Innovation that creates opportunities
                                        </span>
                                    </div>

                                    <div className="d-flex align-items-center gap-2 mb-4">
                                        <FaCheckCircle
                                            className="flex-shrink-0 text-st"
                                        />
                                        <span className="small fw-medium text-dark">
                                            Sustainable, long-term growth
                                        </span>
                                    </div>

                                    <div
                                        className="rounded-pill"
                                       
                                    />
                                </div>
                            </CardBody>
                        </Card>
                    </Col>
                </Row>
            </Container>
        </section>
    );
};

export default MissionVision;
