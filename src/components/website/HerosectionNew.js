
import React from "react";
import { Container, Row, Col, Button, CardBody, Card } from "reactstrap";
import { FaArrowRight } from "react-icons/fa";
import { Typewriter } from "react-simple-typewriter";
import ContactForm from "./common/ContactForm";

const HerosectionNew = () => {
    return (
        <section className="w-100 py-5 overflow-hidden bg-dark-st rounded-bottom-5">
            <Container>
                <Row className="align-items-center g-3">

                    {/* LEFT CONTENT */}
                    <Col md="6">
                        <div className="pe-lg-4">

                            <div className="d-inline-flex align-items-center gap-2 mb-2 small">
                                <span className="text-warning">●</span>
                                <small className="fw-semibold text-uppercase small text-brand-gradient">
                                    AI-Powered Marketing & Business Growth
                                </small>
                            </div>

                            <h1 className=" fw-bold mb-2 text-white">
                                Forge Growth.
                                <span className="d-block text-st">
                                    Engineer Success.
                                </span>
                            </h1>

                            <p className="mb-3 text-white">
                                We combine strategy, technology, and digital marketing
                                to help businesses build stronger brands, accelerate
                                growth, and achieve measurable success.
                            </p>

                            <div className="d-flex flex-wrap gap-3 mb-4">
                                <Button
                                    color="primary"
                                    className=" fw-semibold"
                                    href="/contact/"
                                >
                                    Let's Get Started
                                    <FaArrowRight className="ms-2" />
                                </Button>

                                <Button
                                    color="light"
                                    className="btn-btn-primary fw-semibold st-text d-none d-sm-block"
                                    href="/services/"
                                >
                                    Explore Services
                                </Button>
                            </div>
                        </div>
                    </Col>

                    {/* RIGHT VIDEO CARD */}

                    <Col md="6" >
                        <Row className="align-items-stretch">
                            <Col md="6" className="d-flex d-none d-sm-block">
                                <Card className="w-100 h-100 border-0 bg-transparent">
                                    <div className="w-100 overflow-hidden rounded-4">
                                        <video
                                            className="w-100 d-block object-fit-cover"
                                            style={{
                                                height: "350px",
                                                backgroundColor: "#09234B",
                                            }}
                                            autoPlay
                                            muted
                                            loop
                                            playsInline
                                            preload="metadata"
                                        >
                                            <source src="/video/hero-hero3.mp4" type="video/mp4" />
                                            Your browser does not support video playback.
                                        </video>
                                    </div>
                                </Card>
                            </Col>

                            <Col md="6" className="d-flex">
                                <Card className="w-100 h-100 bg-primary shadow-lg rounded-4 border-0 border-top border-4 border-info">
                                    <CardBody className="d-flex flex-column">
                                        <div className="mb-3">
                                            <h5 className="fw-semibold mb-0 text-white">Get Started</h5>
                                            <p className=" small mb-0 text-white">
                                                Let's Grow Together
                                            </p>
                                        </div>

                                        <ContactForm
                                            size="small"
                                            showHeader={false}
                                            showLabels={false}
                                            buttonText="Get Started"
                                            fields={["name", "email", "phone"]}
                                        />
                                    </CardBody>
                                </Card>
                            </Col>
                        </Row>
                    </Col>



                </Row>
            </Container>
        </section>
    );
};

export default HerosectionNew;
