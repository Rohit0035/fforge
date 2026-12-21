
"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Container, Row, Col } from "reactstrap";
import {
    FaArrowRight,
    FaBullseye,
    FaRocket,
    FaChartBar,
} from "react-icons/fa";

const defaultIcons = [
    FaBullseye,
    FaRocket,
    FaChartBar,
];

const ServiceSolutions = ({
    label = "Our Expertise",
    title,
    description,
    solutions = [],
    image,
    imageAlt = "Our marketing solutions",
}) => {
    return (
        <section className="py-5">
            <Container className="py-lg-4">

                {/* Section Heading */}
                <Row className="mb-4">
                    <Col lg="8" data-aos="zoom-in">

                        <span className="text-brand-gradient small fw-bold text-uppercase">
                            {label}
                        </span>

                        <h2 className="fw-bold mt-3">
                            {title}
                        </h2>

                        <p className="text-secondary mb-0">
                            {description}
                        </p>

                    </Col>
                </Row>

                {/* Solutions + Image */}
                <Row className="align-items-center g-3">



                    {/* Right Image - 5 Columns */}
                    <Col lg="5" data-aos="zoom-in">
                        {image && (
                            <div className="position-relative rounded-4 overflow-hidden ">
                                <Image
                                    src={image}
                                    alt={imageAlt}
                                    width={800}
                                    height={1000}
                                    priority
                                    className="img-fluid w-100"
                                    style={{
                                        height: "400px",
                                        objectFit: "cover",
                                    }}
                                />
                            </div>
                        )}
                    </Col>

                    {/* Left Solutions - 7 Columns */}
                    <Col lg="7">
                        <div className="d-flex flex-column gap-3">

                            {solutions.map((solution, index) => {
                                const Icon =
                                    solution.icon ||
                                    defaultIcons[index % defaultIcons.length];

                                return (
                                    <div
                                        key={index}
                                        className="border rounded-4 p-3 bg-light"
                                        data-aos="fade-up"
                                    >
                                        <div className="d-flex">
                                            <div className="me-3">
                                                <div className=" bg-brand-gradient  rounded-3 p-3 d-inline-flex ">
                                                    <Icon
                                                        size={23}
                                                        className="text-white"
                                                    />
                                                </div>
                                            </div>

                                            <div className="">
                                                <h5 className="fw-bold mb-2">
                                                    {solution.title}
                                                </h5>

                                                <p className="text-secondary mb-0">
                                                    {solution.description}
                                                </p>
                                            </div>
                                        </div>

                                    </div>
                                );
                            })}

                        </div>
                    </Col>

                </Row>

            </Container>
        </section>
    );
};

export default ServiceSolutions;

