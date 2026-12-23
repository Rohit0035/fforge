import React from "react";
import Link from "next/link";
import { Container, Row, Col, Button } from "reactstrap";
import {
    FaArrowRight,
    FaComments,
    FaCheckCircle,
} from "react-icons/fa";

const IndustryCTA = ({ data }) => {
    return (
        <section className="py-5 bg-white">
            <Container>
                <div
                    className="rounded-4 overflow-hidden p-4  bg-dark-st"
                  
                    data-aos="zoom-in"
                >
                    <Row className="align-items-center gy-4">
                        <Col lg={8}>
                            <span
                                className="small fw-bold text-uppercase text-st"
                                
                            >
                                Let's Build What's Next
                            </span>

                            <h2 className="fw-bold text-white mt-3 mb-3">
                                Ready to Grow Your {data?.name} Business?
                            </h2>

                            <p className="text-white  mb-4">
                                Partner with FFORGE360 to build a focused digital strategy,
                                strengthen your market presence and create new growth opportunities.
                            </p>

                            <div className="d-flex flex-wrap gap-3">
                                <span className="small text-white">
                                    <FaCheckCircle className="me-2 text-st"  />
                                    Business-focused strategy
                                </span>

                                <span className="small text-white">
                                    <FaCheckCircle className="me-2 text-st"  />
                                    Technology-led solutions
                                </span>
                            </div>
                        </Col>

                        <Col lg={4}>
                            <div
                                className="rounded-4 p-4 text-center"
                                style={{
                                    background: "rgba(255,255,255,.1)",
                                    border: "1px solid rgba(255,255,255,.2)",
                                }}
                            >
                                <FaComments size={38} className="text-st" />

                                <h4 className="text-white fw-bold mt-3 mb-2">
                                    Let's Talk Growth
                                </h4>

                                <p className="text-white small mb-4">
                                    Tell us about your goals and challenges.
                                </p>

                                <Button
                                    tag={Link}
                                    href="/contact/"
                                    className="w-100 border-0 py-3 fw-bold btn btn-primary"
                                >
                                    Contact Our Team <FaArrowRight className="ms-2" />
                                </Button>
                            </div>
                        </Col>
                    </Row>
                </div>
            </Container>
        </section>
    );
};

export default IndustryCTA;