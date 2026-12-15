"use client";

import {
    Container,
    Row,
    Col,
    Button,
} from "reactstrap";

import {
    FiArrowRight,
    FiPhoneCall,
    FiMail,
    FiCheckCircle,
    FiServer,
    FiShield,
    FiWifi,
} from "react-icons/fi";

import ctaBg from "@/assets/images/slider-1.jpg";

const CTASection = () => {
    return (
        <section className="py-4 bg-white">
            <Container>
                <div
                    className="position-relative overflow-hidden rounded-4 shadow-sm"
                    style={{
                        backgroundImage: `url(${ctaBg.src})`,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                    }}
                >
                    <div className="position-absolute top-0 start-0 w-100 h-100 bg-white opacity-75" />

                    <div className="position-relative p-4 p-md-5">
                        <Row className="align-items-center">

                            <Col lg="7" data-aos="zoom-in" className="mb-3">
                                <div className="mb-3">
                                    <span className="badge rounded-pill text-bg-primary px-3 py-2">
                                        <FiServer className="me-2" />
                                        Enterprise IT Solutions
                                    </span>
                                </div>

                                <h2 className="fw-bold text-dark mb-3">
                                    Build a Smarter, More Reliable IT Infrastructure
                                </h2>

                                <p className=" mb-4">
                                    Find the right network switches, routers, firewalls,
                                    servers, storage, optics, cabling and IT infrastructure
                                    solutions for your business.
                                </p>

                                <div className="d-flex flex-wrap gap-3 mb-4">

                                    <div className="d-flex align-items-center">
                                        <FiCheckCircle
                                            className="text-primary me-2"
                                            size={20}
                                        />
                                        <span className="fw-semibold">
                                            Trusted IT Hardware
                                        </span>
                                    </div>

                                    <div className="d-flex align-items-center">
                                        <FiCheckCircle
                                            className="text-primary me-2"
                                            size={20}
                                        />
                                        <span className="fw-semibold">
                                            Business-Focused Solutions
                                        </span>
                                    </div>

                                    <div className="d-flex align-items-center">
                                        <FiCheckCircle
                                            className="text-primary me-2"
                                            size={20}
                                        />
                                        <span className="fw-semibold">
                                            Expert Support
                                        </span>
                                    </div>

                                </div>

                                <div className="d-flex flex-wrap gap-2">

                                    <Button
                                        tag="a"
                                        href="/products"
                                        color="primary"
                                        className="px-4 py-2 fw-semibold"
                                    >
                                        Explore IT Products
                                        <FiArrowRight
                                            className="ms-2"
                                            size={18}
                                        />
                                    </Button>

                                    <Button
                                        tag="a"
                                        href="/contact"
                                        color="dark"
                                        outline
                                        className="px-4 py-2 fw-semibold"
                                    >
                                        Get Expert Advice
                                    </Button>

                                </div>
                            </Col>

                            <Col lg="5" data-aos="zoom-in" className="mb-3">
                                <div className="bg-white bg-opacity-90 rounded-4 shadow p-4">

                                    <div className="mb-3">
                                        <h3 className="h4 fw-bold mb-2">
                                            Need Help Choosing the Right Hardware?
                                        </h3>

                                        <p className=" mb-0">
                                            Speak with our IT team about your networking,
                                            server, storage or infrastructure requirements.
                                        </p>
                                    </div>

                                    <hr />

                                    <div className="d-flex align-items-center mb-3">
                                        <div className="bg-primary bg-opacity-10 rounded-circle p-3 me-3">
                                            <FiPhoneCall
                                                className="text-primary"
                                                size={22}
                                            />
                                        </div>

                                        <div>
                                            <small className="text-secondary d-block">
                                                Talk to our team
                                            </small>

                                            <a
                                                href="tel:+440000000000"
                                                className="fw-bold text-dark text-decoration-none"
                                            >
                                                12312312345
                                            </a>
                                        </div>
                                    </div>

                                    <div className="d-flex align-items-center mb-4">
                                        <div className="bg-primary bg-opacity-10 rounded-circle p-3 me-3">
                                            <FiMail
                                                className="text-primary"
                                                size={22}
                                            />
                                        </div>

                                        <div>
                                            <small className="text-secondary d-block">
                                                Email our team
                                            </small>

                                            <a
                                                href="mailto:info@gmail.com"
                                                className="fw-bold text-dark text-decoration-none"
                                            >
                                                info@gmail.com
                                            </a>
                                        </div>
                                    </div>

                                    <Button
                                        tag="a"
                                        href="/contact"
                                        color="primary"
                                        className="w-100 py-2 fw-semibold"
                                    >
                                        Request IT Assistance
                                        <FiArrowRight
                                            className="ms-2"
                                            size={18}
                                        />
                                    </Button>

                                </div>
                            </Col>

                        </Row>
                    </div>
                </div>
            </Container>
        </section>
    );
};

export default CTASection;