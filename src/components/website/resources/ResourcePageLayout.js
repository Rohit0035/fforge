"use client";

import Link from "next/link";
import Image from "next/image";

import {
    Container,
    Row,
    Col,
    Button,
} from "reactstrap";

import {
    FaArrowRight,
    FaRegClock,
    FaCheckCircle,
} from "react-icons/fa";

const ResourcePageLayout = ({ resource }) => {
    if (!resource) return null;

    return (
        <>
            {/* Resource Hero */}
            <section className="py-5 bg-light">
                <Container>
                    <Row className="align-items-center g-4">

                        <Col lg="7">
                            <div className="mb-1">
                                <Link
                                    href="/resources/"
                                    className="text-decoration-none text-secondary small"
                                >
                                    Resources
                                </Link>

                                <span className="mx-2 text-secondary">/</span>

                                <span className=" fw-semibold small">
                                    {resource.category}
                                </span>
                            </div>

                            <span className="text-brand-gradient fw-bold text-uppercase small">
                                {resource.hero.label}
                            </span>

                            <h2 className="fw-bold mt-2">
                                {resource.hero.title}
                            </h2>

                            <p className="text-secondary">
                                {resource.hero.description}
                            </p>

                            <div className="d-flex flex-wrap align-items-center gap-3 text-secondary small">
                                <span>{resource.type}</span>
                                <span>·</span>
                                <span>
                                    <FaRegClock className="me-2" />
                                    {resource.readTime}
                                </span>
                                <span>·</span>
                                <span>{resource.date}</span>
                            </div>
                        </Col>

                        <Col lg="5">
                            {resource.image && (
                                <Image
                                    src={resource.image}
                                    alt={resource.title}
                                    width={700}
                                    height={480}
                                    className="img-fluid rounded-4 w-100"
                                />
                            )}
                        </Col>

                    </Row>
                </Container>
            </section>

            {/* Resource Introduction */}
            <section className="py-5">
                <Container>
                    <Row>
                        <Col lg="9" className="mx-auto">
                            <span className="text-brand-gradient fw-bold text-uppercase">
                                {resource.category}
                            </span>

                            <h2 className="fw-bold mt-2">
                                {resource.introduction.title}
                            </h2>

                            <p className="text-secondary  mb-0">
                                {resource.introduction.description}
                            </p>
                        </Col>
                    </Row>
                </Container>
            </section>

            {/* Resource Content */}
            {resource.sections.map((section, index) => (
                <section
                    key={section.title}
                    className={`py-5 ${index % 2 === 0 ? "bg-light" : "bg-white"}`}
                >
                    <Container>
                        <Row className="align-items-center">
                            <Col lg="9" className="mx-auto">

                                <span className="text-brand-gradient fw-bold">
                                    {String(index + 1).padStart(2, "0")}
                                </span>

                                <h2 className="fw-bold mt-2 mb-2">
                                    {section.title}
                                </h2>

                                <p className="text-secondary">
                                    {section.description}
                                </p>

                                {section.points?.length > 0 && (
                                    <div className="mt-4">
                                        {section.points.map((point) => (
                                            <div
                                                key={point}
                                                className="d-flex align-items-start gap-3 mb-3"
                                            >
                                                <FaCheckCircle className="text-st mt-1 flex-shrink-0" />

                                                <span>{point}</span>
                                            </div>
                                        ))}
                                    </div>
                                )}

                            </Col>
                        </Row>
                    </Container>
                </section>
            ))}

            {/* Resource Conclusion */}
            <section className="py-5">
                <Container>
                    <Row>
                        <Col lg="9" className="mx-auto">
                            <h2 className="fw-bold mb-2">
                                {resource.conclusion.title}
                            </h2>

                            <p className="text-secondary mb-0">
                                {resource.conclusion.description}
                            </p>
                        </Col>
                    </Row>
                </Container>
            </section>

            {/* Resource CTA */}
            <section className="py-5">
                <Container>
                    <div
                        className="bg-dark-st text-white rounded-4 p-4 p-lg-5"
                        data-aos="zoom-in"
                    >
                        <Row className="align-items-center g-4">

                            <Col lg="8">
                                <h2 className="fw-bold text-white mb-3">
                                    {resource.cta.title}
                                </h2>

                                <p className="text-white mb-0">
                                    {resource.cta.description}
                                </p>
                            </Col>

                            <Col lg="4" className="text-end">
                                <Link
                                    href={resource.cta.buttonLink}
                                    className="btn btn-primary"
                                >
                                    {resource.cta.buttonText}
                                    <FaArrowRight className="ms-2" />
                                </Link>
                            </Col>

                        </Row>
                    </div>
                </Container>
            </section>
        </>
    );
};

export default ResourcePageLayout;