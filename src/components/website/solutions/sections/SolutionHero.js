
import React from "react";
import Link from "next/link";
import { Container, Row, Col, Badge, Button } from "reactstrap";
import { FaArrowRight, FaCheckCircle } from "react-icons/fa";

const SolutionHero = ({ data }) => {
    return (
        <section className="py-5 text-white" style={{ background: "#09234B" }}>
            <Container className="py-lg-5">
                <Row className="align-items-center g-5">
                    <Col lg="7" data-aos="zoom-in">
                        <Badge color="warning" className="text-dark px-3 py-2 mb-3">
                            {data.eyebrow}
                        </Badge>

                        <h1 className="display-4 fw-bold mb-4">
                            {data.title}
                        </h1>

                        <p className="lead text-white-50 mb-4">
                            {data.description}
                        </p>

                        <div className="d-flex flex-wrap gap-3 mb-4">
                            {data.points.map((point) => (
                                <span key={point} className="small">
                                    <FaCheckCircle className="text-warning me-2" />
                                    {point}
                                </span>
                            ))}
                        </div>

                        <div className="d-flex flex-wrap gap-3">
                            <Button
                                tag={Link}
                                href="/contact/"
                                color="warning"
                                className="fw-bold px-4 py-3 text-dark"
                            >
                                Discuss Your Project <FaArrowRight className="ms-2" />
                            </Button>

                            <Button
                                tag="a"
                                href="#solution-overview"
                                outline
                                color="light"
                                className="px-4 py-3"
                            >
                                Explore Solution
                            </Button>
                        </div>
                    </Col>

                    <Col lg="5" data-aos="zoom-in">
                        <div className="bg-white bg-opacity-10 border border-white border-opacity-25 rounded-4 p-4 p-lg-5">
                            <span className="text-warning fw-bold small text-uppercase">
                                FFORGE360
                            </span>

                            <h3 className="fw-bold mt-3 mb-4">
                                Strategy. Technology. Marketing. Growth.
                            </h3>

                            <p className="text-white-50 mb-4">
                                Connected digital solutions designed around
                                your business objectives and customer needs.
                            </p>

                            <div className="border-top border-white border-opacity-25 pt-3">
                                <div className="d-flex justify-content-between align-items-center">
                                    <span>Business-focused approach</span>
                                    <FaCheckCircle className="text-warning" />
                                </div>
                            </div>
                        </div>
                    </Col>
                </Row>
            </Container>
        </section>
    );
};

export default SolutionHero;
