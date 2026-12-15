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
    FaBalanceScale,
    FaClipboardCheck,
    FaShieldAlt,
} from "react-icons/fa";

// import 

const WhyChooseUs = () => {
    const features = [
        {
            icon: FaBalanceScale,
            eyebrow: "INDEPENDENT",
            title: "No vendor tie",
            description:
                "We specify what fits the network and the budget, not what a partner quota requires.",
        },
        {
            icon: FaClipboardCheck,
            eyebrow: "VERIFIED",
            title: "Tested before dispatch",
            description:
                "Serial-checked, powered up and configuration-verified in our own workshop.",
        },
        {
            icon: FaShieldAlt,
            eyebrow: "BACKED",
            title: "Supported after sale",
            description:
                "Warranty, RMA handling and engineering support stay with you long after delivery.",
        },
    ];

    return (
        <section className="position-relative overflow-hidden bg-white py-4">
            <div
                className="position-absolute top-0 start-0 w-100 h-100 opacity-25"
                style={{
                    backgroundImage:
                        "radial-gradient(rgba(0,0,0,.08) 1px, transparent 1px)",
                    backgroundSize: "18px 18px",
                    pointerEvents: "none",
                }}
            />

            <Container className="position-relative ">
                <Row className="align-items-center">
                    <Col xs="12" md="5" lg="5" className="mb-3 mb-md-0" data-aos="zoom-in">
                        <div className="position-relative overflow-hidden rounded-4">
                            <video
                                className="w-100 d-block"
                                src="/video/abt-vd.mp4"
                                autoPlay
                                muted
                                loop
                                playsInline
                                preload="auto"
                                style={{
                                    height: "380px",
                                    objectFit: "cover",
                                }}
                            />
                        </div>
                    </Col>

                    <Col xs="12" md="7" lg="7" className="mb-3 mb-md-0" data-aos="zoom-in">
                        <div className="mb-3">
                            <Badge
                                pill
                                className="bg-secondary bg-opacity-25 text-dark border border-secondary border-opacity-25 px-3 py-2 mb-2"
                            >
                                WHAT SETS US APART
                            </Badge>

                            <h2 className="fw-bold text-black mb-3">
                                Independent, verified, and backed
                            </h2>
                        </div>

                        {/* Feature Grid */}
                        <Row className="g-2">
                            {features.map((feature) => {
                                const Icon = feature.icon;

                                return (
                                    <Col xs="12" sm="6" lg="4" key={feature.title}>
                                        <Card className="h-100 bg-light border-0 rounded-4">
                                            <CardBody className="py-3 px-3">
                                                <div
                                                    className="d-flex align-items-center justify-content-center rounded-3 bg-primary text-white mb-3"
                                                    style={{
                                                        width: "42px",
                                                        height: "42px",
                                                    }}
                                                >
                                                    <Icon size={18} />
                                                </div>

                                                <div className="small fw-bold text-dark mb-1">
                                                    {feature.eyebrow}
                                                </div>

                                                <h3 className="h5 fw-bold text-black mb-2">
                                                    {feature.title}
                                                </h3>

                                                <p className="text-black-50 mb-0">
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