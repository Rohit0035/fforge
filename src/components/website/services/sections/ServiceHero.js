import React from "react";
import Link from "next/link";
import Image from "next/image";

import { Container, Row, Col, Button } from "reactstrap";
import { FaArrowRight, FaCheckCircle } from "react-icons/fa";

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
    const breadcrumbItems = Array.isArray(breadcrumb)
        ? breadcrumb
        : breadcrumb.split("/").map((item) => ({
            label: item.trim(),
            link: null,
        }));

    return (
        <section className="bg-light py-5">
            <Container>
                <Row className="align-items-center">
                    <Col lg="6" data-aos="zoom-in" className="mb-3 mb-lg-0">

                        <nav aria-label="breadcrumb" className="mb-2 small">
                            <ol className="breadcrumb mb-0 flex-wrap text-brand-gradient">
                                {breadcrumbItems.map((item, index) => (
                                    <li
                                        key={index}
                                        className={`breadcrumb-item ${
                                            index === breadcrumbItems.length - 1
                                                ? "active"
                                                : ""
                                        }`}
                                        aria-current={
                                            index === breadcrumbItems.length - 1
                                                ? "page"
                                                : undefined
                                        }
                                    >
                                        {item.link ? (
                                            <Link
                                                href={item.link}
                                                className="text-decoration-none"
                                            >
                                                {item.label}
                                            </Link>
                                        ) : (
                                            item.label
                                        )}
                                    </li>
                                ))}
                            </ol>
                        </nav>

                        <h2 className="fw-bold mb-2">
                            {title}
                        </h2>

                        <p className="text-secondary mb-2">
                            {description}
                        </p>

                        <Button
                            tag={Link}
                            href={buttonLink}
                            color="primary"
                            className=""
                        >
                            {buttonText}
                            <FaArrowRight className="ms-2" />
                        </Button>

                        {features.length > 0 && (
                            <div className="d-flex flex-wrap gap-3 mt-2 text-secondary small">
                                {features.map((feature, index) => (
                                    <span
                                        key={index}
                                        className="d-flex align-items-center"
                                    >
                                        <FaCheckCircle className="text-st me-2 flex-shrink-0" />
                                        {feature}
                                    </span>
                                ))}
                            </div>
                        )}

                    </Col>

                    <Col lg="6" data-aos="zoom-in">
                        {image && (
                            <div className="position-relative w-100">
                                <Image
                                    src={image}
                                    alt={imageAlt}
                                    width={800}
                                    height={600}
                                    priority
                                    className="img-fluid rounded-4"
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
