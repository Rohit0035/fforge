import Link from "next/link";
import React from "react";
import { Container, Row, Col, Badge, Button } from "react-bootstrap";
import {
    FiArrowRight,
    FiPhoneCall,
    FiMessageSquare,
} from "react-icons/fi";

const ContactHero = () => {
    return (
        <section className="gradient-bg-dark text-white py-5">
            <Container>
                <Row className="align-items-center ">
                    <Col lg={7} className="mb-3" data-aos="zoom-in">
                        <Badge
                            bg="secondary"
                            className="rounded-pill px-3 py-2 mb-4"
                        >
                            CONTACT US
                        </Badge>

                        <h1 className="fw-bold  mb-4 text-white">
                            Let's Build Something
                            <br />
                            <span className="text-st">Great Together.</span>
                        </h1>
                        <p className=" mb-4 text-white">
                            Tell us about your project, challenge, or idea.
                            Our team will get back to you as soon as possible.
                        </p>
                        <div className="d-flex flex-wrap gap-3">
                            <Link
                                href="#contactus"
                                className="rounded-pill btn btn-primary fw-semibold"
                            >
                                Start a Conversation
                                <FiArrowRight className="ms-2" />
                            </Link>
                        </div>
                    </Col>

                    <Col lg={5} data-aos="zoom-in">
                        <div className="position-relative">
                            <div className="bg-secondary bg-opacity-25 rounded-4 p-3 shadow-lg">
                                <div className="bg-black rounded-4 p-4">
                                    <FiMessageSquare size={50} className="text-st mb-4 gsap-blink" />

                                    <h3 className="fw-bold text-white">
                                        Have a project
                                        <br />
                                        in mind....?
                                    </h3>

                                    <p className="text-white mb-0">
                                        Let's turn your idea into something meaningful.
                                    </p>
                                </div>
                            </div>

                            <div className="position-absolute top-0 end-0 translate-middle-y">
                                <div className="bg-success text-white rounded-3 px-3 py-2 fw-semibold shadow gsap-float">
                                    Let's Talk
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