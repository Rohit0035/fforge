
"use client";

import React from "react";
import Link from "next/link";
import { Container, Row, Col, Button } from "reactstrap";
import { FaArrowRight, FaCheckCircle } from "react-icons/fa";
import Image from "next/image";

const ServiceHero = ({
    breadcrumb = [],
    title,
    description,
    buttonText = "Get Started",
    buttonLink = "/contact/",
    features = [],
    image,
    imageAlt = "Our services",
}) => {
    return (
        <section className="bg-light py-5">
            <Container>
                <Row className="align-items-center">

                    {/* Left Content */}
                    <Col lg="6" data-aos="zoom-in" className="mb-3" >

                        {/* Breadcrumb */}
                        <div className="mb-3 small">
                            {breadcrumb.map((item, index) => (
                                <React.Fragment key={index}>
                                    {index > 0 && (
                                        <span className="mx-2">/</span>
                                    )}

                                    {item.link ? (
                                        <Link
                                            href={item.link}
                                            className="text-decoration-none"
                                        >
                                            {item.label}
                                        </Link>
                                    ) : (
                                        <span>{item.label}</span>
                                    )}
                                </React.Fragment>
                            ))}
                        </div>

                        {/* Title */}
                        <h2 className="fw-bold mb-3">
                            {title}
                        </h2>

                        {/* Description */}
                        <p className="text-secondary mb-3">
                            {description}
                        </p>

                        {/* Button */}
                        <Button
                            tag={Link}
                            href={buttonLink}
                            color="primary"
                            className="px-4 py-3"
                        >
                            {buttonText}
                            <FaArrowRight className="ms-2" />
                        </Button>

                        {/* Features */}
                        {features.length > 0 && (
                            <div className="d-flex flex-wrap gap-3 mt-4 text-secondary small">
                                {features.map((feature, index) => (
                                    <span key={index}>
                                        <FaCheckCircle className="text-success me-2" />
                                        {feature}
                                    </span>
                                ))}
                            </div>
                        )}

                    </Col>

                    {/* Right Image */}
                    <Col lg="6" data-aos="zoom-in" className="mb-3">
                        {image && (
                            <div className="position-relative w-100">
                                <Image
                                    src={image}
                                    alt={imageAlt}
                                    width={800}
                                    height={600}
                                    priority
                                    className="img-fluid rounded-4 "
                                    style={{
                                        // width: "100%",
                                        // height: "auto",
                                        objectFit: "cover",
                                    }}
                                />
                            </div>
                        )}
                    </Col>

                </Row>
            </Container>
        </section>
    );
};

export default ServiceHero;
