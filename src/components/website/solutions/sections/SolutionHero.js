
import React from "react";
import Link from "next/link";
import { Container, Row, Col, Badge, Button } from "reactstrap";
import { FaArrowRight, FaCheckCircle } from "react-icons/fa";

const SolutionHero = ({ data }) => {
    return (
        <section className="py-5 text-white bg-dark-st rounded-bottom-5">
            <Container>
                <Row className="align-items-center g-3">
                    <Col lg="7" data-aos="zoom-in">
                        <Badge color="primary" className="text-brand-gradient px-3 py-2 mb-3">
                            {data.eyebrow}
                        </Badge>

                        <h2 className="text-white fw-bold mb-2">
                            {data.title}
                        </h2>

                        <p className=" text-white mb-3">
                            {data.description}
                        </p>

                        <div className="d-flex flex-wrap gap-3 mb-4">
                            {data.points.map((point) => (
                                <span key={point} className="small">
                                    <FaCheckCircle className="text-st me-2" />
                                    {point}
                                </span>
                            ))}
                        </div>

                        <div className="d-flex flex-wrap gap-3">
                            <Button
                                tag={Link}
                                href="/contact/"
                                className="btn btn-primary"
                            >
                                Discuss Your Project <FaArrowRight className="ms-2" />
                            </Button>

                            <Button
                                tag="a"
                                href="#solution-overview"
                                className="btn btn-primary d-none d-sm-block"
                            >
                                Explore Solution
                            </Button>
                        </div>
                    </Col>

                    <Col lg="5" data-aos="zoom-in">
                        <div className="bg-white bg-opacity-10 border border-white border-opacity-25 rounded-4 p-4 p-lg-5">
                            <span className="text-white fw-bold small text-uppercase">
                                FFORGE360
                            </span>

                            <h3 className="fw-bold mt-3 mb-4 text-st">
                                Strategy. Technology. Marketing. Growth.
                            </h3>

                            <p className="text-white mb-4">
                                Connected digital solutions designed around
                                your business objectives and customer needs.
                            </p>

                            <div className="border-top border-white border-opacity-25 pt-3">
                                <div className="d-flex justify-content-between align-items-center">
                                    <span>Business-focused approach</span>
                                    <FaCheckCircle className="text-st" />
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
