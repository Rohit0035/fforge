
"use client";

import React from "react";
import { Container, Row, Col } from "reactstrap";
import {
    FaSearch,
    FaBullseye,
    FaCogs,
    FaChartLine,
} from "react-icons/fa";

const defaultIcons = [
    FaSearch,
    FaBullseye,
    FaCogs,
    FaChartLine,
];

const ServiceProcess = ({
    label = "WHAT'S INCLUDED",
    title = "What we handle for you",
    description,
    steps = [],
}) => {
    return (
        <section className="py-5 bg-brand-gradient rounded-top-5">
            <Container>
                {/* Heading */}
                <div className="mb-3 text-center">
                    <span className="fw-bold text-uppercase small">
                        {label}
                    </span>

                    <h2 className="fw-bold mt-3 text-white mb-0">
                        {title}
                    </h2>

                    {description && (
                        <p className="mt-2 mb-4 text-white mb-0">
                            {description}
                        </p>
                    )}
                </div>

                {/* Cards */}
                <Row className="g-0 border border-2 border-white rounded-4 overflow-hidden mx-lg-3">
                    {steps.map((step, index) => {
                        const Icon =
                            step.icon ||
                            defaultIcons[index % defaultIcons.length];

                        return (
                            <Col
                                xs="12"
                                sm="6"
                                lg="3"
                                key={index}
                                data-aos="zoom-in"
                            >
                                <div
                                    className={`h-100 p-4 p-lg-4 d-flex flex-column ${
                                        index !== 0
                                            ? "border-top border-white"
                                            : ""
                                    } ${
                                        index % 4 !== 0
                                            ? "border-lg-start border-white"
                                            : ""
                                    }`}
                                    style={{
                                        backgroundColor: "rgba(255,255,255,0.65)",
                                        minHeight: "285px",
                                        borderRight:
                                            index % 4 !== 3
                                                ? "1px solid white"
                                                : "none",
                                    }}
                                >
                                    <div className="text-center mb-4">
                                        <Icon
                                            size={36}
                                            className="text-primary"
                                        />
                                    </div>

                                    <h5 className="text-dark fw-bold mb-3 text-center">
                                        {step.title}
                                    </h5>

                                    <p className="text-dark mb-0 text-center">
                                        {step.description}
                                    </p>
                                </div>
                            </Col>
                        );
                    })}
                </Row>
            </Container>
        </section>
    );
};

export default ServiceProcess;
