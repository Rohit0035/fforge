
"use client";

import React from "react";
import Link from "next/link";
import { Container, Row, Col, Button } from "reactstrap";
import { FaArrowRight } from "react-icons/fa";

const ServiceCTA = ({
    label = "Let's Grow Together",
    title,
    description,
    buttonText = "Contact Our Team",
    buttonLink = "/contact/",
}) => {
    return (
        <section className="py-5">
            <Container >

                <div
                    className="bg-dark-st text-white rounded-4 p-4 p-lg-5"
                    data-aos="zoom-in"
                >
                    <Row className="align-items-center g-4">

                        {/* CTA Content */}
                        <Col lg="8">

                            <span className="text-st fw-bold text-uppercase">
                                {label}
                            </span>

                            <h2 className="fw-bold mt-3 text-white">
                                {title}
                            </h2>

                            <p className="text-white mb-0">
                                {description}
                            </p>

                        </Col>

                        {/* CTA Button */}
                        <Col lg="4" className="text-lg-end">

                            <Button
                                tag={Link}
                                href={buttonLink}
                                color="warning"
                                className="btn btn-primary"
                            >
                                {buttonText}
                                <FaArrowRight className="ms-2" />
                            </Button>

                        </Col>

                    </Row>
                </div>

            </Container>
        </section>
    );
};

export default ServiceCTA;
