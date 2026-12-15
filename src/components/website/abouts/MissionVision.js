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
    FaArrowRight,
    FaCheckCircle,
    FaRocket,
} from "react-icons/fa";
import gsap from "gsap";

const MissionVision = () => {
    const sectionRef = useRef(null);
    const missionRef = useRef(null);
    const visionRef = useRef(null);
    const centerRef = useRef(null);
    const animatedRef = useRef(false);

    const primaryGradient =
        "linear-gradient(135deg, #00152f 0%, #003b9b 38%, #0878f9 72%, #00c8ff 100%)";

    useEffect(() => {
        const section = sectionRef.current;
        const mission = missionRef.current;
        const vision = visionRef.current;
        const center = centerRef.current;

        if (!section || !mission || !vision || !center) return;

        const ctx = gsap.context(() => {
            gsap.set([mission, vision, center], {
                opacity: 0,
                y: 40,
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

                    gsap.to(center, {
                        opacity: 1,
                        y: 0,
                        duration: 0.8,
                        delay: 0.15,
                        ease: "power3.out",
                        onComplete: () => {
                            gsap.to(center, {
                                y: -7,
                                duration: 2.5,
                                ease: "sine.inOut",
                                repeat: -1,
                                yoyo: true,
                            });
                        },
                    });

                    gsap.to(vision, {
                        opacity: 1,
                        y: 0,
                        duration: 0.8,
                        delay: 0.3,
                        ease: "power3.out",
                    });

                    observer.disconnect();
                },
                {
                    threshold: 0.2,
                }
            );

            observer.observe(section);

            return () => observer.disconnect();
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={sectionRef}
            className="position-relative overflow-hidden bg-light py-4"
        >
            <div
                className="position-absolute top-0 start-0 rounded-circle"
                style={{
                    width: "420px",
                    height: "420px",
                    transform: "translate(-50%, -50%)",
                    background:
                        "radial-gradient(circle, rgba(8,120,249,.08), transparent 70%)",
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
                        "radial-gradient(circle, rgba(0,200,255,.07), transparent 70%)",
                    pointerEvents: "none",
                }}
            />

            <Container className="position-relative ">
                <Row className="justify-content-center text-center mb-3">
                    <Col xs="12" lg="8">
                        <Badge
                            pill
                            className="px-3 py-2 mb-2 fw-semibold text-primary bg-primary-subtle border border-primary-subtle"
                        >
                            WHAT DRIVES US
                        </Badge>

                        <h2 className=" fw-bold text-dark mb-2">
                            Technology With a{" "}
                            <span className="text-primary">
                                Clear Purpose
                            </span>
                        </h2>

                        <p className=" mb-0">
                            We combine dependable IT expertise with a
                            forward-thinking approach to help growing
                            businesses work smarter, stay protected,
                            and confidently embrace new technology.
                        </p>
                    </Col>
                </Row>

                <Row className="align-items-stretch ">

                    <Col xs="12" lg="6" className="my-1">
                        <Card
                            innerRef={missionRef}
                            className="h-100 border-0 shadow-lg rounded-4 bg-white overflow-hidden" data-aos="zoom-in"
                        >
                            <CardBody className="p-3">
                                <Row>
                                    <Col xs="2">
                                    <div
                                        className="d-flex align-items-center justify-content-center rounded-4 text-white shadow"
                                        style={{
                                            width: "56px",
                                            height: "56px",
                                            background: primaryGradient,
                                        }}
                                    >
                                        <FaBullseye size={21} />
                                    </div>
                                    </Col>
                                    <Col xs="10">
                                     <span className="small fw-bold text-primary text-uppercase">
                                    Our Mission
                                </span>

                                <h4 className=" fw-bold text-dark mt-2 mb-2">
                                    Empowering Businesses Through Better
                                    Technology
                                </h4>

                                <p className=" mb-2">
                                    To empower every client with dependable,
                                    future-ready technology that removes
                                    friction and unlocks growth.
                                </p>

                                <div className="d-flex align-items-center gap-1 mb-1">
                                    <FaCheckCircle className="text-primary" />
                                    <span className="small fw-semibold text-dark">
                                        Dependable technology
                                    </span>
                                </div>

                                <div className="d-flex align-items-center gap-1 mb-1">
                                    <FaCheckCircle className="text-primary" />
                                    <span className="small fw-semibold text-dark">
                                        Future-ready solutions
                                    </span>
                                </div>

                                <div className="d-flex align-items-center gap-1 mb-1">
                                    <FaCheckCircle className="text-primary" />
                                    <span className="small fw-semibold text-dark">
                                        Technology that enables growth
                                    </span>
                                </div>

                                <div
                                    className="mt-4 rounded-pill"
                                    style={{
                                        width: "70px",
                                        height: "3px",
                                        background: primaryGradient,
                                    }}
                                />
                                    </Col>
                                    </Row>

                                <div className="d-flex align-items-center justify-content-between mb-2">
                                    

                                </div>

                               
                            </CardBody>
                        </Card>
                    </Col>

                    <Col xs="12" lg="6" className="my-1">
                        <Card
                            data-aos="zoom-in"
                            innerRef={visionRef}
                            className="h-100 border-0 shadow-lg rounded-4 overflow-hidden text-white"
                            style={{
                                background:
                                    "linear-gradient(145deg, #0b1422 0%, #07101d 100%)",
                            }}
                        >
                            <CardBody className="p-3">
                                <Row>
                                    <Col xs="2">
                                        <div
                                            className="d-flex align-items-center justify-content-center rounded-4 text-white shadow me-2"
                                            style={{
                                                width: "56px",
                                                height: "56px",
                                                background: primaryGradient,
                                            }}
                                        >
                                            <FaEye size={21} />
                                        </div>
                                    </Col>
                                    <Col xs="10">
                                        <span className="small fw-bold text-info text-uppercase">
                                            Our Vision
                                        </span>

                                        <h4 className="fw-bold mt-2 mb-2 text-white">
                                            A Trusted Technology Partner for Growing
                                            Businesses
                                        </h4>

                                        <p className="text-white lh-lg mb-2">
                                            To be the most trusted IT services partner
                                            for growing businesses across the UK.
                                        </p>

                                        <div className="d-flex align-items-center gap-1 mb-1">
                                            <FaCheckCircle className="text-info" />
                                            <span className="small fw-semibold">
                                                Trusted technology partnership
                                            </span>
                                        </div>

                                        <div className="d-flex align-items-center gap-1 mb-1">
                                            <FaCheckCircle className="text-info" />
                                            <span className="small fw-semibold">
                                                Supporting growing UK businesses
                                            </span>
                                        </div>

                                        <div className="d-flex align-items-center gap-1 mb-1">
                                            <FaCheckCircle className="text-info" />
                                            <span className="small fw-semibold">
                                                Long-term technology relationships
                                            </span>
                                        </div>

                                        <div
                                            className="mt-4 rounded-pill"
                                            style={{
                                                width: "70px",
                                                height: "3px",
                                                background: primaryGradient,
                                            }}
                                        />
                                    </Col>
                                </Row>
                                {/* 
                                <div className="d-flex align-items-center justify-content-between mb-2">
                                   

                                </div> */}


                            </CardBody>
                        </Card>
                    </Col>
                </Row>

            </Container>
        </section>
    );
};

export default MissionVision;
