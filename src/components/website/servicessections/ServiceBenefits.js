
"use client";

import React from "react";
import { Container, Row, Col } from "reactstrap";
import { FaCheckCircle } from "react-icons/fa";

const ServiceBenefits = ({
    label = "Key Benefits",
    title,
    description,
    benefits = [],
}) => {
    return (
        <section className="py-5 bg-dark-st text-white">
            <Container>

                {/* Section Heading */}
                <Row className="mb-4">
                    <Col
                        lg="10"
                        className="mx-auto text-center"
                        data-aos="zoom-in"
                    >
                        <span className="text-st fw-bold text-uppercase">
                            {label}
                        </span>

                        <h2 className="fw-bold mt-2 text-white">
                            {title}
                        </h2>

                        <p className="text-white mb-0 w-75 mx-auto text-center">
                            {description}
                        </p>
                    </Col>
                </Row>

                {/* Benefits Cards */}
                <Row className="g-3">
                    {benefits.map((benefit, index) => (
                        <Col
                            lg="2"
                            md="3"
                            sm="6"
                            xs="6"
                            key={index}
                            data-aos="zoom-in"
                        >
                            <div
                                className="h-100 p-3 rounded-4 text-center shadow-lg"
                            >
                                <FaCheckCircle
                                    className="text-st mb-3"
                                    size={28}
                                />

                                <h5 className="fw-bold text-white">
                                    {benefit.title}
                                </h5>

                                <p className="text-white small mb-0">
                                    {benefit.description}
                                </p>
                            </div>
                        </Col>
                    ))}
                </Row>

            </Container>
        </section>
    );
};

export default ServiceBenefits;
