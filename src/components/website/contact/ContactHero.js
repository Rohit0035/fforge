
import Link from "next/link";
import React from "react";
import { Container, Row, Col, Badge } from "react-bootstrap";
import {
    FiArrowRight,
    FiMessageSquare,
} from "react-icons/fi";

const ContactHero = () => {
    return (
        <section className="gradient-bg-dark text-white py-5 rounded-bottom-5">
            <Container>
                <Row className="align-items-center">
                    <Col lg={7} className="mb-3" data-aos="zoom-in">
                        <Badge
                            bg="secondary"
                            className="rounded-pill px-3 py-2 mb-4"
                        >
                            LET'S CONNECT & GROW
                        </Badge>

                        <h2 className="fw-bold mb-2 text-white">
                            Ready to Engineer
                            <br />
                            <span className="text-st">
                                Your Business Growth?
                            </span>
                        </h2>

                        <p className="mb-4 text-white">
                            Whether you want to strengthen your digital presence,
                            generate qualified leads, improve marketing performance,
                            or scale your business, FFORGE360 is ready to help.
                           
                        </p>

                        <div className="d-flex flex-wrap gap-3">
                            <Link
                                href="#contactus"
                                className="btn btn-primary fw-semibold"
                            >
                                Discuss Your Project
                                <FiArrowRight className="ms-2" />
                            </Link>
                        </div>
                    </Col>

                    <Col lg={5} data-aos="zoom-in">
                        <div className="position-relative">
                            <div className="bg-secondary bg-opacity-25 rounded-4 p-3 shadow-lg">
                                <div className="bg-black rounded-4 p-4">
                                    <FiMessageSquare
                                        size={50}
                                        className="text-st mb-4 gsap-blink"
                                    />

                                    <h3 className="fw-bold text-white">
                                        Your Next Growth
                                        <br />
                                        Opportunity Starts Here.
                                    </h3>

                                    <p className="text-white mb-0">
                                        From strategy to execution, let's turn
                                        your business vision into meaningful
                                        digital growth.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </Col>
                </Row>
            </Container>
        </section>
    );
};

export default ContactHero;
