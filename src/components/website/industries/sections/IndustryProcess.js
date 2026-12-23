import React from "react";
import { Container, Row, Col } from "reactstrap";
import {
    FaSearch,
    FaClipboardList,
    FaCogs,
    FaChartLine,
    FaArrowRight,
} from "react-icons/fa";

const processIcons = [
    FaSearch,
    FaClipboardList,
    FaCogs,
    FaChartLine,
];

const IndustryProcess = ({ data }) => {
    const steps = data?.process || [];

    return (
        <section className="py-5 bg-light">
            <Container>
                <Row className="justify-content-center text-center mb-4">
                    <Col lg={8} data-aos="zoom-in">
                        <span className="small fw-bold text-uppercase text-brand-gradient">
                            Our Approach
                        </span>
                        <h2 className="fw-bold mt-2">
                            A Clear Process for Sustainable Growth
                        </h2>
                        <p className="text-secondary mb-0">
                            Our structured approach helps {data?.name} businesses move
                            from planning to performance with clarity.
                        </p>
                    </Col>
                </Row>

                <Row className="g-4">
                    {steps.map((item, index) => {
                        const Icon = processIcons[index % processIcons.length];

                        return (
                            <Col md={6} lg={3} key={index} data-aos="zoom-in">
                                <div className="h-100 bg-white rounded-4 p-4 shadow-sm position-relative">
                                    <div className="d-flex justify-content-between align-items-center mb-4">
                                        <div
                                            className="rounded-circle bg-brand-gradient d-flex align-items-center justify-content-center"
                                            style={{
                                                width: 58,
                                                height: 58,
                                            }}
                                        >
                                            <Icon size={23} />
                                        </div>

                                        <span
                                            className="display-6 fw-bold"
                                            style={{ color: "#E8EDF4" }}
                                        >
                                            0{index + 1}
                                        </span>
                                    </div>

                                    <h5 className="fw-bold mb-3" style={{ color: "#09234B" }}>
                                        {item.title}
                                    </h5>

                                    <p className="text-secondary small  mb-3">
                                        {item.description}
                                    </p>

                                    {index < steps.length - 1 && (
                                        <div className="d-none d-lg-block text-end">
                                            <FaArrowRight className="text-st" />
                                        </div>
                                    )}
                                </div>
                            </Col>
                        );
                    })}
                </Row>
            </Container>
        </section>
    );
};

export default IndustryProcess;